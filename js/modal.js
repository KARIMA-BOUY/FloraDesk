
const modal = document.getElementById("plant-modal");
const modalTitle = document.getElementById("modal-title");
const form = document.getElementById("plant-form");

const openAddBtn = document.getElementById("open-add-modal-btn");
const closeModalBtn = document.getElementById("close-modal-btn");
const cancelModalBtn = document.getElementById("cancel-modal-btn");

const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=600";
const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ0-9\s'-]{2,60}$/;
const qtyRegex = /^\d+$/;
const priceRegex = /^(?!0+(\.0+)?$)\d+(\.\d{1,2})?$/;
const urlRegex = /^https?:\/\/[^\s]+$/i;


function hideErrors() {
    document.getElementById("err-name").classList.add("hidden");
    document.getElementById("err-qty").classList.add("hidden");
    document.getElementById("err-price").classList.add("hidden");
    document.getElementById("err-image").classList.add("hidden");
}

export function openPlantModal(plant = null) {
    hideErrors();
    form.reset();
    if (plant !== null) {

        modalTitle.textContent = "Modifier une plante";
        document.getElementById("plant-id").value = plant.id;
        document.getElementById("f-name").value = plant.name;
        document.getElementById("f-category").value = plant.category;
        document.getElementById("f-exposure").value = plant.exposition;
        document.getElementById("f-qty").value = plant.quantity;
        document.getElementById("f-price").value = plant.price;

        if (plant.image) {
            document.getElementById("f-image").value = plant.image;
        } else {
            document.getElementById("f-image").value = "";
        }

    } else {

        modalTitle.textContent = "Ajouter une plante";
        document.getElementById("plant-id").value = "";
    }

    modal.classList.remove("hidden");
    modal.classList.add("flex");
}


export function closePlantModal() {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
}

export function initModal(onSave) {
    openAddBtn.addEventListener("click", function() {
        openPlantModal();
    });
    closeModalBtn.addEventListener("click", function() {
        closePlantModal();
    });
    cancelModalBtn.addEventListener("click", function() {
        closePlantModal();
    });
    modal.addEventListener("click", function(e) {
        if (e.target === modal) {
            closePlantModal();
        }
    });
    form.addEventListener("submit", function(e) {
        e.preventDefault();
        hideErrors();

        const id = document.getElementById("plant-id").value;
        const name = document.getElementById("f-name").value.trim();
        const category = document.getElementById("f-category").value;
        const exposure = document.getElementById("f-exposure").value;
        const qty = document.getElementById("f-qty").value.trim();
        const price = document.getElementById("f-price").value.trim();
        const image = document.getElementById("f-image").value.trim();

        let valid = true;
        if (nameRegex.test(name) === false) {
            document.getElementById("err-name").classList.remove("hidden");
            valid = false;
        }
        if (qtyRegex.test(qty) === false) {
            document.getElementById("err-qty").classList.remove("hidden");
            valid = false;
        }
        if (priceRegex.test(price) === false) {
            document.getElementById("err-price").classList.remove("hidden");
            valid = false;
        }
        if (image !== "") {
            if (urlRegex.test(image) === false) {
                document.getElementById("err-image").classList.remove("hidden");
                valid = false;
            }
        }
        if (valid === false) {
            return;
        }
        const plant = {
            id: id,
            name: name,
            scientificName: name,
            category: category,
            exposition: exposure,
            quantity: Number(qty),
            price: Number(price),
            image: DEFAULT_IMAGE
        };
        if (image !== "") {
            plant.image = image;
        }
        onSave(plant);
        closePlantModal();
    });
}

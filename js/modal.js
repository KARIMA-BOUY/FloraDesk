
const modal = document.getElementById("plant-modal");
const titre = document.getElementById("modal-title");
const form = document.getElementById("plant-form");

const boutonAjouter = document.getElementById("open-add-modal-btn");
const boutonFermer = document.getElementById("close-modal-btn");
const boutonAnnuler = document.getElementById("cancel-modal-btn");

const imageDefaut = "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=600";

const regexNom = /^[A-Za-zÀ-ÿ0-9\s'-]{2,60}$/;
const regexQuantite = /^\d+$/;
const regexPrix = /^\d+(\.\d{1,2})?$/;
const regexImage = /^https?:\/\/[^\s]+$/i;



export function openPlantModal(plant) {
    form.reset();
    if (plant === undefined) {
        titre.textContent = "Ajouter une plante";
        document.getElementById("plant-id").value = "";
    } else {
        titre.textContent = "Modifier une plante";
        document.getElementById("plant-id").value = plant.id;
        document.getElementById("f-name").value = plant.name;
        document.getElementById("f-category").value = plant.category;
        document.getElementById("f-exposure").value = plant.exposition;
        document.getElementById("f-qty").value = plant.quantity;
        document.getElementById("f-price").value = plant.price;
        document.getElementById("f-image").value = plant.image || "";
        document.getElementById("f-scientific-name").value = plant.scientificName || "";
    }
    modal.classList.remove("hidden");
    modal.classList.add("flex");
}
export function closeModal() {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
}
export function initModal(onSave) {
    boutonAjouter.addEventListener("click", function() {
        openPlantModal();
    });
    boutonFermer.addEventListener("click", function() {
        closeModal();
    });
    boutonAnnuler.addEventListener("click", function() {
        closeModal();
    });
    modal.addEventListener("click", function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    form.addEventListener("submit", function(e) {
        e.preventDefault();
        let id = document.getElementById("plant-id").value;
        let nom = document.getElementById("f-name").value.trim();
        let categorie = document.getElementById("f-category").value;
        let exposition = document.getElementById("f-exposure").value;
        let quantite = document.getElementById("f-qty").value.trim();
        let prix = document.getElementById("f-price").value.trim();
        let image = document.getElementById("f-image").value.trim();
        let nomScientifique = document.getElementById("f-scientific-name").value.trim();

        let valide = true;

        if (regexNom.test(nom) === false) {
            document.getElementById("err-name").classList.remove("hidden");
            valide = false;
        }
        if (regexQuantite.test(quantite) === false) {
            document.getElementById("err-qty").classList.remove("hidden");
            valide = false;
        }
        if (regexPrix.test(prix) === false || Number(prix) <= 0) {
            document.getElementById("err-price").classList.remove("hidden");
            valide = false;
        }
        if (image !== "" && regexImage.test(image) === false) {
            document.getElementById("err-image").classList.remove("hidden");
            valide = false;
        }
        if (valide === false) {
            return;
        }
        let plante = {
            id: id,
            name: nom,
            scientificName: nomScientifique,
            category: categorie,
            exposition: exposition,
            quantity: Number(quantite),
            price: Number(prix),
            image: imageDefaut
        };
        if (image !== "") {
            plante.image = image;
        }
        onSave(plante);
        closeModal();
    });
}

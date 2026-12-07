
import { Plants } from "./ui.js";
import { initModal, openPlantModal } from "./modal.js";
import { updateKPIs } from "./stock.js";
import "./weather.js";

// Pagination
let page = 1;
let numberOfPlants = 8;

// Elements
const container = document.getElementById("container");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const sortSelect = document.getElementById("sort-select");

const prevButton = document.getElementById("prev");
const nextButton = document.getElementById("next");
const pageNumber = document.getElementById("page-number");

let plants = [];
function filterPlants() {
    let result = plants.slice();
    let search = searchInput.value.toLowerCase();
    result = result.filter(function(plant) {
        return plant.name.toLowerCase().includes(search) ||
               plant.scientificName.toLowerCase().includes(search);
    });
    if (categoryFilter.value !== "all") {
        result = result.filter(function(plant) {
            return plant.category === categoryFilter.value;
        });
    }
    let sort = sortSelect.value;
    if (sort === "name-asc") {
        result.sort(function(a, b) {
            return a.name.localeCompare(b.name);
        });
    } else if (sort === "name-desc") {
        result.sort(function(a, b) {
            return b.name.localeCompare(a.name);
        });
    } else if (sort === "price-asc") {
        result.sort(function(a, b) {
            return a.price - b.price;
        });
    } else if (sort === "price-desc") {
        result.sort(function(a, b) {
            return b.price - a.price;
        });
    } else if (sort === "quantity-asc") {
        result.sort(function(a, b) {
            return a.quantity - b.quantity;
        });
    } else if (sort === "quantity-desc") {
        result.sort(function(a, b) {
            return b.quantity - a.quantity;
        });
    }
    return result;
}
function displayPlants() {
    let result = filterPlants();
    page = 1;
    displayPagination(result);
    updateKPIs(plants);
}
function displayPagination(result) {
    let pages = Math.ceil(result.length / numberOfPlants);
    let start = (page - 1) * numberOfPlants;
    let plantsToShow = result.slice(start, start + numberOfPlants);
    Plants(plantsToShow, container);
    pageNumber.textContent = "Page " + page + " / " + pages;
    prevButton.disabled = page === 1;
    nextButton.disabled = page === pages || pages === 0;
}
prevButton.addEventListener("click", function() {
    if (page > 1) {
        page--;
        displayPagination(filterPlants());
    }
});
nextButton.addEventListener("click", function() {
    let result = filterPlants();
    let pages = Math.ceil(result.length / numberOfPlants);
    if (page < pages) {
        page++;
        displayPagination(result);
    }
});
function savePlants() {
    localStorage.setItem("plants", JSON.stringify(plants));
}
async function loadPlants() {
    try {
        let savedPlants = localStorage.getItem("plants");
        if (savedPlants !== null) {
            plants = JSON.parse(savedPlants);
        } else {
            let response = await fetch("./data/plants.json");
            let data = await response.json();
            plants = data.plants;
            savePlants();
        }
        displayPlants();
    } catch (error) {
        container.textContent = "Erreur de chargement des plantes";
    }
}
searchInput.addEventListener("input", displayPlants);
categoryFilter.addEventListener("change", displayPlants);
sortSelect.addEventListener("change", displayPlants);

initModal(function(newPlant) {
    if (newPlant.id === "") {
        newPlant.id = Date.now();
        plants.push(newPlant);
    } else {
        let plant = plants.find(function(item) {
            return String(item.id) === String(newPlant.id);
        });
        if (plant) {
            let index = plants.indexOf(plant);
            plants[index] = newPlant;
        }
    }
    savePlants();
    displayPlants();
});
container.addEventListener("click", function(e) {
    let editButton = e.target.closest(".edit-btn");
    if (editButton) {
        let id = editButton.dataset.id;
        let plant = plants.find(function(item) {
            return String(item.id) === String(id);
        });
        if (plant) {
            openPlantModal(plant);
        }
    }
    let deleteButton = e.target.closest(".delete-btn");
    if (deleteButton) {
        let id = deleteButton.dataset.id;
        if (confirm("Voulez-vous supprimer cette plante ?")) {
            plants = plants.filter(function(plant) {
                return String(plant.id) !== String(id);
            });
            savePlants();
            displayPlants();
        }
    }
});
loadPlants();


import { Plants } from "./ui.js";
import { initModal, openPlantModal } from "./modal.js";
import { updateKPIs } from "./stock.js";

const container = document.getElementById("container");

const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const sortSelect = document.getElementById("sort-select");

let plants = [];
function filterPlants() {
    let result = plants;
    if (searchInput) {
        let search = searchInput.value.toLowerCase();
        result = result.filter(function(plant) {
            return plant.name.toLowerCase().includes(search) ||
                   (plant.scientificName || "").toLowerCase().includes(search);
        });
    }
    if (categoryFilter && categoryFilter.value !== "all") {
        result = result.filter(function(plant) {
            return plant.category === categoryFilter.value;
        });
    }
    if (sortSelect) {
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
                return Number(a.price) - Number(b.price);
            });
        } else if (sort === "price-desc") {
            result.sort(function(a, b) {
                return Number(b.price) - Number(a.price);
            });
        } else if (sort === "quantity-asc") {
            result.sort(function(a, b) {
                return Number(a.quantity) - Number(b.quantity);
            });
        } else if (sort === "quantity-desc") {

            result.sort(function(a, b) {
                return Number(b.quantity) - Number(a.quantity);
            });
        }
    }

    return result;
}

// Afficher les plantes et actualiser les statistiques
function displayPlants() {

    let result = filterPlants();

    Plants(result, container);

    updateKPIs(plants);
}

// Sauvegarder les plantes
function savePlants() {
    localStorage.setItem("plants", JSON.stringify(plants));
}

// Charger les plantes
async function loadPlants() {

    try {

        let savedPlants = localStorage.getItem("plants");

        if (savedPlants !== null) {

            plants = JSON.parse(savedPlants);

        } else {

            let response = await fetch("./data/plants.json");

            if (!response.ok) {
                throw new Error("Erreur de chargement du fichier JSON");
            }

            let data = await response.json();

            plants = data.plants;

            savePlants();
        }

        displayPlants();

    } catch (error) {

        console.log("Erreur :", error);
        container.textContent = "Erreur de chargement des plantes";
    }
}

// Événement recherche
if (searchInput) {
    searchInput.addEventListener("input", displayPlants);
}

// Événement filtre
if (categoryFilter) {
    categoryFilter.addEventListener("change", displayPlants);
}

// Événement tri
if (sortSelect) {
    sortSelect.addEventListener("change", displayPlants);
}

// Initialiser la modal
initModal(function(newPlant) {

    // Ajouter une plante
    if (newPlant.id === "" || newPlant.id === undefined) {

        newPlant.id = Date.now();

        plants.push(newPlant);

    } else {

        // Modifier une plante
        let index = -1;

        plants.forEach(function(plant, i) {

            if (String(plant.id) === String(newPlant.id)) {
                index = i;
            }

        });

        if (index !== -1) {
            plants[index] = newPlant;
        }
    }

    savePlants();
    displayPlants();

});

// Gestion des boutons Modifier et Supprimer
container.addEventListener("click", function(e) {

    // Modifier
    let editButton = e.target.closest(".edit-btn");

    if (editButton) {

        let id = editButton.dataset.id;
        let plant = null;

        plants.forEach(function(item) {

            if (String(item.id) === String(id)) {
                plant = item;
            }

        });

        if (plant !== null) {
            openPlantModal(plant);
        }
    }

    // Supprimer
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

// Lancer l'application
loadPlants();

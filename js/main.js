
import { Plants } from "./ui.js";
import { initModal, openPlantModal } from "./modal.js";
const container = document.getElementById("container");



let plants = [];
fetch("./data/plants.json")
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        plants = data.plants;
        Plants(plants, container);
    })
    .catch(function(error) {
        console.log("Erreur :", error);
    });
initModal(function(newPlant) {
    if (newPlant.id === "") {
        newPlant.id = Date.now();
        plants.push(newPlant);
    } else {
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
    Plants(plants, container);
});
container.addEventListener("click", function(e) {
    if (e.target.classList.contains("edit-btn")) {
        let id = e.target.dataset.id;
        let plant = null;
        plants.forEach(function(item) {
            if (String(item.id) === String(id)) {
                plant = item;
            }
        });
        if (plant) {
            openPlantModal(plant);
        }
    }
    if (e.target.classList.contains("delete-btn")) {
        let id = e.target.dataset.id;
        plants = plants.filter(function(plant) {
            return String(plant.id) !== String(id);
        });
        Plants(plants, container);
    }
});

//     if (e.target.classList.contains("delete-btn")) {
//         let id = e.target.dataset.id;
//         plants = plants.filter(function(plant) {
//             return String(plant.id) !== String(id);
//         });
//         Plants(plants, container);
//     }
// });



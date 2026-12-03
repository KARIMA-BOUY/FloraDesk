import { Plants } from "./ui.js";
import { initModal,openPlantModal } from "./modal";

const container=document.getElementById("container");
const emptyState=document.getElementById("empty-state");

const searchInput=document.getElementById("search-input");
const categoryFilter=document.getElementById("category-filter");

const sortSelect=document.getElementById("sort-select");

let plante=[];

async function loadPlants(){
    try{
        let savaedPlants=localStorage.getItem("plants");

        if(savaedPlants !== null){
            Plants=JSON.parse(savaedPlants);
        }else{
            let response=await fetch("./data/plants.json");
            let data=await response.json();

            Plants=data.plante;
        }
        updateApp();
    }catch(error){
        container.textContent="Erreur de chargement";
    } 
}
function savaPlants(){
    localStorage.setItem("plants",JSON.stringify(Plants));
}

function updateKPIs(){
    document.getElementById("kpi-references").textContent=Plants.length;

    let critical=Plants.filter(function(plant){
        return plant.quantity <= 5;
    });

    document.getElementById("kpi-critical-count").textContent=critical.length +"en stock critique";

    let totalQuantity=Plants.reduce(function(total,plant){
        return total +plant.quantity;
    },0);

    document.getElementById("kpi-total-qty").textContent=totalQuantity;

    let totalValue=Plants.reduce(function(total,plant){
        return total + plant.quantity * plant.price;
    },0);

    document.getElementById("kpi-total-value").textContent=totalValue.toFixed(2)+"DH";
}
function filterPlants(){
    let result=Plants;

    let search=searchInput.ariaValueMax.toLocaleLowerCase();

    result=result.filter(function(plant){
        return plant.name.toLowerCase().includes(search) || (plant.scientificName || "").toLowerCase().includes(search);
    });

    let category=categoryFilter.value;

    if(category !="all"){
        result=result.filter(function(plant){
            return plant.category ===category;
        });
    }
  
    let sort=sortSelect.value;

    if(sort==="name-asc"){
        result.sort(function(a,b){
            return a.name.localeCompare(b.name);
        });
    }else if(sort==="name-desc"){
        result.sort(function(a,b){
            return b.name.localeCompare(a.name);
        });
    }else if (sort==="price-desc"){
        result.sort(function(a,b){
            return b.price - a.price;
        });
    }else if(sort==="qty-desc"){
        result.sort(function(a,b){
            return b.quantity - a.quantity;
        })
    }else if(sort==="qty-asc"){
        result.sort(function(a,b){
            return b.quantity - a.quantity;
        })
    }

}
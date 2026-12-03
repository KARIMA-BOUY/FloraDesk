
export function updateKPIs(plants) {

    document.getElementById("kpi-references").textContent = plants.length;

    let critical = plants.filter(function(plant) {
        return plant.quantity <= 5;
    });

    document.getElementById("kpi-critical-count").textContent =
        critical.length + " en stock critique";

    let totalQuantity = plants.reduce(function(total, plant) {
        return total + Number(plant.quantity);
    }, 0);

    document.getElementById("kpi-total-qty").textContent = totalQuantity;

    let totalValue = plants.reduce(function(total, plant) {
        return total + Number(plant.quantity) * Number(plant.price);
    }, 0);

    document.getElementById("kpi-total-value").textContent =
        totalValue.toFixed(2) + " DH";
}

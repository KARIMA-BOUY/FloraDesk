export function Plants(plants, container) {
    if (!container) return;
    container.innerHTML = "";
    if (!Array.isArray(plants) || plants.length === 0) {
        container.innerHTML = `
            <p class="col-span-full text-center text-gray-500 py-8">
                Aucune plante trouvée.
            </p>
        `;
        return;
    }
    plants.forEach(function(plant) {
        let stockBadge = "";
        if (plant.quantity <= 5) {
            stockBadge = `
                <span class="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs">
                    Stock critique
                </span>
            `;
        }
        container.insertAdjacentHTML("beforeend", `
            <div class="bg-white rounded-xl shadow-md overflow-hidden">
                <img src="${plant.image}" alt="${plant.name}"
                    class="w-full h-48 object-cover">
                <div class="p-4">
                    <span class="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full"> ${plant.category} </span>
                    ${stockBadge}
                    <h2 class="text-xl font-bold mt-3"> ${plant.name}</h2>
                    <p class="text-sm text-gray-500">${plant.scientificName || plant.name} </p>
                    <div class="mt-4 space-y-2 text-sm">
                        <p>Exposition : ${plant.exposition || plant.exposure || "Plein soleil"}</p>
                        <p>Stock : ${plant.quantity}</p>
                    </div>
                    <p class="text-xl font-bold text-green-700 mt-4"> ${plant.price} DH </p>
                    <div class="flex gap-3 mt-5">
                        <button type="button" data-id="${plant.id}" class="edit-btn flex-1 bg-green-700 text-white px-4 py-2 rounded-lg">  Modifier </button>
                        <button type="button" data-id="${plant.id}"class="delete-btn flex-1 bg-red-50 text-red-600 px-4 py-2 rounded-lg border border-red-200"> Supprimer
                        </button>
                    </div>
                </div>
            </div>
        `);
    });
}                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    
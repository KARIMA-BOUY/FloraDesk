export function displayPlants(plants, container) {
    plants.forEach(function(plant) {
        container.innerHTML += `
        <div class="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
            <img src="${plant.image}" alt="${plant.name}" class="w-full h-48 object-cover">
            <div class="p-4">
                <span class="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full">
                    ${plant.category}
                </span>
                <h2 class="text-xl font-bold text-gray-800 mt-3">
                    ${plant.name}
                </h2>
                <p class="text-sm text-gray-500 italic mt-1">
                    ${plant.scientificName}
                </p>
                <div class="mt-4 space-y-2 text-sm text-gray-600">
                    <p>Exposition : ${plant.exposition}</p>
                    <p>Arrosage : ${plant.watering}</p>
                    <p>Stock : ${plant.quantity}</p>
                </div>
                <div class="flex justify-between items-center mt-5">
                    <span class="text-xl font-bold text-green-700">
                        ${plant.price} DH
                    </span>
                </div>
            </div>
        </div>
        `;
    });
}
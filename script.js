let map;
let service;

function initMap() {
    const india = { lat: 20.5937, lng: 78.9629 };

    map = new google.maps.Map(document.getElementById("map"), {
        center: india,
        zoom: 5,
    });

    service = new google.maps.places.PlacesService(map);

    // Default Example: Taj Mahal
    searchFromText("Taj Mahal");
}

function searchPlace() {
    const query = document.getElementById("placeInput").value;
    if (query.trim() !== "") {
        searchFromText(query + " India");
    }
}

function searchFromText(query) {
    const request = {
        query: query,
        fields: ["name", "geometry", "formatted_address"],
    };

    service.findPlaceFromQuery(request, function (results, status) {
        if (status === google.maps.places.PlacesServiceStatus.OK) {
            const place = results[0];
            map.setCenter(place.geometry.location);
            map.setZoom(12);

            new google.maps.Marker({
                map,
                position: place.geometry.location,
            });
        }
    });
}

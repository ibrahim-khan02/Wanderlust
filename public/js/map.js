// Assign the token passed from your inline script
mapboxgl.accessToken = mapToken;
const map = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/mapbox/standard', 
    center: listing.geometry.coordinates, // coordinates
    zoom: 6, 
});
console.log(listing.geometry.coordinates);
map.addControl(new mapboxgl.NavigationControl());
map.scrollZoom.disable();

map.on('style.load', () => {
    map.setFog({}); // Set the default atmosphere style
});

// map marker
 const marker = new mapboxgl.Marker({color:"red"})
        .setLngLat(listing.geometry.coordinates)//listing geometry 
         .setPopup(new mapboxgl.Popup({offset:25}).setHTML(`<h4>${listing.title}</h4><p>Location Provided after booking</p>`))
         .addTo(map); 



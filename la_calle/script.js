
const data = {

hamburguesas:[
"Clásica",
"BBQ",
"Doble Queso",
"Street Burger",
"La Rocky",
"La Harlan",
"La Fransuá"
],

gaseosas:[
"Coca Cola",
"Fanta",
"Sprite",
"Pepsi",
"Canada Dry"
],

cocteles:[
"Mojito",
"Margarita",
"Piña Colada",
"Tequila Sunrise"
],

carnes:[
"Churrasco",
"Costillas BBQ",
"Parrillada",
"Smoked Meat"
]

}

function mostrar(tipo){

const contenedor = document.getElementById("contenedor-menu");

contenedor.innerHTML="";

data[tipo].forEach(item=>{

contenedor.innerHTML += `
<div class="card">
<img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd">
<h3>${item}</h3>
</div>
`;

});

window.scrollTo({
top:600,
behavior:"smooth"
});

}

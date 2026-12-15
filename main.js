import { crearProductCard } from "./components/ProductosCard.js";
import { crearOrderSummary } from "./components/OrderSummary.js";

const productos = [
  { id: 1, nombre: "Teclado Mecánico RGB", precio: 65, stock: 4 },
  { id: 2, nombre: "Ratón Inalámbrico Pro", precio: 45, stock: 2 },
  { id: 3, nombre: "Alfombrilla XL", precio: 18, stock: 10, img: 'hola' }
];



// Ejemplo de estado de cantidades seleccionadas: { [idProducto]: cantidad }
let seleccion = {
  1: 0,
  2: 0,
  3: 0
};


const catalogo = document.getElementById("catalogo");
for (const producto of productos){
    //console.log(producto);
    catalogo.appendChild(crearProductCard(producto));
}


const resumen = document.getElementById("resumen");
resumen.appendChild(crearOrderSummary());





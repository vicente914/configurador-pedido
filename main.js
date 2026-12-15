import { crearProductCard } from "./components/ProductosCard.js";
import { crearOrderSummary } from "./components/OrderSummary.js";

const productos = [
  { id: 1, nombre: "Teclado Mecánico RGB", precio: 65, stock: 4 },
  { id: 2, nombre: "Ratón Inalámbrico Pro", precio: 45, stock: 2 },
  { id: 3, nombre: "Alfombrilla XL", precio: 18, stock: 10}
];

const carrito = [];

// Ejemplo de estado de cantidades seleccionadas: { [idProducto]: cantidad }
let seleccion = {
  1: 0,
  2: 0,
  3: 0
};


const catalogo = document.getElementById("catalogo");
function actualizarVista(){
  catalogo.innerHTML = '';
  for (const producto of productos){
    //console.log(producto); 
    catalogo.appendChild(crearProductCard(producto, seleccion[producto.id], cambiarCantidad));
  }

}


const resumen = document.getElementById("resumen");
function pintarResumen(){
  resumen.innerHTML = '';
  

  resumen.appendChild(crearOrderSummary(productos, vaciarCarrito))
}



//Callback
function cambiarCantidad(id, nuevaCantidad){
 /*
  const producto = productos.find(p => p.id === id);
  if(!producto) return;
  seleccion[id] = nuevaCantidad;
  actualizarVista();
  */
  console.log(`El articulo con el ${id} tiene ${nuevaCantidad} en stock`);
}

function vaciarCarrito(){
  for(const id in seleccion) seleccion[id] = 0;
  actualizarVista();
  pintarResumen();
}




actualizarVista();
pintarResumen();
import { crearProductCard } from "./components/ProductosCard.js";
import { crearOrderSummary } from "./components/OrderSummary.js";

const productos = [
  { id: 1, nombre: "Teclado Mecánico RGB", precio: 65, stock: 4, imagen:"./img/white-rgb-mechanical-gaming-keyboard-with-cable-free-png.webp"},
  { id: 2, nombre: "Ratón Inalámbrico Pro", precio: 45, stock: 2 ,imgagen:"./img/raton-ordenador-inalambrico-gris-oscuro-rueda-desplazamiento_84443-77048.webp"},
  { id: 3, nombre: "Alfombrilla XL", precio: 18, stock: 10, imagen: "./img/alfombrilla-de-raton-para-sublimacion-transfer-gran-tamano-420-x-290-mm-scaled.webp"}
];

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
  
  const añadidos = productos.filter(p => seleccion[p.id]).map(p =>({nombre:p.nombre, precio:p.precio,cantidad:seleccion[p.id]}));

  resumen.appendChild(crearOrderSummary(añadidos, vaciarCarrito))
}



//Callback
function cambiarCantidad(id, nuevaCantidad){
 
  const producto = productos.find(p => p.id === id);
  if(!producto) return;
  if(nuevaCantidad < 0 || nuevaCantidad > producto.stock) return;
  seleccion[id] = nuevaCantidad;
  actualizarVista();
  pintarResumen();
  
  //console.log(`El articulo con el ${id} tiene ${nuevaCantidad} en stock`);
}

function vaciarCarrito(){
  for(const id in seleccion) seleccion[id] = 0;
  actualizarVista();
  pintarResumen();
}




actualizarVista();
pintarResumen();
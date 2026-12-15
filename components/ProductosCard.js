export function crearProductCard(producto, cantidadActual, onCambiarCantidad) {
  const card = document.createElement("article");
  card.className = "product-card";
  var img = document.createElement("img");
  img.src = producto.imagen;
  var p = document.createElement("p");
  p.innerHTML = producto.nombre;
  let buttonMas = document.createElement("button");
  buttonMas.innerHTML = "+";
  buttonMas.addEventListener("click", ()=>onCambiarCantidad(producto.id, cantidadActual + 1));
  let stockP = document.createElement("p");
  stockP.innerHTML = "Stock disponible  : "+producto.stock;
  let cantidadP = document.createElement("p");
  cantidadP.innerHTML = cantidadActual;
  let buttonMenos = document.createElement("button");
  buttonMenos.innerHTML = "-";
  buttonMenos.addEventListener("click", ()=>(onCambiarCantidad(producto.id, cantidadActual - 1)));

  card.append(img,p,stockP,buttonMas,cantidadP,buttonMenos);
  return card;
}

// cambiar la forma del resumen ??
// cambiar la interfaz
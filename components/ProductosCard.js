export function crearProductCard(producto) {
  const card = document.createElement("article");
  card.className = "product-card";
  var img = document.createElement("img");
  img.src = producto.imagen;
  var p = document.createElement("p");
  p.innerHTML = producto.nombre;
  let buttonMas = document.createElement("button");
  buttonMas.innerHTML = "+";
  buttonMas.addEventListener("click", ()=>producto.stock = producto.stock + 1);
  let stockP = document.createElement("p");
  stockP.innerHTML = producto.stock;

  let buttonMenos = document.createElement("button");
  buttonMenos.innerHTML = "-";
  buttonMenos.addEventListener("click", ()=>(producto.stock-1>0)?producto.stock = producto.stock - 1:"");
  // ... creación de nodos internos y eventos ...
  // Al pulsar "+" o "-", el componente NO modifica los datos por su cuenta; ???
  // avisa hacia arriba llamando al callback:
  // onCambiarCantidad(producto.id, cantidadActual + 1);
  card.append(img,p,buttonMas,stockP,buttonMenos);
  return card;
}
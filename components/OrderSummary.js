// Ejemplo de objeto que recibe desde main.js:
// resumen = { totalUnidades: 2, importeTotal: 110, envioGratis: true }

export function crearOrderSummary(resumen, onVaciarCarrito) {
  const panel = document.createElement("div");
  panel.className = "order-summary";
  let div;
  let total = 0;
  for(let producto of resumen){
    div = document.createElement("div");
    div.className = "tarjetaResumen";
    div.innerHTML = producto.nombre + " " + producto.precio + "€";
    total += producto.precio;
    panel.appendChild(div);
  }
  // ... pinta los totales y conecta el botón al callback onVaciarCarrito() ...
  let buttonVaciar = document.createElement("button");
  buttonVaciar.innerHTML = "Vaciar carrito";
  buttonVaciar.id = "buttonVaciar";
  buttonVaciar.addEventListener("click", onVaciarCarrito);
  panel.appendChild(buttonVaciar);
  let divTotal = document.createElement("div");
  divTotal.id = "divTotal";
  divTotal.innerHTML = total + "€";
  panel.appendChild(divTotal);
  return panel;
}
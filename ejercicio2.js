//Ejercicio 2: Lista de Compras (Array + for)

function ListaCompras() {
  this.productos = []; // Aquí guardaremos los productos
}
ListaCompras.prototype.agregar = function(producto) {
  this.productos.push(producto);
};
ListaCompras.prototype.mostrar = function() {
  console.log("Lista de Compras:");
  for (let i = 0; i < this.productos.length; i++) {
    console.log(`${i + 1}. ${this.productos[i]}`);
  }
};

// Crear una nueva lista de compras
let miLista = new ListaCompras();

// lista de productos y Agregar productos
miLista.agregar("Manzanas");
miLista.agregar("Leche");
miLista.agregar("Pan");

// Lista completa
miLista.mostrar();



 

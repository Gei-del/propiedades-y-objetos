// Carrito de Compras con Descuentos (manejo de estados en un objeto - usando métodos y condicionales (if/else)

function Carrito() {
  this.productos = []; // Aquí guardaremos los productos
  this.total = 0;      // Empieza en 0
}
Carrito.prototype.agregarProducto = function(nombre, precio) {
  this.productos.push({ nombre: nombre, precio: precio });
  this.total += precio;
  console.log(`Producto agregado: ${nombre} - $${precio}`);
};

// condicionales (if / else if / else) para decidir el descuento

Carrito.prototype.calcularDescuento = function() {
  if (this.total > 100) {
    let descuento = this.total * 0.10; // 10%
    let totalConDescuento = this.total - descuento;
    console.log(`Descuento del 10% aplicado. Total final: $${totalConDescuento.toFixed(2)}`);
  } else if (this.total > 50) {
    let descuento = this.total * 0.05; // 5%
    let totalConDescuento = this.total - descuento;
    console.log(`💸 Descuento del 5% aplicado. Total final: $${totalConDescuento.toFixed(2)}`);
  } else {
    console.log(`Total sin descuento: $${this.total.toFixed(2)}`);
  }
};

// Crear un nuevo carrito
let miCarrito = new Carrito();

// Agregar productos
miCarrito.agregarProducto("Camiseta", 30);
miCarrito.agregarProducto("Zapatos", 60);
miCarrito.agregarProducto("Pantalón", 40);

// Calcular el descuento
miCarrito.calcularDescuento();

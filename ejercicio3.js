// reproductor de musica

// vamos a crear la funcion del reproductor
function Reproductor() {
  this.estado = "detenido"; // Estado inicial
}
// vamos a utilizar metodo play
Reproductor.prototype.play = function() {
  if (this.estado === "detenido" || this.estado === "pausado") {
    this.estado = "reproduciendo";
    console.log("Reproduciendo música");
  } else {
    console.log("Ya se está reproduciendo música.");
  }
};

Reproductor.prototype.pausar = function() {
  if (this.estado === "reproduciendo") {
    this.estado = "pausado";
    console.log("Música pausada.");
  } else {
    console.log("No hay música reproduciéndose.");
  }
};
Reproductor.prototype.detener = function() {
  this.estado = "detenido";
  console.log("Música detenida.");
};

// Crear un nuevo reproductor
let miReproductor = new Reproductor();

// Probar los métodos
miReproductor.play();     
miReproductor.pausar();   
miReproductor.play();     
miReproductor.detener();  
miReproductor.pausar();   




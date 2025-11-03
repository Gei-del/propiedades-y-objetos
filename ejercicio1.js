function libro(titulo, autor) {
  this.titulo = titulo;
  this.autor = autor;
  this.prestado = false;

  this.prestar = function() {
    if (!this.prestado) {
      this.prestado = true;
      return `"${this.titulo}" ha sido prestado.`; // comillas dobles dentro, backticks afuera
    } else {
      return `Error: "${this.titulo}" ya está prestado.`; // backticks correctamente usados
    }
  };

  this.devolver = function() {
    if (this.prestado) {
      this.prestado = false;
      return `"${this.titulo}" ha sido devuelto.`; // también necesita backticks
    } else {
      return `Error: "${this.titulo}" no está prestado.`; // correcto
    }
  };
}

let libro1 = new libro("Cien años de soledad", "Gabriel García Márquez");

console.log(libro1.prestar());
console.log(libro1.prestar());
console.log(libro1.devolver());
console.log(libro1.devolver());
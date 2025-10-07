export default class Usuario {
    constructor(id, nombre, edad, email, telefono, activo) {
      this.id = id;
      this.nombre = nombre;
      this.edad = edad;
      this.email = email;
      this.telefono = telefono;
      this.activo = activo;
    }

    crearUsuario() {
      return {
        id: this.id,
        nombre: this.nombre,
        edad: this.edad,
        email: this.email,
        telefono: this.telefono,
        activo: this.activo
      };
    }
}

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

    // Almacenamiento global de usuarios
    static itemsUsuarios = [];

    // Metodo estatico que se ejecuta una sola vez para recuperar los usuarios del localStorage
    static {
      const data = localStorage.getItem("usuarios");
      if (data) {
        try {
          // Intentamos parsear los datos
          this.itemsUsuarios = JSON.parse(data);

          console.log(`Usuarios cargados desde localStorage:`, this.itemsUsuarios.length);
        } catch (error) {
          this.itemsUsuarios = [];
        }
      } 
    }
}

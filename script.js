import Usuario from "./Usuario.js";

const arrayUsuarios = []; // Inicializamos la variable

const body = document.body;
body.className = "bg-gradient-to-r from-green-600 to-brown-500 p-6 font-sans text-red-900";

const h1 = document.querySelector("h1");
h1.className = "text-4xl font-bold mb-4 text-center";


const tabla = document.getElementById("usuariosTable");
const tbody = tabla.querySelector("tbody");
const cabeceras = tabla.querySelector("thead tr");


const renderTable = (data) => {
  tbody.innerHTML = ""; 
  cabeceras.innerHTML = ""; 

  // Definimos columnas visibles
  const headersVisibles = ["ID", "Nombre", "Edad", "Email", "Teléfono", "Activo"];

  // Render cabeceras con estilos
  headersVisibles.forEach(header => {
    const th = document.createElement("th");
    th.textContent = header;
    th.className = "border border-gray-400 px-4 py-2 bg-gray-100 text-gray-700 text-sm font-semibold text-center";
    cabeceras.appendChild(th);
  });

  // Render filas
  data.forEach(usuario => {
    const row = document.createElement("tr");
    row.className = "hover:bg-blue-300";
    row.innerHTML = `
      <td class="border border-gray-400 px-4 py-2 text-center">${usuario.id}</td>
      <td class="border border-gray-400 px-4 py-2 text-center">${usuario.nombre}</td>
      <td class="border border-gray-400 px-4 py-2 text-center">${usuario.edad}</td>
      <td class="border border-gray-400 px-4 py-2 text-center">${usuario.email}</td>
      <td class="border border-gray-400 px-4 py-2 text-center">${usuario.telefono}</td>
      <td class="border border-gray-400 px-4 py-2 text-center">${usuario.activo ? "Sí" : "No"}</td>
    `;
    tbody.appendChild(row);
  });
};



window.addEventListener("load", () => {
    renderTable(arrayUsuarios);
});


const normalizarTelefono = (telefono) => {
    return telefono.replace(/\D/g, '');
}


const form = document.getElementById("userForm");
form.addEventListener("submit", (e) => {
    e.preventDefault(); // Prevenimos el envío del formulario para evitar recargar la página

    // Obtenemos los valores del formulario
    const nombre = document.getElementById("name").value;
    const edad = parseInt(document.getElementById("age").value);
    const email = document.getElementById("email").value;
    const telefono = normalizarTelefono(document.getElementById("phone").value);
    const activo = document.getElementById("active").checked;

    // Validamos campos obligatorios
    if (!nombre || isNaN(edad) || !email || !telefono) {
        alert("Por favor, complete todos los campos obligatorios.");
        return;
    }

    // Creamos un nuevo usuario
    const nuevoUsuario = new Usuario(
        arrayUsuarios.length + 1, // ID autoincremental
        nombre,
        edad, 
        email,
        telefono,
        activo
    )

    // Agregamos el nuevo usuario al array
    arrayUsuarios.push(nuevoUsuario);
    // Re-renderizamos la tabla
    renderTable(arrayUsuarios);
    // Reseteamos el formulario
    form.reset();
});

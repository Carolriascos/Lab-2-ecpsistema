let personajes = [];

async function cargarPersonajes() {
  const r1 = await fetch("https://dragonball-api.com/api/characters?limit=10");
  const d1 = await r1.json();
  personajes = d1.items;

  const r2 = await fetch("http://localhost:3004/posts");
  const d2 = await r2.json();
  d2.forEach(function (p) {
    personajes.push({ id: p.id, name: p.nombre, image: p.imagen, race: p.desc });
  });

  mostrarPersonajes();
}

function mostrarPersonajes() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";
  personajes.forEach(function (p) {
    lista.innerHTML += `
      <div>
        <img src="${p.image}" width="100">
        <p>${p.name}</p>
        <p>${p.race}</p>
        <button onclick="eliminar('${p.id}')">Delete</button>
      </div>
    `;
  });
}

function eliminar(id) {
  personajes = personajes.filter(function (p) {
    return p.id != id;
  });
  mostrarPersonajes();
}

async function crearPersonaje() {
  const nombre = document.getElementById("inputTitulo").value;
  const imagen = document.getElementById("inputImg").value;
  const desc = document.getElementById("inputDesc").value;

  if (!nombre) {
    alert("Escribe un nombre");
    return;
  }

  const res = await fetch("http://localhost:3004/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nombre: nombre, imagen: imagen, desc: desc }),
  });

  const guardado = await res.json();
  personajes.push({ id: guardado.id, name: nombre, image: imagen, race: desc });
  mostrarPantalla("lista");
  mostrarPersonajes();
}

function mostrarPantalla(pantalla) {
  document.getElementById("vistaLista").style.display = pantalla === "lista" ? "block" : "none";
  document.getElementById("vistaCrear").style.display = pantalla === "crear" ? "block" : "none";
}

cargarPersonajes();

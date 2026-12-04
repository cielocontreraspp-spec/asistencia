var alumnos = [
  "Ana Gómez",
  "Bruno Díaz",
  "Carla Ruiz",
  "Diego Paz",
  "Elena Sosa",
  "Facundo Ríos",
  "Gimena Luna",
  "Hugo Vera",
  "Irene Castro",
  "Juan Molina"
];

var estados = [];

function empezarEstados() {
  estados = [];
  for (var i = 0; i < alumnos.length; i++) {
    estados.push("sin-marcar");
  }
}

function mostrarFecha() {
  var hoy = new Date();
  var opciones = { weekday: "long", day: "numeric", month: "long", year: "numeric" };
  var texto = hoy.toLocaleDateString("es-AR", opciones);
  document.getElementById("fecha").textContent = texto.charAt(0).toUpperCase() + texto.slice(1);
}

function dibujarLista() {
  var lista = document.getElementById("lista");
  lista.innerHTML = "";

  for (var i = 0; i < alumnos.length; i++) {
    var fila = document.createElement("li");
    fila.className = "alumno";

    var nombre = document.createElement("span");
    nombre.className = "nombre";
    nombre.textContent = alumnos[i];

    var botones = document.createElement("div");
    botones.className = "botones";

    botones.appendChild(crearBoton(i, "presente", "Presente"));
    botones.appendChild(crearBoton(i, "ausente", "Ausente"));
    botones.appendChild(crearBoton(i, "justificado", "Justificado"));

    fila.appendChild(nombre);
    fila.appendChild(botones);
    lista.appendChild(fila);
  }
}

function crearBoton(indice, estado, texto) {
  var boton = document.createElement("button");
  boton.textContent = texto;
  boton.className = "marca " + estado;
  if (estados[indice] === estado) {
    boton.classList.add("elegido");
  }
  boton.addEventListener("click", function () {
    estados[indice] = estado;
    actualizar();
  });
  return boton;
}

function actualizar() {
  var presentes = 0;
  var ausentes = 0;
  var justificados = 0;
  var sinMarcar = 0;

  for (var i = 0; i < estados.length; i++) {
    if (estados[i] === "presente") {
      presentes++;
    } else if (estados[i] === "ausente") {
      ausentes++;
    } else if (estados[i] === "justificado") {
      justificados++;
    } else {
      sinMarcar++;
    }
  }

  document.getElementById("presentes").textContent = presentes;
  document.getElementById("ausentes").textContent = ausentes;
  document.getElementById("justificados").textContent = justificados;
  document.getElementById("sinmarcar").textContent = sinMarcar;

  var porcentaje = document.getElementById("porcentaje");
  if (presentes + ausentes + justificados === 0) {
    porcentaje.textContent = "sin datos";
  } else {
    var valor = Math.round((presentes / alumnos.length) * 100);
    porcentaje.textContent = valor + "%";
  }

  dibujarLista();
}

document.getElementById("reiniciar").addEventListener("click", function () {
  empezarEstados();
  actualizar();
});

empezarEstados();
mostrarFecha();
actualizar();

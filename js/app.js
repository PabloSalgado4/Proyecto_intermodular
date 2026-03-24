// --- MOSTRAR / OCULTAR OPCIONES ---
function toggleOption(id) {
  var content = document.getElementById(id);
  if (!content) return;

  content.style.display = content.style.display === "block" ? "none" : "block";
}

// --- SELECCIONAR OPCIÓN ---
function seleccionar(tituloId, texto, contentId) {
  var titulo = document.getElementById(tituloId);
  var content = document.getElementById(contentId);

  if (!titulo || !content) return;

  titulo.innerText = texto;
  content.style.display = "none";
}

// --- GUARDAR Y REDIRIGIR ---
function mostrarResultados() {
  var modalidad = document.getElementById("modalidadTitulo").innerText;
  var categoria = document.getElementById("categoriaTitulo").innerText;
  var competicion = document.getElementById("competicionTitulo").innerText;

  var seleccion = {
    modalidad: modalidad,
    categoria: categoria,
    competicion: competicion
  };

  localStorage.setItem("seleccion", JSON.stringify(seleccion));

  window.location.href = "resultados.html";
}

// --- CARGAR CLASIFICACIÓN EN RESULTADOS.HTML ---
function cargarClasificacion() {
  var contenedor = document.getElementById("tablaClasificacion");
  if (!contenedor) return;

  var seleccion = JSON.parse(localStorage.getItem("seleccion"));

  if (
    seleccion.modalidad === "Balonmano Pista" &&
    seleccion.categoria === "Senior Masculino" &&
    seleccion.competicion === "Liga Regular"
  ) {
    mostrarTablaSeniorMasculino(contenedor);
  } else {
    contenedor.innerHTML = "<p>Próximamente...</p>";
  }
}

// --- TABLA SENIOR MASCULINO ---
function mostrarTablaSeniorMasculino(contenedor) {
  var clasificacion = [
    { equipo: "Balonmano Ciudad De Villafranca", puntos: 14, pj: 8, pg: 7, pe: 0, pp: 1, gf: 268, gc: 211 },
    { equipo: "Unión Balonmano Pacense", puntos: 12, pj: 8, pg: 5, pe: 2, pp: 1, gf: 238, gc: 220 },
    { equipo: "Cafetería Restaurante Europa CBM Villafranca", puntos: 6, pj: 8, pg: 2, pe: 2, pp: 4, gf: 215, gc: 211 },
    { equipo: "CD Josefinas Mérida Patrimonio de la Humanidad", puntos: 6, pj: 8, pg: 3, pe: 0, pp: 5, gf: 246, gc: 241 },
    { equipo: "CP Paideuterion", puntos: 2, pj: 8, pg: 1, pe: 0, pp: 7, gf: 175, gc: 259 }
  ];

  var html = "<table class='tabla-clasificacion'>";
  html += "<tr><th>Equipo</th><th>Pts</th><th>PJ</th><th>PG</th><th>PE</th><th>PP</th><th>GF</th><th>GC</th></tr>";

  for (var i = 0; i < clasificacion.length; i++) {
    var c = clasificacion[i];
    html += "<tr>";
    html += "<td>" + c.equipo + "</td>";
    html += "<td>" + c.puntos + "</td>";
    html += "<td>" + c.pj + "</td>";
    html += "<td>" + c.pg + "</td>";
    html += "<td>" + c.pe + "</td>";
    html += "<td>" + c.pp + "</td>";
    html += "<td>" + c.gf + "</td>";
    html += "<td>" + c.gc + "</td>";
    html += "</tr>";
  }

  html += "</table>";

  contenedor.innerHTML = html;
}
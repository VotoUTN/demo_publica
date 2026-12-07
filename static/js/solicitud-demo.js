const solicitudes = {
  elector: {
    nombre: "Carlos Gómez",
    rol: "Elector",
    historial: "../elector/historial-electoral.html",
    solicitudes: {
      2026: {
        eleccion: "Elección de Consejeros 2026",
        estado: "Justificativo Pendiente de Revisión",
        claseEstado: "warn",
        situacion: "Justificativo Pendiente de Revisión",
        tipo: "Inasistencia a votar",
        motivo: "Obligaciones laborales",
        fecha: "27/10/2026",
        descripcion: "Solicito justificar mi inasistencia a votar por obligaciones laborales.",
        adjunto: "../static/documentos-demo/elector-2026.png"
      },
      2024: {
        eleccion: "Elección de Consejeros 2024",
        estado: "Infractor - Justificación Rechazada",
        claseEstado: "danger",
        situacion: "Infractor - Justificación Rechazada",
        tipo: "Inasistencia a votar",
        motivo: "Otra causa",
        fecha: "23/09/2024",
        descripcion: "Solicité justificar mi inasistencia a votar por encontrarme de viaje.",
        adjunto: "../static/documentos-demo/elector-2024.jpg"
      },
      2022: {
        eleccion: "Elección de Consejeros 2022",
        estado: "Inasistencia Justificada",
        claseEstado: "ok",
        situacion: "Inasistencia Justificada",
        tipo: "Inasistencia a votar",
        motivo: "Certificado Médico",
        fecha: "11/08/2022",
        descripcion: "Solicité justificar mi inasistencia a votar mediante un certificado médico.",
        adjunto: "../static/documentos-demo/elector-2022.png"
      }
    }
  },
  autoridad: {
    nombre: "Ana Peralta",
    rol: "Autoridad de Mesa",
    historial: "../autoridad-mesa/historial-electoral.html",
    solicitudes: {
      2024: {
        eleccion: "Elección de Consejeros 2024",
        estado: "Rechazado",
        claseEstado: "danger",
        situacion: "Infractor - Justificación Rechazada",
        tipo: "Ausencia a votar",
        motivo: "Obligaciones laborales",
        fecha: "02/10/2024",
        descripcion: "Solicité justificar mi inasistencia a votar por obligaciones laborales.",
        adjunto: null
      },
      2022: {
        eleccion: "Elección de Consejeros 2022",
        estado: "Aprobado",
        claseEstado: "ok",
        situacion: "Inasistencia Justificada",
        tipo: "Ausencia a votar",
        motivo: "Enfermedad o accidente",
        fecha: "10/09/2022",
        descripcion: "Solicité justificar mi inasistencia a votar por enfermedad o accidente.",
        adjunto: "../static/documentos-demo/autoridad-2022.png"
      }
    }
  }
};

const parametros = new URLSearchParams(window.location.search);
const perfil = solicitudes[parametros.get("rol")];
const solicitud = perfil && perfil.solicitudes[parametros.get("anio")];
const volverAlHistorial = document.querySelector("#solicitud-volver");
const volverAlHistorialError = document.querySelector("#solicitud-volver-error");

if (perfil) {
  document.querySelector(`#nav-${parametros.get("rol")}`).hidden = false;
  volverAlHistorial.href = perfil.historial;
  volverAlHistorialError.href = perfil.historial;
}

if (solicitud) {
  document.title = `Solicitud ${solicitud.eleccion} | Voto UTN`;
  document.querySelector("#solicitud-usuario").textContent = perfil.nombre;
  document.querySelector("#solicitud-rol").textContent = perfil.rol;
  document.querySelector("#solicitud-titulo").textContent = `Solicitud de justificativo ${parametros.get("anio")}`;
  const estado = document.querySelector("#solicitud-estado");
  estado.textContent = solicitud.estado;
  estado.classList.add(solicitud.claseEstado);
  document.querySelector("#solicitud-eleccion").textContent = solicitud.eleccion;
  document.querySelector("#solicitud-solicitante").textContent = perfil.nombre;
  document.querySelector("#solicitud-tipo").textContent = solicitud.tipo;
  document.querySelector("#solicitud-motivo").textContent = solicitud.motivo;
  document.querySelector("#solicitud-fecha").textContent = solicitud.fecha;
  document.querySelector("#solicitud-descripcion").textContent = solicitud.descripcion;
  document.querySelector("#solicitud-situacion").textContent = solicitud.situacion;
  const adjunto = document.querySelector("#solicitud-adjunto");
  if (solicitud.adjunto) {
    const vistaPrevia = document.querySelector("#solicitud-adjunto-preview");
    vistaPrevia.src = solicitud.adjunto;
    vistaPrevia.alt = `Vista previa ilustrativa del adjunto para ${solicitud.eleccion}`;
    const descarga = document.querySelector("#solicitud-adjunto-descarga");
    descarga.href = solicitud.adjunto;
    descarga.download = solicitud.adjunto.split("/").pop();
    adjunto.hidden = false;
  } else {
    document.querySelector("#solicitud-sin-adjunto").hidden = false;
  }
  document.querySelector("#solicitud-detalle").hidden = false;
  document.querySelector("#solicitud-no-encontrada").hidden = true;
}

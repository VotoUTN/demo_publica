const formularioConsulta = document.querySelector("#consulta-form");

if (formularioConsulta) {
  const estadoConsulta = document.querySelector("#consulta-estado");
  const botonVolver = document.querySelector("#volver-consulta");

  formularioConsulta.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const ejemplo = {
      claustro: "Estudiantes",
      nombre: "Carlos",
      apellido: "Gómez",
      dni: "38999222",
      sede: "Medrano",
      departamento: "Sistemas de Información",
      mesa: "K-019",
      eleccion: "Elección de Consejeros 2026"
    };

    Object.entries(ejemplo).forEach(([campo, valor]) => {
      document.querySelector(`#resp-${campo}`).textContent = valor;
    });

    document.querySelector("#card-request").hidden = true;
    document.querySelector("#card-response").hidden = false;
    estadoConsulta.textContent = "";
  });

  botonVolver.addEventListener("click", () => {
    document.querySelector("#card-request").hidden = false;
    document.querySelector("#card-response").hidden = true;
    formularioConsulta.reset();
    document.querySelector("#codigo").focus();
  });
}

document.querySelectorAll("[data-demo-form]").forEach((formulario) => {
  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const aviso = formulario.querySelector("[data-demo-feedback]");
    aviso.textContent = "Esta pantalla es una demostración: no se envió ni guardó información.";
  });
});

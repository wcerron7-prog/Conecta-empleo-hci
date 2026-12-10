(() => {
  const modalCampo = document.getElementById("modal-campo");
  const modalTitulo = document.getElementById("modal-titulo");
  const labelCampo = document.getElementById("label-campo");
  const inputCampo = document.getElementById("input-campo");
  const formCampo = document.getElementById("form-campo");
  const feedbackCampo = document.getElementById("mensaje-feedback");

  const btnNombre = document.getElementById("btn-nombre-apellido");
  const btnDistrito = document.getElementById("btn-distrito");
  const valorNombre = document.getElementById("valor-nombre");
  const valorDistrito = document.getElementById("valor-distrito");

  const btnCerrarModal = document.getElementById("btn-cerrar-modal");
  const btnCancelarModal = document.getElementById("btn-cancelar-modal");

  const modalAyuda = document.getElementById("modal-ayuda");
  const btnAyuda = document.getElementById("btn-ayuda");
  const btnCerrarAyuda = document.getElementById("btn-cerrar-ayuda");
  const btnEntendidoAyuda = document.getElementById("btn-entendido-ayuda");

  let campoActivo = null;

  const configuracionCampos = {
    nombre: {
      storageKey: "conecta_empleo_nombre",
      titulo: "Nombre y apellido",
      etiqueta: "Ingresa tu nombre y apellido:",
      placeholder: "Ej. Ana Lucía Quispe Pérez",
      textoVacio: "Toca para ingresar texto",
      elementoDestino: valorNombre
    },
    distrito: {
      storageKey: "conecta_empleo_distrito",
      titulo: "Distrito",
      etiqueta: "Ingresa tu distrito de residencia:",
      placeholder: "Ej. Ventanilla, Miraflores, San Juan...",
      textoVacio: "Toca para ingresar o elegir distrito",
      elementoDestino: valorDistrito
    }
  };

  function cargarDatosGuardados() {
    Object.values(configuracionCampos).forEach((cfg) => {
      const guardado = localStorage.getItem(cfg.storageKey);
      if (guardado && guardado.trim() !== "") {
        cfg.elementoDestino.textContent = guardado;
      } else {
        cfg.elementoDestino.textContent = cfg.textoVacio;
      }
    });
  }

  function abrirModalCampo(tipo) {
    const cfg = configuracionCampos[tipo];
    if (!cfg) return;

    campoActivo = tipo;
    modalTitulo.textContent = cfg.titulo;
    labelCampo.textContent = cfg.etiqueta;
    inputCampo.placeholder = cfg.placeholder;
    inputCampo.value = localStorage.getItem(cfg.storageKey) || "";
    feedbackCampo.textContent = "";

    modalCampo.hidden = false;
    setTimeout(() => inputCampo.focus(), 20);
  }

  function cerrarModalCampo() {
    modalCampo.hidden = true;
    campoActivo = null;
  }

  function abrirAyuda() {
    modalAyuda.hidden = false;
  }

  function cerrarAyuda() {
    modalAyuda.hidden = true;
  }

  btnNombre?.addEventListener("click", () => abrirModalCampo("nombre"));
  btnDistrito?.addEventListener("click", () => abrirModalCampo("distrito"));

  btnCerrarModal?.addEventListener("click", cerrarModalCampo);
  btnCancelarModal?.addEventListener("click", cerrarModalCampo);

  modalCampo?.addEventListener("click", (event) => {
    if (event.target === modalCampo) cerrarModalCampo();
  });

  formCampo?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!campoActivo) return;

    const textoLimpio = inputCampo.value.trim();
    if (!textoLimpio) {
      feedbackCampo.textContent = "Por favor, escribe un texto válido.";
      inputCampo.focus();
      return;
    }

    const cfg = configuracionCampos[campoActivo];
    localStorage.setItem(cfg.storageKey, textoLimpio);
    cfg.elementoDestino.textContent = textoLimpio;
    cerrarModalCampo();
  });

  btnAyuda?.addEventListener("click", abrirAyuda);
  btnCerrarAyuda?.addEventListener("click", cerrarAyuda);
  btnEntendidoAyuda?.addEventListener("click", cerrarAyuda);

  modalAyuda?.addEventListener("click", (event) => {
    if (event.target === modalAyuda) cerrarAyuda();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (!modalCampo.hidden) cerrarModalCampo();
      if (!modalAyuda.hidden) cerrarAyuda();
    }
  });

  cargarDatosGuardados();
})();

(() => {
  const formP2 = document.getElementById("form-pantalla2");
  if (!formP2) return;

  const saludoUsuario = document.getElementById("saludo-usuario");
  const selectTipoEmpleo = document.getElementById("select-tipo-empleo");
  const selectDistrito = document.getElementById("select-distrito");

  const btnAdjuntarCv = document.getElementById("btn-adjuntar-cv");
  const inputCv = document.getElementById("input-cv");
  const cvNombreArchivo = document.getElementById("cv-nombre-archivo");
  const feedbackP2 = document.getElementById("feedback-p2");

  const btnAyudaP2 = document.getElementById("btn-ayuda-p2");
  const modalAyudaP2 = document.getElementById("modal-ayuda-p2");
  const btnCerrarAyudaP2 = document.getElementById("btn-cerrar-ayuda-p2");
  const btnCancelarAyudaP2 = document.getElementById("btn-cancelar-ayuda-p2");
  const formDudaAyuda = document.getElementById("form-duda-ayuda");
  const inputDuda = document.getElementById("input-duda");
  const respuestaIaBox = document.getElementById("respuesta-ia-box");
  const textoRespuestaIa = document.getElementById("texto-respuesta-ia");

  // Cargar datos previos guardados en Pantalla 1
  const nombreGuardado = localStorage.getItem("conecta_empleo_nombre");
  const distritoGuardado = localStorage.getItem("conecta_empleo_distrito");
  const empleoGuardado = localStorage.getItem("conecta_empleo_tipo");
  const cvGuardado = localStorage.getItem("conecta_empleo_cv");

  if (nombreGuardado && saludoUsuario) {
    saludoUsuario.textContent = `Postulante: ${nombreGuardado}`;
  }

  if (distritoGuardado && selectDistrito) {
    const existeOpcion = Array.from(selectDistrito.options).some(
      (opt) => opt.value.toLowerCase() === distritoGuardado.toLowerCase()
    );
    if (!existeOpcion) {
      const nuevaOpcion = new Option(distritoGuardado, distritoGuardado);
      selectDistrito.add(nuevaOpcion);
    }
    selectDistrito.value = Array.from(selectDistrito.options).find(
      (opt) => opt.value.toLowerCase() === distritoGuardado.toLowerCase()
    ).value;
  }

  if (empleoGuardado && selectTipoEmpleo) {
    selectTipoEmpleo.value = empleoGuardado;
  }

  if (cvGuardado && cvNombreArchivo) {
    cvNombreArchivo.textContent = cvGuardado;
  }

  selectTipoEmpleo?.addEventListener("change", () => {
    localStorage.setItem("conecta_empleo_tipo", selectTipoEmpleo.value);
  });

  selectDistrito?.addEventListener("change", () => {
    localStorage.setItem("conecta_empleo_distrito", selectDistrito.value);
  });

  // Al hacer clic en el clip, abre el selector de archivos del dispositivo
  btnAdjuntarCv?.addEventListener("click", () => {
    inputCv?.click();
  });

  inputCv?.addEventListener("change", () => {
    const archivo = inputCv.files?.[0];
    if (archivo) {
      cvNombreArchivo.textContent = archivo.name;
      localStorage.setItem("conecta_empleo_cv", archivo.name);
      feedbackP2.textContent = `Archivo "${archivo.name}" listo. Presiona "Enviar" para confirmar.`;
    }
  });

  // Enviar formulario de Pantalla 2
  formP2.addEventListener("submit", (event) => {
    event.preventDefault();

    const tipo = selectTipoEmpleo.value;
    const distrito = selectDistrito.value;
    const cvActual = localStorage.getItem("conecta_empleo_cv");

    if (!tipo) {
      feedbackP2.textContent = "Por favor, selecciona un Tipo de empleo.";
      selectTipoEmpleo.focus();
      return;
    }

    if (!distrito) {
      feedbackP2.textContent = "Por favor, selecciona tu Distrito.";
      selectDistrito.focus();
      return;
    }

    if (!cvActual) {
      feedbackP2.textContent = "Haz clic en el clip para adjuntar tu Currículum antes de enviar.";
      btnAdjuntarCv.focus();
      return;
    }

    localStorage.setItem("conecta_empleo_tipo", tipo);
    localStorage.setItem("conecta_empleo_distrito", distrito);
    feedbackP2.textContent = `Currículum "${cvActual}" enviado correctamente (${tipo} — ${distrito}). Ya puedes pasar a Siguiente.`;
  });

  // Modal de Ayuda arriba a la derecha
  function abrirAyudaP2() {
    modalAyudaP2.hidden = false;
    setTimeout(() => inputDuda?.focus(), 20);
  }

  function cerrarAyudaP2() {
    modalAyudaP2.hidden = true;
  }

  btnAyudaP2?.addEventListener("click", abrirAyudaP2);
  btnCerrarAyudaP2?.addEventListener("click", cerrarAyudaP2);
  btnCancelarAyudaP2?.addEventListener("click", cerrarAyudaP2);

  modalAyudaP2?.addEventListener("click", (event) => {
    if (event.target === modalAyudaP2) cerrarAyudaP2();
  });

  formDudaAyuda?.addEventListener("submit", (event) => {
    event.preventDefault();
    const pregunta = inputDuda.value.trim();
    if (!pregunta) return;

    const pLower = pregunta.toLowerCase();
    let respuesta =
      "Selecciona primero la modalidad en 'Tipo de empleo', elige tu 'Distrito' más cercano y haz clic en el ícono del clip para subir tu CV en formato PDF o Word antes de pulsar 'Enviar'.";

    if (pLower.includes("cv") || pLower.includes("curriculum") || pLower.includes("currículum") || pLower.includes("archivo")) {
      respuesta =
        "Para subir tu Currículum, haz clic en el ícono del clip dentro del recuadro 'Enviar', selecciona tu archivo (.pdf, .doc o .docx) y luego presiona el botón naranja 'Enviar'.";
    } else if (pLower.includes("distrito")) {
      respuesta =
        "El campo 'Distrito' permite filtrar ofertas laborales cercanas a tu zona para reducir tiempos de traslado.";
    } else if (pLower.includes("empleo") || pLower.includes("modalidad") || pLower.includes("tiempo")) {
      respuesta =
        "En 'Tipo de empleo' puedes elegir entre Tiempo completo, Medio tiempo, Prácticas o modalidad Remoto/Híbrido según tu disponibilidad horaria.";
    }

    textoRespuestaIa.textContent = respuesta;
    respuestaIaBox.hidden = false;
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modalAyudaP2 && !modalAyudaP2.hidden) {
      cerrarAyudaP2();
    }
  });
})();

(() => {
  const btnEnviarTodo = document.getElementById("btn-enviar-todo");
  if (!btnEnviarTodo) return;

  const bannerExito = document.getElementById("banner-exito-p3");
  const detalleResumen = document.getElementById("detalle-resumen-p3");

  const btnRecomendaciones = document.getElementById("btn-recomendaciones");
  const modalRecomendaciones = document.getElementById("modal-recomendaciones");
  const btnCerrarRecomendaciones = document.getElementById("btn-cerrar-recomendaciones");
  const btnOkRecomendaciones = document.getElementById("btn-ok-recomendaciones");

  const btnAyudaP3 = document.getElementById("btn-ayuda-p3");
  const modalAyudaP3 = document.getElementById("modal-ayuda-p3");
  const btnCerrarAyudaP3 = document.getElementById("btn-cerrar-ayuda-p3");
  const btnCancelarAyudaP3 = document.getElementById("btn-cancelar-ayuda-p3");
  const formAyudaP3 = document.getElementById("form-ayuda-p3");
  const inputDudaP3 = document.getElementById("input-duda-p3");
  const respuestaIaP3 = document.getElementById("respuesta-ia-p3");
  const textoIaP3 = document.getElementById("texto-ia-p3");

  btnEnviarTodo.addEventListener("click", () => {
    const nombre = localStorage.getItem("conecta_empleo_nombre") || "Postulante registrado";
    const distrito = localStorage.getItem("conecta_empleo_distrito") || "Distrito seleccionado";
    const tipo = localStorage.getItem("conecta_empleo_tipo") || "Modalidad elegida";
    const cv = localStorage.getItem("conecta_empleo_cv") || "Currículum adjunto";

    detalleResumen.textContent = `Registro finalizado para ${nombre} | Tipo de empleo: ${tipo} | Distrito: ${distrito} | Archivo: ${cv}.`;
    bannerExito.hidden = false;
    btnEnviarTodo.textContent = "Enviado con éxito";
  });

  // Modal Recomendaciones
  function abrirRecomendaciones() {
    modalRecomendaciones.hidden = false;
  }

  function cerrarRecomendaciones() {
    modalRecomendaciones.hidden = true;
  }

  btnRecomendaciones?.addEventListener("click", abrirRecomendaciones);
  btnCerrarRecomendaciones?.addEventListener("click", cerrarRecomendaciones);
  btnOkRecomendaciones?.addEventListener("click", cerrarRecomendaciones);

  modalRecomendaciones?.addEventListener("click", (event) => {
    if (event.target === modalRecomendaciones) cerrarRecomendaciones();
  });

  // Modal Ayuda P3
  function abrirAyudaP3() {
    modalAyudaP3.hidden = false;
    setTimeout(() => inputDudaP3?.focus(), 20);
  }

  function cerrarAyudaP3() {
    modalAyudaP3.hidden = true;
  }

  btnAyudaP3?.addEventListener("click", abrirAyudaP3);
  btnCerrarAyudaP3?.addEventListener("click", cerrarAyudaP3);
  btnCancelarAyudaP3?.addEventListener("click", cerrarAyudaP3);

  modalAyudaP3?.addEventListener("click", (event) => {
    if (event.target === modalAyudaP3) cerrarAyudaP3();
  });

  formAyudaP3?.addEventListener("submit", (event) => {
    event.preventDefault();
    const consulta = inputDudaP3.value.trim();
    if (!consulta) return;

    const cLower = consulta.toLowerCase();
    let respuesta =
      "Al presionar 'Enviar todo terminado', el sistema registra tu encuesta y postulación completa y te muestra en pantalla la confirmación de éxito.";

    if (cLower.includes("editar") || cLower.includes("cambiar") || cLower.includes("corregir")) {
      respuesta =
        "Si deseas modificar algún dato antes o después de confirmar, puedes usar el botón blanco 'Anterior' o 'Inicio' para actualizar tu información.";
    } else if (cLower.includes("paso") || cLower.includes("recomendacion")) {
      respuesta =
        "Revisa el botón 'Recomendaciones ?' en la esquina superior izquierda para verificar los 4 pasos previos al envío final.";
    }

    textoIaP3.textContent = respuesta;
    respuestaIaP3.hidden = false;
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (modalRecomendaciones && !modalRecomendaciones.hidden) cerrarRecomendaciones();
      if (modalAyudaP3 && !modalAyudaP3.hidden) cerrarAyudaP3();
    }
  });
})();
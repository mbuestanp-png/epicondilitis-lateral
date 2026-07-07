console.log("Sistema iniciado correctamente.");

// ====================== ESCALA EVA ======================

const eva = document.getElementById("eva");
const valor = document.getElementById("valorEva");
const texto = document.getElementById("interpretacionEva");

if (eva) {

    valor.innerHTML = eva.value;
    actualizarEVA();

    eva.addEventListener("input", function () {
        valor.innerHTML = this.value;
        actualizarEVA();
    });

}

function actualizarEVA() {

    if (eva.value <= 2) {

        texto.innerHTML = "Dolor leve";

    } else if (eva.value <= 5) {

        texto.innerHTML = "Dolor moderado";

    } else if (eva.value <= 8) {

        texto.innerHTML = "Dolor intenso";

    } else {

        texto.innerHTML = "Dolor muy severo";

    }

}

// ====================== DIAGNÓSTICO ======================

function generarDiagnostico() {

    alert("La función sí se ejecutó");

    let cozen = document.getElementById("cozen").value;

    let resultado = document.getElementById("diagnosticoAutomatico");

    if (cozen === "positivo" && mill === "positivo" && maudsley === "positivo") {

        resultado.className = "alert alert-success";

        resultado.innerHTML =
            "Los resultados obtenidos muestran una alta compatibilidad con Epicondilitis Lateral. Se recomienda iniciar el tratamiento fisioterapéutico correspondiente.";

    } else if (cozen === "positivo" || mill === "positivo" || maudsley === "positivo") {

        resultado.className = "alert alert-warning";

        resultado.innerHTML =
            "Existen hallazgos compatibles con Epicondilitis Lateral. Se recomienda complementar la evaluación clínica.";

    } else {

        resultado.className = "alert alert-secondary";

        resultado.innerHTML =
            "Las pruebas realizadas no muestran resultados concluyentes para Epicondilitis Lateral.";

    }

}

// ====================== RESUMEN ======================

function actualizarResumen() {

    let cozen = document.getElementById("cozen").value;
    let mill = document.getElementById("mill").value;
    let maudsley = document.getElementById("maudsley").value;

    let resumen = document.getElementById("resumenPruebas");
    let estado = document.getElementById("estadoPaciente");

    resumen.innerHTML = `
        <strong>Cozen:</strong> ${cozen || "No evaluado"}<br>
        <strong>Mill:</strong> ${mill || "No evaluado"}<br>
        <strong>Maudsley:</strong> ${maudsley || "No evaluado"}
    `;

    let positivas = 0;

    if (cozen === "positivo") positivas++;
    if (mill === "positivo") positivas++;
    if (maudsley === "positivo") positivas++;

    if (positivas === 3) {

        estado.innerHTML = "Alta probabilidad de Epicondilitis Lateral.";

    } else if (positivas >= 1) {

        estado.innerHTML = "Hallazgos compatibles. Se recomienda continuar la evaluación.";

    } else {

        estado.innerHTML = "No existen suficientes hallazgos positivos.";

    }

}
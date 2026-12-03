/**
 * ====================================================================
 * LUNA TECH - ASISTENTE MULTIPASO DE INGRESO A REPARACIÓN
 * ====================================================================
 */

let pasoActual = 1;

// Órdenes iniciales de ejemplo en el tablero
const ORDENES_INICIALES = [
    {
        id: 'REP-2026-104',
        type: 'Laptop / Portátil',
        brand: 'HP',
        model: 'HP Pavilion Gaming 15',
        serial: '5CD2184KLM',
        client: 'Andrea López',
        mode: 'Pieza + Carcasa',
        parts: ['Bisagras', 'Carcasa Superior / Tapa'],
        origin: 'Cotizar repuesto nuevo en taller',
        problem: 'Se quebró la bisagra izquierda y levantó el marco de la pantalla al intentar cerrarla.',
        urgency: 'Estándar (24 - 48 horas)',
        status: 'En Diagnóstico'
    },
    {
        id: 'REP-2026-105',
        type: 'PC de Escritorio / Torre',
        brand: 'Ensamblada / Custom',
        model: 'Custom Ryzen 7 / RTX 4060',
        serial: 'LT-CUSTOM-892',
        client: 'Mateo Rivera',
        mode: 'Cambio de Pieza Interna',
        parts: ['Fuente de Poder (PC)', 'Ventilador / Disipador'],
        origin: 'Cotizar repuesto nuevo en taller',
        problem: 'Se apaga repentinamente al abrir juegos pesados y hace ruido fuerte en el ventilador.',
        urgency: 'Express (Mismo día)',
        status: 'En Reparación'
    }
];

let listaOrdenes = [];

document.addEventListener('DOMContentLoaded', () => {
    // 1. Cargar órdenes desde la base de datos (API). Si no hay servidor, usa localStorage o las iniciales
    listaOrdenes = [...ORDENES_INICIALES];
    cargarOrdenes();

    // 2. Menú móvil
    const mobileBtn = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    if (mobileBtn && navMenu) {
        mobileBtn.addEventListener('click', () => {
            navMenu.classList.toggle('nav-menu-active');
        });
    }

    // 3. Inicializar tablero y modo de reemplazo
    actualizarModoReemplazo();
    renderizarTableroOrdenes();
});

// ====================================================================
// CONEXIÓN CON LA API (base de datos en Azure)
// ====================================================================
let usandoApi = false;

function esc(texto) {
    return String(texto ?? '').replace(/[&<>"']/g, c => (
        { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));
}

async function cargarOrdenes() {
    try {
        const resp = await fetch('api/reparaciones');
        if (resp.status === 401) {
            // Sin sesión: se muestran solo las órdenes de ejemplo
            usandoApi = true;
            listaOrdenes = [...ORDENES_INICIALES];
            renderizarTableroOrdenes();
            return;
        }
        if (!resp.ok) throw new Error('HTTP ' + resp.status);
        const datos = await resp.json();
        if (datos.length > 0) listaOrdenes = datos;
        usandoApi = true;
    } catch (e) {
        usandoApi = false;
        try {
            const guardadas = localStorage.getItem('lunaTechReparaciones');
            if (guardadas) listaOrdenes = JSON.parse(guardadas);
        } catch (err) { /* sin almacenamiento local */ }
    }
    renderizarTableroOrdenes();
}

// ====================================================================
// NAVEGACIÓN Y VALIDACIÓN DEL ASISTENTE MULTIPASO
// ====================================================================
function siguientePaso(desdePaso) {
    if (!validarPaso(desdePaso)) return;
    irAPaso(desdePaso + 1);
}

function irAPaso(destino) {
    // Si intenta saltar adelante sin validar el paso actual, validar primero
    if (destino > pasoActual) {
        for (let p = pasoActual; p < destino; p++) {
            if (!validarPaso(p)) {
                irAPasoDirecto(p);
                return;
            }
        }
    }
    irAPasoDirecto(destino);
}

function irAPasoDirecto(numPaso) {
    pasoActual = numPaso;

    // Mostrar solo el panel del paso activo
    document.querySelectorAll('.wizard-step-pane').forEach(pane => pane.classList.remove('active'));
    const targetPane = document.getElementById(`step-pane-${numPaso}`);
    if (targetPane) targetPane.classList.add('active');

    // Actualizar indicadores del stepper
    document.querySelectorAll('.step-indicator').forEach(ind => {
        const stepNum = parseInt(ind.getAttribute('data-step'), 10);
        ind.classList.remove('active', 'completed');
        if (stepNum === numPaso) {
            ind.classList.add('active');
        } else if (stepNum < numPaso) {
            ind.classList.add('completed');
        }
    });

    // Actualizar badge de estado en la ventana
    const badge = document.getElementById('wizardStatusBadge');
    if (badge) {
        badge.textContent = `Paso ${numPaso} de 4`;
    }

    // Si llegamos al paso 4, generar vista previa del ticket
    if (numPaso === 4) {
        llenarResumenOrden();
    }
}

function validarPaso(numPaso) {
    limpiarErrores();

    if (numPaso === 1) {
        const model = document.getElementById('deviceModel').value.trim();
        const serial = document.getElementById('deviceSerial').value.trim();
        const client = document.getElementById('clientName').value.trim();
        let valido = true;

        if (!model) {
            document.getElementById('errModel').textContent = 'Por favor ingresa el modelo exacto del equipo.';
            valido = false;
        }
        if (!serial) {
            document.getElementById('errSerial').textContent = 'Por favor ingresa el número de serie (S/N).';
            valido = false;
        }
        if (!client) {
            document.getElementById('errClient').textContent = 'Ingresa tu nombre para identificar la orden.';
            valido = false;
        }
        return valido;
    }

    if (numPaso === 3) {
        const problem = document.getElementById('problemDescription').value.trim();
        if (problem.length < 8) {
            document.getElementById('errProblem').textContent = 'Por favor describe brevemente qué problema tiene la computadora.';
            return false;
        }
        return true;
    }

    return true;
}

function limpiarErrores() {
    document.querySelectorAll('.field-error').forEach(el => {
        el.textContent = '';
    });
}

// ====================================================================
// PASO 2: CAMBIO DE PIEZA O CARCASA
// ====================================================================
function actualizarModoReemplazo() {
    const radios = document.querySelectorAll('input[name="replacementMode"]');
    let modoSeleccionado = '';

    radios.forEach(r => {
        const card = r.closest('.mode-card');
        if (r.checked) {
            modoSeleccionado = r.value;
            if (card) card.classList.add('active-mode');
        } else {
            if (card) card.classList.remove('active-mode');
        }
    });

    const partsBox = document.getElementById('partsSelectionBox');
    if (partsBox) {
        if (modoSeleccionado.includes('Sin Cambio de Pieza')) {
            partsBox.style.opacity = '0.55';
        } else {
            partsBox.style.opacity = '1';
        }
    }
}

function obtenerPiezasSeleccionadas() {
    const seleccionadas = [];
    document.querySelectorAll('.part-cb:checked').forEach(cb => {
        seleccionadas.push(cb.value);
    });
    const customPart = document.getElementById('customPartInput').value.trim();
    if (customPart) {
        seleccionadas.push(customPart);
    }
    return seleccionadas;
}

// ====================================================================
// PASO 3: SÍNTOMAS RÁPIDOS
// ====================================================================
function agregarSintoma(texto) {
    const textarea = document.getElementById('problemDescription');
    if (!textarea) return;

    const actual = textarea.value.trim();
    if (actual.includes(texto)) return;

    textarea.value = actual ? `${actual}\n• ${texto}` : `• ${texto}`;
    textarea.focus();
}

// ====================================================================
// PASO 4: RESUMEN Y REGISTRO DE ORDEN
// ====================================================================
function recopilarDatosFormulario() {
    const type = document.getElementById('deviceType').value;
    const brand = document.getElementById('deviceBrand').value;
    const model = document.getElementById('deviceModel').value.trim();
    const serial = document.getElementById('deviceSerial').value.trim().toUpperCase();
    const client = document.getElementById('clientName').value.trim();
    const phone = document.getElementById('clientPhone').value.trim();

    const modeRadio = document.querySelector('input[name="replacementMode"]:checked');
    const mode = modeRadio ? modeRadio.value : 'Cambio de Pieza Interna';
    const parts = obtenerPiezasSeleccionadas();
    const origin = document.getElementById('partOrigin').value;

    const problem = document.getElementById('problemDescription').value.trim();
    const urgency = document.getElementById('repairUrgency').value;
    const charger = document.getElementById('includesCharger').value;

    return { type, brand, model, serial, client, phone, mode, parts, origin, problem, urgency, charger };
}

function llenarResumenOrden() {
    const d = recopilarDatosFormulario();

    document.getElementById('sumModelTitle').textContent = `${d.brand} ${d.model}`;
    document.getElementById('sumSerialCode').textContent = d.serial;
    document.getElementById('sumTypeBrand').textContent = `${d.type} · ${d.brand}`;
    document.getElementById('sumClient').textContent = d.phone ? `${d.client} (${d.phone})` : d.client;
    document.getElementById('sumMode').textContent = d.mode;
    document.getElementById('sumOrigin').textContent = d.origin;
    document.getElementById('sumParts').textContent = d.parts.length > 0 ? d.parts.join(', ') : 'Ninguna pieza especificada (solo revisión general)';
    document.getElementById('sumProblem').textContent = d.problem;
    document.getElementById('sumUrgency').textContent = d.urgency;
    document.getElementById('sumCharger').textContent = d.charger;
}

async function confirmarRegistroOrden() {
    const d = recopilarDatosFormulario();
    const datos = {
        type: d.type, brand: d.brand, model: d.model, serial: d.serial,
        client: d.client, phone: d.phone, mode: d.mode,
        parts: d.parts.length > 0 ? d.parts : ['Revisión General'],
        origin: d.origin, problem: d.problem, urgency: d.urgency, charger: d.charger
    };

    let nuevaOrden;
    try {
        const resp = await fetch('api/reparaciones', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datos)
        });
        if (resp.status === 401) {
            alert('Para registrar una orden de reparación primero debes iniciar sesión o crear una cuenta.');
            location.href = 'Login.html?next=reparaciones.html';
            return;
        }
        if (!resp.ok) throw new Error('HTTP ' + resp.status);
        nuevaOrden = await resp.json();
        usandoApi = true;
    } catch (e) {
        // Sin servidor: se guarda solo en este navegador
        usandoApi = false;
        nuevaOrden = { ...datos, id: 'REP-2026-' + Math.floor(200 + Math.random() * 799), status: 'Recibido en Taller' };
        try {
            localStorage.setItem('lunaTechReparaciones', JSON.stringify([nuevaOrden, ...listaOrdenes]));
        } catch (err) { /* sin almacenamiento local */ }
    }

    listaOrdenes.unshift(nuevaOrden);
    renderizarTableroOrdenes();
    reiniciarFormularioReparacion();

    // Desplazar suavemente hacia el tablero de órdenes
    const board = document.getElementById('ordenes-activas');
    if (board) {
        board.scrollIntoView({ behavior: 'smooth' });
    }
}

function renderizarTableroOrdenes() {
    const grid = document.getElementById('ordersCardsGrid');
    if (!grid) return;

    grid.innerHTML = listaOrdenes.map(ord => `
        <article class="order-card">
            <div class="order-card-header">
                <div class="repair-plate">
                    <div class="repair-plate-top">${esc(ord.id)}</div>
                    <div class="repair-plate-code">${esc(ord.serial)}</div>
                </div>
                <span class="order-status-pill">${esc(ord.status)}</span>
            </div>

            <h3 class="order-model-name">${esc(ord.brand)} · ${esc(ord.model)}</h3>
            <div class="order-meta-line">👤 ${esc(ord.client)} · ${esc(ord.type)}</div>
            <div class="order-meta-line">🔧 <strong>${esc(ord.mode)}:</strong> ${esc((ord.parts || []).join(', '))}</div>

            <div class="order-problem-preview">
                "${esc(ord.problem)}"
            </div>
        </article>
    `).join('');
}

function reiniciarFormularioReparacion() {
    const form = document.getElementById('repairWizardForm');
    if (form) form.reset();
    limpiarErrores();
    actualizarModoReemplazo();
    irAPasoDirecto(1);
}

// ====================================================================
// ENVIAR ORDEN DE REPARACIÓN POR WHATSAPP
// ====================================================================
function enviarOrdenWhatsApp() {
    const d = recopilarDatosFormulario();
    const piezasTxt = d.parts.length > 0 ? d.parts.join(', ') : 'Solo diagnóstico general';

    const mensaje = `🛠️ *INGRESO DE EQUIPO A REPARACIÓN - LUNA TECH*%0A%0A` +
        `👤 *Cliente:* ${encodeURIComponent(d.client)} ${d.phone ? '(' + encodeURIComponent(d.phone) + ')' : ''}%0A` +
        `💻 *Equipo:* ${encodeURIComponent(d.type)} - ${encodeURIComponent(d.brand)} ${encodeURIComponent(d.model)}%0A` +
        `🔢 *N° de Serie:* ${encodeURIComponent(d.serial)}%0A` +
        `🔧 *Intervención:* ${encodeURIComponent(d.mode)}%0A` +
        `📦 *Pieza / Carcasa:* ${encodeURIComponent(piezasTxt)}%0A` +
        `⚙️ *Repuesto:* ${encodeURIComponent(d.origin)}%0A` +
        `📝 *Problema reportado:* ${encodeURIComponent(d.problem)}%0A` +
        `⏱️ *Prioridad:* ${encodeURIComponent(d.urgency)}`;

    const numeroWhatsApp = '50499999999';
    window.open(`https://api.whatsapp.com/send?phone=${numeroWhatsApp}&text=${mensaje}`, '_blank');
}

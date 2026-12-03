/**
 * ====================================================================
 * LUNA TECH - CATÁLOGO DE COMPUTADORAS, SOFTWARE Y COTIZADOR EN VIVO
 * ====================================================================
 */

// Base de datos de información extendida para modales y detalles
const SISTEMAS_DB = {
    'sys-titan': {
        name: 'Titan Cyberpunk Ultra 4K',
        category: 'Gaming Ultra',
        price: 1850,
        img: 'IMG/animacion.gif',
        fallbackImg: 'IMG/Castillo.jpg',
        specs: [
            'Procesador: Intel Core i7-14700KF (20 núcleos, 28 hilos, 5.6 GHz)',
            'Tarjeta Gráfica: NVIDIA GeForce RTX 4070 Ti Super 16GB GDDR6X',
            'Memoria RAM: 32GB (2x16GB) DDR5 6000MHz Kingston Fury Beast RGB',
            'Almacenamiento: 2TB SSD NVMe M.2 PCIe 4.0 (7000 MB/s lectura)',
            'Placa Madre: ASUS ROG Strix B760-F Gaming WiFi DDR5',
            'Refrigeración: Líquida AIO 360mm Triple ARGB PWM',
            'Fuente de Poder: 850W 80 Plus Gold Full Modular',
            'Gabinete: Mid-Tower Vidrio Templado Panorámico con 4 ventiladores ARGB'
        ],
        fps: [
            { game: 'Cyberpunk 2077 (4K Ultra Ray Tracing DLSS 3)', fps: '95+ FPS' },
            { game: 'Call of Duty: Warzone (1440p Máximo)', fps: '185+ FPS' },
            { game: 'Valorant / CS2 (1440p Competitivo)', fps: '380+ FPS' },
            { game: 'Grand Theft Auto V / VI Ready (4K)', fps: '130+ FPS' }
        ],
        garantia: '3 años de garantía en componentes principales y soporte técnico vitalicio.'
    },
    'sys-apex': {
        name: 'Phantom Apex eSports Edition',
        category: 'Gaming Competitivo',
        price: 980,
        img: 'IMG/slide2.gif',
        fallbackImg: 'IMG/Trinchera.jpg',
        specs: [
            'Procesador: AMD Ryzen 5 7600X (6 núcleos, 12 hilos, 5.3 GHz Turbo)',
            'Tarjeta Gráfica: NVIDIA GeForce RTX 4060 Ti 8GB OC GDDR6',
            'Memoria RAM: 16GB (2x8GB) DDR5 5600MHz Kingston Fury Beast',
            'Almacenamiento: 1TB SSD NVMe M.2 PCIe 4.0 Ultrarrápido',
            'Placa Madre: MSI PRO B650M-A WiFi AM5',
            'Refrigeración: Disipador Torre Doble Fan Thermalright Peerless Assassin',
            'Fuente de Poder: 650W 80 Plus Bronze Certificada',
            'Gabinete: Chasis Mesh Alto Flujo de Aire con 3 Fans ARGB'
        ],
        fps: [
            { game: 'Valorant / Counter Strike 2 (1080p)', fps: '280+ FPS' },
            { game: 'Call of Duty Warzone (1080p Ultra)', fps: '125+ FPS' },
            { game: 'Fortnite (Modo Rendimiento 1080p)', fps: '240+ FPS' },
            { game: 'Apex Legends (1080p Muy Alto)', fps: '160+ FPS' }
        ],
        garantia: '2 años de garantía completa con mantenimiento preventivo gratis a los 6 meses.'
    },
    'sys-workstation': {
        name: 'Workstation Studio Pro 3D / Render',
        category: 'Workstation & Diseño',
        price: 2750,
        img: 'IMG/software.jpg',
        fallbackImg: 'IMG/Castillo.jpg',
        specs: [
            'Procesador: AMD Ryzen 9 7950X (16 núcleos, 32 hilos, hasta 5.7 GHz)',
            'Tarjeta Gráfica: NVIDIA GeForce RTX 4080 Super 16GB Studio Edition',
            'Memoria RAM: 64GB (2x32GB) DDR5 6000MHz Kingston Fury Pro',
            'Almacenamiento 1: 2TB SSD NVMe Gen4 (Lectura 7400 MB/s para proyectos activos)',
            'Almacenamiento 2: 4TB HDD Enterprise Seagate IronWolf para almacenamiento masivo',
            'Placa Madre: ASUS ProArt X670E-Creator WiFi (Doble Thunderbolt 4)',
            'Refrigeración: Líquida 360mm DeepCool LT720 Silent Edition',
            'Fuente de Poder: 1000W 80 Plus Platinum ATX 3.0 PCIe 5.0',
            'Gabinete: Fractal Design North / Meshify con paneles fonoabsorbentes'
        ],
        fps: [
            { game: 'Render Blender Classroom (Cycles GPU)', fps: '3.4 Segundos' },
            { game: 'V-Ray & Lumion 2024 (Escena Pesada)', fps: 'Render Real-Time' },
            { game: 'Premiere Pro Export 4K ProRes 10-bit', fps: '5x Más Rápido' },
            { game: 'AutoCAD & Revit BIM 3D', fps: 'Fluidez 120Hz sin tirones' }
        ],
        garantia: '3 años de garantía con reemplazo prioritario para empresas y profesionales.'
    },
    'sys-office': {
        name: 'Nexus Office & Multitask Pro',
        category: 'Oficina & Multitarea',
        price: 460,
        img: 'IMG/Castillo.jpg',
        fallbackImg: 'IMG/Castillo.jpg',
        specs: [
            'Procesador: Intel Core i5-13400 (10 núcleos, 16 hilos, 4.6 GHz)',
            'Tarjeta Gráfica: Gráficos integrados Intel UHD 730 con soporte para 2 monitores 4K',
            'Memoria RAM: 16GB DDR4 3200MHz Dual Channel',
            'Almacenamiento: 512GB SSD NVMe M.2 de alta velocidad',
            'Placa Madre: ASUS Prime B760M-A con HDMI + DisplayPort',
            'Refrigeración: Disipador Cooler Master Silencioso',
            'Fuente de Poder: 500W Certificada 80 Plus de bajo consumo',
            'Gabinete: Chasis Slim / Micro-ATX sobrio para oficina'
        ],
        fps: [
            { game: 'Multitarea: 30 pestañas Chrome + Excel + Zoom', fps: '100% Fluido' },
            { game: 'Arranque de Windows 11 Pro', fps: '7 Segundos' },
            { game: 'Consumo Eléctrico Promedio', fps: 'Bajo (35W - 85W)' }
        ],
        garantia: '2 años de garantía con soporte remoto inmediato.'
    },
    'sys-itx': {
        name: 'Stealth Mini-ITX Developer PC',
        category: 'Workstation Compacta',
        price: 840,
        img: 'IMG/Trinchera.jpg',
        fallbackImg: 'IMG/Trinchera.jpg',
        specs: [
            'Procesador: AMD Ryzen 7 5700G (8 núcleos, 16 hilos, 4.6 GHz)',
            'Tarjeta Gráfica: Radeon Graphics Vega 8 + Ranura PCIe lista para GPU dedicada',
            'Memoria RAM: 32GB (2x16GB) DDR4 3200MHz Corsair Vengeance',
            'Almacenamiento: 1TB SSD NVMe Gen4 M.2',
            'Placa Madre: Mini-ITX B550 con Wi-Fi 6E y Bluetooth 5.3',
            'Refrigeración: Noctua NH-L9a Low Profile Silent',
            'Fuente de Poder: SFX 500W 80 Plus Gold Modular',
            'Gabinete: Chasis de Aluminio Anodizado Compacto (9 Litros)'
        ],
        fps: [
            { game: 'Compilación de Código C++ / Rust / Node.js', fps: 'Ultrarrápido' },
            { game: 'Contenedores Docker concurrentes', fps: 'Hasta 15 contenedores' },
            { game: 'Nivel de Ruido en Operación', fps: 'Menos de 20 dB (Inaudible)' }
        ],
        garantia: '2 años de garantía certificada.'
    },
    'sys-laptop-rog': {
        name: 'ASUS ROG Strix G16 (2024)',
        category: 'Laptop Gaming Pro',
        price: 1690,
        img: 'IMG/slide2.gif',
        fallbackImg: 'IMG/software.jpg',
        specs: [
            'Procesador: Intel Core i9-13980HX (24 núcleos, 32 hilos, 5.6 GHz Turbo)',
            'Tarjeta Gráfica: NVIDIA GeForce RTX 4070 Laptop GPU 8GB GDDR6 (140W TGP con MUX Switch)',
            'Pantalla: 16 pulgadas ROG Nebula QHD+ (2560 x 1600) 240Hz 3ms 100% DCI-P3 con G-Sync',
            'Memoria RAM: 32GB DDR5 4800MHz Dual Channel',
            'Almacenamiento: 1TB SSD PCIe 4.0 NVMe M.2 Performance',
            'Refrigeración: Compuesto de Metal Líquido Conductonaut Extreme + 3 Ventiladores Arc Flow',
            'Teclado: Teclado RGB por tecla con Aura Sync y teclado numérico virtual',
            'Conectividad: Wi-Fi 6E (802.11ax) + Bluetooth 5.3 + Thunderbolt 4'
        ],
        fps: [
            { game: 'Cyberpunk 2077 (QHD Ultra con DLSS 3 Frame Gen)', fps: '110+ FPS' },
            { game: 'Call of Duty: Modern Warfare 3 (QHD Extremo)', fps: '145+ FPS' },
            { game: 'Forza Horizon 5 (QHD Máximo)', fps: '135+ FPS' }
        ],
        garantia: '2 años de garantía ASUS Internacional + Servicio técnico local.'
    }
};

// Tipo de cambio USD a moneda local (HNL Lempiras)
const TASA_CAMBIO_LOCAL = 24.80;

// Lista de software personalizado agregado por el usuario
let softwarePersonalizadoLista = [];

// ====================================================================
// INICIALIZACIÓN AL CARGAR EL DOCUMENTO
// ====================================================================
document.addEventListener('DOMContentLoaded', () => {
    // 1. Mostrar fecha de hoy en el recibo
    const dateElem = document.getElementById('quoteDate');
    if (dateElem) {
        const hoy = new Date();
        const opciones = { year: 'numeric', month: 'long', day: 'numeric' };
        dateElem.textContent = 'Fecha: ' + hoy.toLocaleDateString('es-ES', opciones);
    }

    // 2. Inicializar Filtros y Búsqueda del Catálogo
    inicializarFiltrosYBusqueda();

    // 3. Menú móvil
    const mobileBtn = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    if (mobileBtn && navMenu) {
        mobileBtn.addEventListener('click', () => {
            navMenu.classList.toggle('nav-menu-active');
        });
    }

    // 4. Si viene ?cotizar=modelo desde detalle-modelo.html, preseleccionarlo
    const urlParams = new URLSearchParams(window.location.search);
    const cotizarModelo = urlParams.get('cotizar');
    if (cotizarModelo) {
        const baseSelect = document.getElementById('quoteBaseSystemSelect');
        if (baseSelect && baseSelect.querySelector(`option[value="${cotizarModelo}"]`)) {
            baseSelect.value = cotizarModelo;
            seleccionarSistemaDesdeSelect();
        }
    }

    // 5. Calcular cotización inicial
    actualizarCotizacion();

    // 5. Control de visibilidad del menú según la posición del buscador
    inicializarMenuSegunBuscador();
});

// ====================================================================
// CONTROL DE VISIBILIDAD DEL MENÚ SEGÚN EL BUSCADOR
// "al momento de estar por debajo del buscador, no aparezca el menú;
//  al momento de estar arriba del buscador sí aparezca"
// ====================================================================
function inicializarMenuSegunBuscador() {
    const header = document.querySelector('.header');
    const trigger = document.getElementById('search-scroll-trigger') || document.getElementById('filtros');
    if (!header || !trigger) return;

    function evaluarVisibilidadMenu() {
        const triggerRect = trigger.getBoundingClientRect();
        // Si el trigger ya llegó a la altura del header (80px) o el usuario está por debajo del buscador:
        if (triggerRect.top <= 80) {
            header.classList.add('header-hidden');
        } else {
            // El usuario está por encima del buscador (en el Hero)
            header.classList.remove('header-hidden');
        }
    }

    window.addEventListener('scroll', evaluarVisibilidadMenu, { passive: true });
    window.addEventListener('resize', evaluarVisibilidadMenu, { passive: true });

    // Verificación inicial al cargar
    evaluarVisibilidadMenu();
}

// ====================================================================
// FILTROS Y BÚSQUEDA EN TIEMPO REAL
// ====================================================================
function inicializarFiltrosYBusqueda() {
    const searchInput = document.getElementById('catalogSearchInput');
    const clearBtn = document.getElementById('clearSearchBtn');
    const filterPills = document.querySelectorAll('.filter-pill');
    const systemCards = document.querySelectorAll('.system-card');

    let categoriaActual = 'all';

    function filtrarTarjetas() {
        const query = searchInput.value.toLowerCase().trim();

        systemCards.forEach(card => {
            const cardCat = card.getAttribute('data-category') || '';
            const cardName = card.getAttribute('data-name') || '';
            const cardText = card.innerText.toLowerCase();

            const coincideCategoria = (categoriaActual === 'all' || cardCat.includes(categoriaActual));
            const coincideBusqueda = (query === '' || cardText.includes(query) || cardName.toLowerCase().includes(query));

            if (coincideCategoria && coincideBusqueda) {
                card.style.display = 'flex';
                card.classList.add('fade-in-visible');
            } else {
                card.style.display = 'none';
                card.classList.remove('fade-in-visible');
            }
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', filtrarTarjetas);
    }

    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            searchInput.value = '';
            filtrarTarjetas();
            searchInput.focus();
        });
    }

    filterPills.forEach(pill => {
        pill.addEventListener('click', () => {
            filterPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            categoriaActual = pill.getAttribute('data-category');
            filtrarTarjetas();
        });
    });
}

// ====================================================================
// GESTIÓN DEL SISTEMA BASE EN EL COTIZADOR
// ====================================================================
function agregarSistemaAlCotizador(id, nombre, precio, breveDesc) {
    const select = document.getElementById('quoteBaseSystemSelect');
    if (select) {
        select.value = id;
    }

    const badge = document.getElementById('baseSystemDetailsBadge');
    if (badge) {
        badge.innerHTML = `
            <div class="selected-system-alert">
                <span class="badge-icon">✓</span>
                <div>
                    <strong>${nombre}</strong> seleccionado para cotización ($${precio.toFixed(2)} USD).
                    <p class="sub-info">${breveDesc}</p>
                </div>
            </div>
        `;
    }

    // Actualizar cálculo
    actualizarCotizacion();

    // Desplazar suavemente hacia el cotizador
    const cotizadorSection = document.getElementById('cotizador-montaje');
    if (cotizadorSection) {
        cotizadorSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function seleccionarSistemaDesdeSelect() {
    const select = document.getElementById('quoteBaseSystemSelect');
    const selectedVal = select.value;
    const badge = document.getElementById('baseSystemDetailsBadge');

    if (selectedVal === 'none') {
        if (badge) {
            badge.innerHTML = `<span>No se ha seleccionado equipo base. Puedes seleccionar uno arriba o traer tus componentes para ensamble.</span>`;
        }
    } else if (SISTEMAS_DB[selectedVal]) {
        const item = SISTEMAS_DB[selectedVal];
        if (badge) {
            badge.innerHTML = `
                <div class="selected-system-alert">
                    <span class="badge-icon">✓</span>
                    <div>
                        <strong>${item.name}</strong> ($${item.price.toFixed(2)} USD).
                        <p class="sub-info">${item.specs[0]} | ${item.specs[1]}</p>
                    </div>
                </div>
            `;
        }
    }

    actualizarCotizacion();
}

// ====================================================================
// SOFTWARE PERSONALIZADO A MEDIDA
// ====================================================================
function agregarSoftwarePersonalizado() {
    const input = document.getElementById('customSoftwareInput');
    const texto = input.value.trim();

    if (!texto) {
        input.focus();
        return;
    }

    // Agregar a la lista interna con precio referencial de instalación
    const item = {
        id: 'custom-' + Date.now(),
        nombre: texto,
        precio: 10.00 // costo estándar de instalación técnica
    };

    softwarePersonalizadoLista.push(item);
    input.value = '';

    renderizarTagsSoftwarePersonalizado();
    actualizarCotizacion();
}

function removerSoftwarePersonalizado(id) {
    softwarePersonalizadoLista = softwarePersonalizadoLista.filter(item => item.id !== id);
    renderizarTagsSoftwarePersonalizado();
    actualizarCotizacion();
}

function renderizarTagsSoftwarePersonalizado() {
    const container = document.getElementById('customSoftwareTagsList');
    if (!container) return;

    if (softwarePersonalizadoLista.length === 0) {
        container.innerHTML = '';
        return;
    }

    container.innerHTML = softwarePersonalizadoLista.map(item => `
        <span class="custom-sw-tag">
            <span>✨ ${item.nombre} (+$${item.precio.toFixed(2)})</span>
            <button type="button" class="tag-remove-btn" onclick="removerSoftwarePersonalizado('${item.id}')" title="Quitar">×</button>
        </span>
    `).join('');
}

// ====================================================================
// CÁLCULO DINÁMICO EN VIVO DE LA COTIZACIÓN
// ====================================================================
function actualizarCotizacion() {
    // 1. Precio Equipo Base
    const baseSelect = document.getElementById('quoteBaseSystemSelect');
    let precioBase = 0;
    let nombreBase = 'Sin equipo base (Solo Ensamble)';

    if (baseSelect && baseSelect.value !== 'none') {
        const opt = baseSelect.options[baseSelect.selectedIndex];
        precioBase = parseFloat(opt.getAttribute('data-price')) || 0;
        nombreBase = opt.text;
    }

    // 2. Precio Mano de Obra / Nivel de Montaje
    const laborRadios = document.querySelectorAll('input[name="laborType"]');
    let precioLabor = 25;
    let nombreLabor = 'Montaje Estándar';

    laborRadios.forEach(radio => {
        const cardParent = radio.closest('.labor-card');
        if (radio.checked) {
            precioLabor = parseFloat(radio.getAttribute('data-price')) || 25;
            const titleElem = cardParent ? cardParent.querySelector('.labor-title') : null;
            if (titleElem) nombreLabor = titleElem.innerText;
            if (cardParent) cardParent.classList.add('active-labor');
        } else {
            if (cardParent) cardParent.classList.remove('active-labor');
        }
    });

    // 3. Software Seleccionado
    const swCheckboxes = document.querySelectorAll('.sw-check:checked');
    let precioSoftware = 0;
    let softwareListHtml = [];
    let swCount = 0;

    swCheckboxes.forEach(cb => {
        const cost = parseFloat(cb.getAttribute('data-price')) || 0;
        const name = cb.getAttribute('data-name') || 'Software';
        precioSoftware += cost;
        swCount++;

        softwareListHtml.push(`
            <div class="quote-sw-row">
                <span class="sw-row-title">● ${name}</span>
                <span class="sw-row-price">${cost === 0 ? 'GRATIS' : '+$' + cost.toFixed(2)}</span>
            </div>
        `);
    });

    // Sumar software a medida personalizado
    softwarePersonalizadoLista.forEach(item => {
        precioSoftware += item.precio;
        swCount++;
        softwareListHtml.push(`
            <div class="quote-sw-row custom-highlight">
                <span class="sw-row-title">★ ${item.nombre} (A Pedido)</span>
                <span class="sw-row-price">+$${item.precio.toFixed(2)}</span>
            </div>
        `);
    });

    const quoteSwBox = document.getElementById('quoteSoftwareList');
    if (quoteSwBox) {
        if (softwareListHtml.length > 0) {
            quoteSwBox.innerHTML = softwareListHtml.join('');
        } else {
            quoteSwBox.innerHTML = `<div class="empty-sw-msg">No has seleccionado software aún. Puedes elegir programas en la sección superior.</div>`;
        }
    }

    // 4. Extras de Taller (Pasta térmica, respaldo, express)
    const extraChecks = document.querySelectorAll('.extra-check:checked');
    let precioExtras = 0;
    extraChecks.forEach(cb => {
        precioExtras += parseFloat(cb.getAttribute('data-price')) || 0;
    });

    // 5. Totalización
    const subtotal = precioBase + precioLabor + precioSoftware + precioExtras;
    const totalLocal = subtotal * TASA_CAMBIO_LOCAL;

    // 6. Actualizar elementos en el Recibo Oficial
    const receiptBasePrice = document.getElementById('receiptBasePrice');
    const receiptLaborPrice = document.getElementById('receiptLaborPrice');
    const receiptLaborName = document.getElementById('receiptLaborName');
    const receiptSwPrice = document.getElementById('receiptSwPrice');
    const receiptSwCount = document.getElementById('receiptSwCount');
    const receiptExtrasPrice = document.getElementById('receiptExtrasPrice');
    const receiptSubtotal = document.getElementById('receiptSubtotal');
    const receiptTotal = document.getElementById('receiptTotal');
    const receiptLocalTotal = document.getElementById('receiptLocalTotal');

    if (receiptBasePrice) receiptBasePrice.textContent = '$' + precioBase.toFixed(2);
    if (receiptLaborPrice) receiptLaborPrice.textContent = '$' + precioLabor.toFixed(2);
    if (receiptLaborName) receiptLaborName.textContent = nombreLabor;
    if (receiptSwPrice) receiptSwPrice.textContent = '$' + precioSoftware.toFixed(2);
    if (receiptSwCount) receiptSwCount.textContent = swCount;
    if (receiptExtrasPrice) receiptExtrasPrice.textContent = '$' + precioExtras.toFixed(2);
    if (receiptSubtotal) receiptSubtotal.textContent = '$' + subtotal.toFixed(2);
    if (receiptTotal) receiptTotal.textContent = '$' + subtotal.toFixed(2);
    if (receiptLocalTotal) receiptLocalTotal.textContent = '~ L. ' + totalLocal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' HNL';
}

// ====================================================================
// RESETEAR COTIZADOR
// ====================================================================
function reiniciarCotizador() {
    const baseSelect = document.getElementById('quoteBaseSystemSelect');
    if (baseSelect) baseSelect.value = 'none';

    const defaultLabor = document.querySelector('input[name="laborType"][value="basic"]');
    if (defaultLabor) defaultLabor.checked = true;

    document.querySelectorAll('.extra-check').forEach(cb => cb.checked = false);

    // Desmarcar todo software excepto kit esencial gratis
    document.querySelectorAll('.sw-check').forEach(cb => {
        cb.checked = (cb.getAttribute('data-price') === '0');
    });

    softwarePersonalizadoLista = [];
    renderizarTagsSoftwarePersonalizado();

    seleccionarSistemaDesdeSelect();
}

// ====================================================================
// MODAL DE DETALLES Y BENCHMARKS
// ====================================================================
function abrirModalDetalles(id) {
    const item = SISTEMAS_DB[id];
    if (!item) return;

    const modal = document.getElementById('systemDetailModal');
    const target = document.getElementById('modalContentTarget');
    if (!modal || !target) return;

    target.innerHTML = `
        <div class="modal-detail-wrapper">
            <div class="modal-gallery-side">
                <div class="modal-img-container">
                    <img src="${item.img}" alt="${item.name}" onerror="this.onerror=null;this.src='${item.fallbackImg}';">
                </div>
                <div class="modal-badge-group">
                    <span class="modal-category-tag">${item.category}</span>
                    <span class="modal-price-big">$${item.price.toFixed(2)} USD</span>
                    <span class="modal-price-local">~ L. ${(item.price * TASA_CAMBIO_LOCAL).toFixed(2)} HNL</span>
                </div>
                <button class="btn-modal-quote-now" onclick="agregarSistemaAlCotizador('${id}', '${item.name}', ${item.price}, 'Seleccionado desde Ficha Técnica'); cerrarModalDetalles(null);">
                    <span>⚡ Cotizar Este Sistema Ahora</span>
                </button>
            </div>

            <div class="modal-info-side">
                <h3 class="modal-title">${item.name}</h3>
                <p class="modal-warranty">🛡️ ${item.garantia}</p>

                <div class="modal-section-title">🔧 Ficha de Componentes Incluidos</div>
                <ul class="modal-specs-list">
                    ${item.specs.map(spec => `<li><span class="bullet">▪</span> ${spec}</li>`).join('')}
                </ul>

                <div class="modal-section-title">📊 Rendimiento & Benchmarks Estimados</div>
                <div class="modal-fps-grid">
                    ${item.fps.map(f => `
                        <div class="fps-item">
                            <span class="game-name">${f.game}</span>
                            <span class="game-fps">${f.fps}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function cerrarModalDetalles(e) {
    if (e && e.target && e.target !== e.currentTarget && !e.target.classList.contains('modal-close-btn')) {
        return;
    }
    const modal = document.getElementById('systemDetailModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Cerrar con Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        cerrarModalDetalles(null);
    }
});

// ====================================================================
// ENVIAR COTIZACIÓN POR WHATSAPP
// ====================================================================
function enviarCotizacionWhatsApp() {
    const baseSelect = document.getElementById('quoteBaseSystemSelect');
    let equipoBase = 'Ensamble de componentes personalizados';
    if (baseSelect && baseSelect.value !== 'none') {
        equipoBase = baseSelect.options[baseSelect.selectedIndex].text;
    }

    const receiptLaborName = document.getElementById('receiptLaborName')?.textContent || 'Estándar';
    const totalUSD = document.getElementById('receiptTotal')?.textContent || '$0.00';
    const totalLocal = document.getElementById('receiptLocalTotal')?.textContent || '';

    // Lista de software
    const swCheckboxes = document.querySelectorAll('.sw-check:checked');
    let swText = [];
    swCheckboxes.forEach(cb => {
        swText.push('  • ' + cb.getAttribute('data-name'));
    });
    softwarePersonalizadoLista.forEach(item => {
        swText.push('  • ' + item.nombre + ' (Personalizado)');
    });

    let mensaje = `👋 Hola Schwerer Gustav Quisiera Saber sobre este producto :%0A%0A`;
    mensaje += `🖥️ *Equipo Base:* ${encodeURIComponent(equipoBase)}%0A`;
    mensaje += `🛠️ *Mano de Obra y Montaje:* ${encodeURIComponent(receiptLaborName)}%0A`;

    if (swText.length > 0) {
        mensaje += `%0A📦 *Software y Programas a incorporar:*%0A${encodeURIComponent(swText.join('\n'))}%0A`;
    }

    // Extras
    const extras = [];
    document.querySelectorAll('.extra-check:checked').forEach(cb => {
        extras.push(cb.getAttribute('data-name'));
    });
    if (extras.length > 0) {
        mensaje += `%0A⚙️ *Extras:* ${encodeURIComponent(extras.join(', '))}%0A`;
    }

    mensaje += `%0A💰 *TOTAL COTIZADO:* *${encodeURIComponent(totalUSD)}* (${encodeURIComponent(totalLocal)})%0A`;
    mensaje += `%0A¿Tienen disponibilidad para comenzar con el armado? ¡Muchas gracias!`;

    const numeroWhatsApp = '50433491365';
    const url = `https://api.whatsapp.com/send?phone=${numeroWhatsApp}&text=${mensaje}`;
    window.open(url, '_blank');
}

/**
 * ====================================================================
 * LUNA TECH - DETALLE DE MODELO, GALERÍA, ESPECIFICACIONES Y FALLAS
 * ====================================================================
 * NOTA PARA PERSONALIZAR IMÁGENES:
 * En cada modelo, modifica las rutas dentro de `gallery: [ ... ]`
 * apuntando a tus fotos en la carpeta IMG/ (ej: "IMG/mi-pc-1.jpg").
 */

const TASA_CAMBIO_HNL = 24.80;

const MODELOS_DETALLE = {
    'sys-titan': {
        name: 'Titan Cyberpunk Ultra 4K',
        category: 'GAMING ULTRA',
        badgeClass: 'badge-gamer',
        stock: '● En Stock',
        price: 1850,
        overlayTag: 'RTX 4070 Ti SUPER 16GB',
        desc: 'Diseñada para correr cualquier juego AAA en Ultra 1440p/4K y streaming profesional sin pérdidas de frames, equipada con refrigeración líquida triple ventilador.',
        warranty: '🛡️ 3 años de garantía en componentes principales y soporte técnico especializado.',
        highlights: {
            cpu: 'Intel Core i7-14700KF',
            gpu: 'RTX 4070 Ti Super 16GB',
            ram: '32GB DDR5 6000MHz',
            storage: '2TB SSD NVMe Gen4'
        },
        // ESPACIO PARA AGREGAR TUS IMÁGENES DE ESTE MODELO
        gallery: [
            { src: 'IMG/animacion.gif', fallback: 'IMG/Castillo.jpg', caption: 'Vista 1 · Frontal' },
            { src: 'IMG/software.jpg', fallback: 'IMG/Trinchera.jpg', caption: 'Vista 2 · Interior' },
            { src: 'IMG/slide2.gif', fallback: 'IMG/Castillo.jpg', caption: 'Vista 3 · Setup RGB' },
            { src: 'IMG/Castillo.jpg', fallback: 'IMG/software.jpg', caption: 'Vista 4 · Detalles' }
        ],
        specs: [
            { key: 'Procesador (CPU)', value: 'Intel Core i7-14700KF (20 Núcleos / 28 Hilos, hasta 5.6 GHz)' },
            { key: 'Tarjeta Gráfica (GPU)', value: 'NVIDIA GeForce RTX 4070 Ti Super 16GB GDDR6X' },
            { key: 'Memoria RAM', value: '32GB (2x16GB) DDR5 6000MHz Kingston Fury Beast RGB' },
            { key: 'Almacenamiento', value: '2TB SSD NVMe M.2 PCIe 4.0 (Lectura 7,000 MB/s)' },
            { key: 'Placa Madre', value: 'ASUS ROG Strix B760-F Gaming WiFi DDR5' },
            { key: 'Refrigeración', value: 'Líquida AIO 360mm ARGB Triple Ventilador PWM' },
            { key: 'Fuente de Poder', value: '850W 80 Plus Gold Full Modular ATX 3.0' },
            { key: 'Gabinete & Flujo', value: 'Mid-Tower Vidrio Templado Panorámico + 4 Fans ARGB' },
            { key: 'Conectividad', value: 'Wi-Fi 6E, Bluetooth 5.3, Ethernet 2.5G, USB-C 20Gbps' }
        ],
        benchmarks: [
            { title: 'Cyberpunk 2077 (4K Ultra + Ray Tracing DLSS 3)', score: '95+ FPS' },
            { title: 'Call of Duty: Warzone (1440p Máximo)', score: '185+ FPS' },
            { title: 'Valorant / CS2 (1440p Competitivo)', score: '380+ FPS' },
            { title: 'Grand Theft Auto V (4K Ultra)', score: '130+ FPS' }
        ],
        faults: [
            {
                icon: '🌡️',
                title: 'Acumulación de polvo y burbujas en radiador líquido 360mm',
                severity: 'frecuente',
                severityLabel: 'Frecuente',
                cause: 'Tras 8-12 meses de uso intenso en gaming 4K, las aletas del radiador retienen pelusa reduciendo el intercambio térmico del i7-14700KF.',
                serviceName: 'Mantenimiento Térmico & Limpieza Profunda AIO',
                serviceDesc: 'Limpieza ultrasónica de radiador, filtros antipolvo y cambio de pasta térmica por Thermal Grizzly Kryonaut.',
                servicePrice: '$30.00'
            },
            {
                icon: '⚡',
                title: 'Inestabilidad o pantallazo azul al activar perfil XMP 6000MHz',
                severity: 'moderado',
                severityLabel: 'Moderado',
                cause: 'Versiones antiguas de BIOS en placas B760/Z790 presentan voltajes inestables en controlador de memoria DDR5 de alta frecuencia.',
                serviceName: 'Actualización de BIOS & Calibración XMP Estable',
                serviceDesc: 'Flasheo seguro de BIOS a última revisión y ajuste manual de voltajes VCCSA / VDDQ con prueba MemTest86.',
                servicePrice: '$18.00'
            },
            {
                icon: '🔌',
                title: 'Falso contacto o calentamiento en conector 12VHPWR de RTX 4070 Ti',
                severity: 'preventivo',
                severityLabel: 'Preventivo',
                cause: 'Dobleces muy cerrados en el cable PCIe 5.0 contra el panel de vidrio templado pueden aflojar los pines de potencia.',
                serviceName: 'Revisión Eléctrica & Re-rutado Cable 12VHPWR',
                serviceDesc: 'Inspección térmica de pines, ajuste firme con conector angular certificado y optimización de cable management.',
                servicePrice: '$20.00'
            }
        ]
    },

    'sys-apex': {
        name: 'Phantom Apex eSports Edition',
        category: 'BEST SELLER',
        badgeClass: 'badge-bestseller',
        stock: '● En Stock',
        price: 980,
        overlayTag: 'RTX 4060 Ti 8GB',
        desc: 'La máquina definitiva para Warzone, Valorant, CS2 y Fortnite a más de 240+ FPS en resolución competitiva 1080p y 1440p.',
        warranty: '🛡️ 2 años de garantía completa con mantenimiento preventivo gratis a los 6 meses.',
        highlights: {
            cpu: 'AMD Ryzen 5 7600X',
            gpu: 'NVIDIA RTX 4060 Ti 8GB',
            ram: '16GB DDR5 5600MHz',
            storage: '1TB SSD NVMe Gen4'
        },
        // ESPACIO PARA AGREGAR TUS IMÁGENES DE ESTE MODELO
        gallery: [
            { src: 'IMG/slide2.gif', fallback: 'IMG/Trinchera.jpg', caption: 'Vista 1 · Frontal' },
            { src: 'IMG/Trinchera.jpg', fallback: 'IMG/Castillo.jpg', caption: 'Vista 2 · Interior' },
            { src: 'IMG/animacion.gif', fallback: 'IMG/software.jpg', caption: 'Vista 3 · Setup RGB' },
            { src: 'IMG/software.jpg', fallback: 'IMG/Trinchera.jpg', caption: 'Vista 4 · Detalles' }
        ],
        specs: [
            { key: 'Procesador (CPU)', value: 'AMD Ryzen 5 7600X (6 Núcleos / 12 Hilos, 5.3 GHz Turbo)' },
            { key: 'Tarjeta Gráfica (GPU)', value: 'NVIDIA GeForce RTX 4060 Ti 8GB OC GDDR6' },
            { key: 'Memoria RAM', value: '16GB (2x8GB) DDR5 5600MHz Kingston Fury Beast' },
            { key: 'Almacenamiento', value: '1TB SSD NVMe M.2 PCIe 4.0 Ultrarrápido' },
            { key: 'Placa Madre', value: 'MSI PRO B650M-A WiFi AM5' },
            { key: 'Refrigeración', value: 'Disipador Torre Doble Pipe Thermalright ARGB' },
            { key: 'Fuente de Poder', value: '650W 80 Plus Bronze Certificada' },
            { key: 'Gabinete', value: 'Chasis Mesh Alto Flujo de Aire con 3 Fans ARGB' }
        ],
        benchmarks: [
            { title: 'Valorant / Counter Strike 2 (1080p Competitivo)', score: '280+ FPS' },
            { title: 'Call of Duty: Warzone (1080p Ultra)', score: '125+ FPS' },
            { title: 'Fortnite (Modo Rendimiento 1080p)', score: '240+ FPS' },
            { title: 'Apex Legends (1080p Muy Alto)', score: '160+ FPS' }
        ],
        faults: [
            {
                icon: '⏱️',
                title: 'Tiempo de arranque lento en plataforma AM5 (Memory Training)',
                severity: 'frecuente',
                severityLabel: 'Frecuente',
                cause: 'Por defecto, las placas B650 re-entrenan la memoria DDR5 en cada encendido, tardando 35-50 segundos en dar video.',
                serviceName: 'Activación Memory Context Restore & Afinamiento BIOS',
                serviceDesc: 'Configuración de arranque rápido AM5 en BIOS reduciendo el inicio de 45 segundos a menos de 10 segundos.',
                servicePrice: '$15.00'
            },
            {
                icon: '🔥',
                title: 'Picos de temperatura hasta 90°C en Ryzen 5 7600X',
                severity: 'moderado',
                severityLabel: 'Moderado',
                cause: 'La serie Ryzen 7000 busca su límite térmico de fábrica; si el disipador de torre tiene pasta seca, genera ruido excesivo de ventiladores.',
                serviceName: 'Undervolt PBO2 (-25 Curve Optimizer) + Pasta MX-6',
                serviceDesc: 'Ajuste de curva de voltaje sin pérdida de rendimiento (baja hasta 12°C) y aplicación de pasta Arctic MX-6.',
                servicePrice: '$22.00'
            },
            {
                icon: '🎮',
                title: 'Tirones (Stuttering) tras actualizaciones de Windows / Drivers',
                severity: 'preventivo',
                severityLabel: 'Preventivo',
                cause: 'Conflictos de caché de shaders de NVIDIA o procesos en segundo plano consumiendo CPU durante partidas competitivas.',
                serviceName: 'Limpieza DDU de Drivers & Optimización Zero Latency',
                serviceDesc: 'Reinstalación limpia de controladores gráficos con DDU y ajuste de prioridades de juego en Windows.',
                servicePrice: '$15.00'
            }
        ]
    },

    'sys-workstation': {
        name: 'Workstation Studio Pro 3D / Render',
        category: 'CREATOR PRO',
        badgeClass: 'badge-pro',
        stock: '● Armado Inmediato',
        price: 2750,
        overlayTag: 'RTX 4080 SUPER 16GB',
        desc: 'Estación de trabajo de máxima fiabilidad para arquitectura (AutoCAD, Revit, Lumion), Blender 3D y edición de video 8K en tiempo real.',
        warranty: '🛡️ 3 años de garantía con reemplazo prioritario para empresas y profesionales.',
        highlights: {
            cpu: 'AMD Ryzen 9 7950X',
            gpu: 'RTX 4080 Super 16GB',
            ram: '64GB DDR5 6000MHz',
            storage: '2TB NVMe + 4TB HDD'
        },
        // ESPACIO PARA AGREGAR TUS IMÁGENES DE ESTE MODELO
        gallery: [
            { src: 'IMG/software.jpg', fallback: 'IMG/Castillo.jpg', caption: 'Vista 1 · Frontal' },
            { src: 'IMG/Castillo.jpg', fallback: 'IMG/Trinchera.jpg', caption: 'Vista 2 · Interior' },
            { src: 'IMG/animacion.gif', fallback: 'IMG/software.jpg', caption: 'Vista 3 · Render Lab' },
            { src: 'IMG/Trinchera.jpg', fallback: 'IMG/Castillo.jpg', caption: 'Vista 4 · Conectividad' }
        ],
        specs: [
            { key: 'Procesador (CPU)', value: 'AMD Ryzen 9 7950X (16 Núcleos / 32 Hilos, hasta 5.7 GHz)' },
            { key: 'Tarjeta Gráfica (GPU)', value: 'NVIDIA RTX 4080 Super 16GB GDDR6X Studio Edition' },
            { key: 'Memoria RAM', value: '64GB (2x32GB) DDR5 6000MHz Kingston Fury Pro' },
            { key: 'Almacenamiento 1', value: '2TB SSD NVMe Gen4 (7,400 MB/s para proyectos activos)' },
            { key: 'Almacenamiento 2', value: '4TB HDD Enterprise Seagate IronWolf (Respaldo masivo)' },
            { key: 'Placa Madre', value: 'ASUS ProArt X670E-Creator WiFi (Doble Thunderbolt 4)' },
            { key: 'Refrigeración', value: 'Líquida 360mm DeepCool LT720 Silent Edition' },
            { key: 'Fuente de Poder', value: '1000W 80 Plus Platinum ATX 3.0 PCIe 5.0' }
        ],
        benchmarks: [
            { title: 'Render Blender Classroom (Cycles GPU OptiX)', score: '3.4 Segundos' },
            { title: 'V-Ray & Lumion 2024 (Escena Pesada)', score: 'Render Real-Time' },
            { title: 'Premiere Pro Export 4K ProRes 10-bit', score: '5x Más Rápido' },
            { title: 'AutoCAD & Revit BIM 3D Complejo', score: '120Hz Sin Tirones' }
        ],
        faults: [
            {
                icon: '💾',
                title: 'Caché de Premiere / After Effects saturando el SSD principal',
                severity: 'frecuente',
                severityLabel: 'Frecuente',
                cause: 'Los archivos temporales de renderizado y previsualización consumen cientos de gigabytes en pocos días si no se separan.',
                serviceName: 'Configuración de Discos Scratch & Limpieza de Caché',
                serviceDesc: 'Asignación dedicada de rutas de caché, optimización de espacio NVMe y respaldo automatizado en el HDD de 4TB.',
                servicePrice: '$20.00'
            },
            {
                icon: '🎨',
                title: 'Cierres inesperados en Lumion / Blender por driver Game Ready',
                severity: 'moderado',
                severityLabel: 'Moderado',
                cause: 'Usar controladores orientados a juegos en lugar de NVIDIA Studio Drivers provoca inestabilidad con motores CUDA/OptiX.',
                serviceName: 'Migración a NVIDIA Studio Drivers & Perfil CAD',
                serviceDesc: 'Instalación certificada de NVIDIA Studio Drivers y configuración de aceleración por hardware en suites Adobe/Autodesk.',
                servicePrice: '$18.00'
            },
            {
                icon: '🔋',
                title: 'Apagados repentinos por picos eléctricos en red sin protección',
                severity: 'preventivo',
                severityLabel: 'Preventivo',
                cause: 'Las fuentes Platinum de 1000W son muy sensibles a caídas de voltaje en edificios o estudios sin regulador/UPS de onda pura.',
                serviceName: 'Diagnóstico de Fuente & Asesoría de Respaldo UPS',
                serviceDesc: 'Prueba de rieles 12V bajo carga completa 100% y dimensionamiento de UPS senoidal pura para proteger proyectos.',
                servicePrice: '$25.00'
            }
        ]
    },

    'sys-office': {
        name: 'Nexus Office & Multitask Pro',
        category: 'OFICINA & PYME',
        badgeClass: 'badge-office',
        stock: '● En Stock',
        price: 460,
        overlayTag: 'INTEL UHD 730 DUAL 4K',
        desc: 'Excelente rapidez y bajo consumo para trabajo empresarial, sistemas contables, videoconferencias HD y multitarea fluida.',
        warranty: '🛡️ 2 años de garantía con soporte técnico remoto inmediato.',
        highlights: {
            cpu: 'Intel Core i5-13400',
            gpu: 'Intel UHD 730 Dual 4K',
            ram: '16GB DDR4 3200MHz',
            storage: '512GB SSD NVMe M.2'
        },
        // ESPACIO PARA AGREGAR TUS IMÁGENES DE ESTE MODELO
        gallery: [
            { src: 'IMG/Castillo.jpg', fallback: 'IMG/software.jpg', caption: 'Vista 1 · Frontal' },
            { src: 'IMG/software.jpg', fallback: 'IMG/Castillo.jpg', caption: 'Vista 2 · Interior' },
            { src: 'IMG/Trinchera.jpg', fallback: 'IMG/Castillo.jpg', caption: 'Vista 3 · Escritorio' },
            { src: 'IMG/animacion.gif', fallback: 'IMG/software.jpg', caption: 'Vista 4 · Detalles' }
        ],
        specs: [
            { key: 'Procesador (CPU)', value: 'Intel Core i5-13400 (10 Núcleos / 16 Hilos, 4.6 GHz)' },
            { key: 'Gráficos Integrados', value: 'Intel UHD Graphics 730 (Soporte 2 Monitores 4K HDMI + DP)' },
            { key: 'Memoria RAM', value: '16GB DDR4 3200MHz Dual Channel' },
            { key: 'Almacenamiento', value: '512GB SSD M.2 NVMe PCIe 3.0 Ultrarrápido' },
            { key: 'Placa Madre', value: 'ASUS Prime B760M-A con HDMI + DisplayPort' },
            { key: 'Enfriamiento', value: 'Cooler Silencioso de Alto Flujo' },
            { key: 'Fuente & Gabinete', value: '500W 80+ Eficiente | Gabinete Slim Compacto' }
        ],
        benchmarks: [
            { title: 'Multitarea: 30 pestañas Chrome + Excel + Zoom', score: '100% Fluido' },
            { title: 'Arranque de Windows 11 Pro', score: '7 Segundos' },
            { title: 'Consumo Eléctrico Promedio', score: '35W - 85W (Bajo)' }
        ],
        faults: [
            {
                icon: '🛡️',
                title: 'Lentitud repentina por adware o extensiones maliciosas en navegador',
                severity: 'frecuente',
                severityLabel: 'Frecuente',
                cause: 'Equipos de oficina expuestos a descargas de facturas, correos o macros desconocidas acumulan software publicitario en segundo plano.',
                serviceName: 'Desinfección Completa & Blindaje Antivirus ESET',
                serviceDesc: 'Eliminación profunda de malware/adware sin perder documentos contables e instalación de seguridad en tiempo real.',
                servicePrice: '$22.00'
            },
            {
                icon: '🖥️',
                title: 'Segundo monitor no detectado o resolución borrosa en HDMI/DP',
                severity: 'moderado',
                severityLabel: 'Moderado',
                cause: 'Adaptadores VGA/HDMI económicos o controladores genéricos de Windows Update desconfiguran el escritorio extendido.',
                serviceName: 'Instalación de Drivers Intel DCH & Calibración Dual Monitor',
                serviceDesc: 'Configuración oficial de gráficos Intel UHD 730 y ajuste de escala DPI para trabajo cómodo en dos pantallas.',
                servicePrice: '$12.00'
            },
            {
                icon: '🧹',
                title: 'Ruido en ventilador de fuente o cooler por ambiente de oficina',
                severity: 'preventivo',
                severityLabel: 'Preventivo',
                cause: 'Los gabinetes compactos ubicados en el suelo absorben polvo con rapidez, obstruyendo el disipador del procesador.',
                serviceName: 'Mantenimiento Preventivo Express de Oficina',
                serviceDesc: 'Soplado con aire comprimido antiestático, lubricación de ventiladores y verificación de salud S.M.A.R.T. del SSD.',
                servicePrice: '$15.00'
            }
        ]
    },

    'sys-itx': {
        name: 'Stealth Mini-ITX Developer PC',
        category: 'MINI-ITX DEV',
        badgeClass: 'badge-cyan',
        stock: '● En Stock',
        price: 840,
        overlayTag: 'ULTRA COMPACTA ITX',
        desc: 'Potente gabinete compacto de aluminio anodizado diseñado para ingenieros de software, analistas de datos y espacios reducidos.',
        warranty: '🛡️ 2 años de garantía certificada.',
        highlights: {
            cpu: 'AMD Ryzen 7 5700G',
            gpu: 'Radeon Vega 8 + PCIe',
            ram: '32GB DDR4 3200MHz',
            storage: '1TB SSD NVMe Gen4'
        },
        // ESPACIO PARA AGREGAR TUS IMÁGENES DE ESTE MODELO
        gallery: [
            { src: 'IMG/Trinchera.jpg', fallback: 'IMG/Castillo.jpg', caption: 'Vista 1 · Frontal' },
            { src: 'IMG/Castillo.jpg', fallback: 'IMG/Trinchera.jpg', caption: 'Vista 2 · Chasis ITX' },
            { src: 'IMG/software.jpg', fallback: 'IMG/Castillo.jpg', caption: 'Vista 3 · Setup Dev' },
            { src: 'IMG/slide2.gif', fallback: 'IMG/Trinchera.jpg', caption: 'Vista 4 · Detalles' }
        ],
        specs: [
            { key: 'Procesador (CPU)', value: 'AMD Ryzen 7 5700G (8 Núcleos / 16 Hilos, 4.6 GHz)' },
            { key: 'Gráficos', value: 'Radeon Vega 8 + Ranura PCIe 4.0 lista para GPU dedicada' },
            { key: 'Memoria RAM', value: '32GB (2x16GB) DDR4 3200MHz Corsair Vengeance' },
            { key: 'Almacenamiento', value: '1TB SSD NVMe Gen4 M.2' },
            { key: 'Placa Madre', value: 'Mini-ITX B550 con Wi-Fi 6E y Bluetooth 5.3' },
            { key: 'Refrigeración', value: 'Noctua NH-L9a Low Profile Silent' },
            { key: 'Fuente & Chasis', value: 'SFX 500W 80+ Gold Modular | Aluminio Cepillado (9L)' }
        ],
        benchmarks: [
            { title: 'Compilación C++ / Rust / Node.js', score: 'Ultrarrápido' },
            { title: 'Contenedores Docker Concurrentes', score: 'Hasta 15 Activos' },
            { title: 'Nivel de Ruido en Operación', score: '< 20 dB (Inaudible)' }
        ],
        faults: [
            {
                icon: '♨️',
                title: 'Temperatura elevada en SSD M.2 trasero por chasis compacto',
                severity: 'frecuente',
                severityLabel: 'Frecuente',
                cause: 'Las placas Mini-ITX ubican el segundo M.2 detrás de la motherboard donde casi no circula aire dentro de gabinetes de 9 litros.',
                serviceName: 'Instalación de Thermal Pad de Cobre/Grafeno en SSD',
                serviceDesc: 'Colocación de disipador de perfil ultra bajo con pad térmico de 12.8 W/mK reduciendo hasta 15°C en el NVMe.',
                servicePrice: '$16.00'
            },
            {
                icon: '🐧',
                title: 'Error de arranque Dual Boot (Windows borra el menú GRUB de Linux)',
                severity: 'moderado',
                severityLabel: 'Moderado',
                cause: 'Actualizaciones mayores de Windows sobrescriben la partición EFI ocultando el selector de Ubuntu/Fedora.',
                serviceName: 'Reparación de Bootloader GRUB / UEFI & Particiones',
                serviceDesc: 'Restauración limpia de la entrada EFI de Linux sin formatear ni perder repositorios o contenedores Docker.',
                servicePrice: '$18.00'
            },
            {
                icon: '📶',
                title: 'Baja intensidad de señal Wi-Fi 6E o desconexiones Bluetooth',
                severity: 'preventivo',
                severityLabel: 'Preventivo',
                cause: 'El chasis de aluminio anodizado actúa como jaula de Faraday si las antenas traseras quedan pegadas a la pared.',
                serviceName: 'Optimización de Antena Externa & Drivers MediaTek/Intel',
                serviceDesc: 'Instalación de base magnética externa para antenas Wi-Fi 6E y actualización de firmware de tarjeta inalámbrica.',
                servicePrice: '$14.00'
            }
        ]
    },

    'sys-laptop-rog': {
        name: 'ASUS ROG Strix G16 (2024)',
        category: 'LAPTOP GAMING PRO',
        badgeClass: 'badge-gamer',
        stock: '● En Stock',
        price: 1690,
        overlayTag: '16" QHD+ 240Hz | RTX 4070',
        desc: 'Máxima potencia portátil para jugadores exigentes y creadores de contenido en movimiento con pantalla ROG Nebula de 240Hz.',
        warranty: '🛡️ 2 años de garantía ASUS Internacional + Servicio técnico local.',
        highlights: {
            cpu: 'Intel Core i9-13980HX',
            gpu: 'RTX 4070 Laptop 8GB',
            ram: '32GB DDR5 4800MHz',
            storage: '1TB SSD NVMe Gen4'
        },
        // ESPACIO PARA AGREGAR TUS IMÁGENES DE ESTE MODELO
        gallery: [
            { src: 'IMG/slide2.gif', fallback: 'IMG/software.jpg', caption: 'Vista 1 · Portátil' },
            { src: 'IMG/software.jpg', fallback: 'IMG/Castillo.jpg', caption: 'Vista 2 · Pantalla 240Hz' },
            { src: 'IMG/animacion.gif', fallback: 'IMG/Trinchera.jpg', caption: 'Vista 3 · Teclado RGB' },
            { src: 'IMG/Trinchera.jpg', fallback: 'IMG/software.jpg', caption: 'Vista 4 · Puertos' }
        ],
        specs: [
            { key: 'Procesador (CPU)', value: 'Intel Core i9-13980HX (24 Núcleos / 32 Hilos, 5.6 GHz)' },
            { key: 'Tarjeta Gráfica (GPU)', value: 'NVIDIA RTX 4070 Laptop 8GB GDDR6 (140W TGP + MUX Switch)' },
            { key: 'Pantalla', value: '16" QHD+ (2560x1600) 240Hz 3ms 100% DCI-P3 G-Sync' },
            { key: 'Memoria RAM', value: '32GB DDR5 4800MHz Dual Channel' },
            { key: 'Almacenamiento', value: '1TB SSD NVMe PCIe 4.0 Performance' },
            { key: 'Refrigeración', value: 'Metal Líquido Conductonaut + Tri-Fan Technology' },
            { key: 'Conectividad', value: 'Wi-Fi 6E, Bluetooth 5.3, Thunderbolt 4, HDMI 2.1' }
        ],
        benchmarks: [
            { title: 'Cyberpunk 2077 (QHD Ultra + DLSS 3 Frame Gen)', score: '110+ FPS' },
            { title: 'Call of Duty MW3 (QHD Extremo)', score: '145+ FPS' },
            { title: 'Forza Horizon 5 (QHD Máximo)', score: '135+ FPS' }
        ],
        faults: [
            {
                icon: '🧪',
                title: 'Migración o secado parcial de Metal Líquido en CPU i9-13980HX',
                severity: 'frecuente',
                severityLabel: 'Frecuente',
                cause: 'Al transportar la laptop en mochila en posición vertical tras meses de uso, el metal líquido puede desplazarse dejando puntos calientes a 97°C.',
                serviceName: 'Mantenimiento Especializado de Metal Líquido / PTM7950',
                serviceDesc: 'Re-nivelación segura de Conductonaut Extreme o aplicación de Honeywell PTM7950 con protección dieléctrica.',
                servicePrice: '$40.00'
            },
            {
                icon: '🌀',
                title: 'Obstrucción de aspas en los 3 ventiladores Arc Flow',
                severity: 'moderado',
                severityLabel: 'Moderado',
                cause: 'Usar la laptop sobre cama o superficies textiles succiona fibras hacia las rejillas finas de cobre de la salida trasera.',
                serviceName: 'Limpieza Interna Tri-Fan & Desarme Completo de Disipadores',
                serviceDesc: 'Desmontaje de ventiladores, limpieza de disipadores de cobre y calibración de curvas en Armoury Crate / G-Helper.',
                servicePrice: '$25.00'
            },
            {
                icon: '🔋',
                title: 'Degradación prematura de batería por mantenerla siempre al 100%',
                severity: 'preventivo',
                severityLabel: 'Preventivo',
                cause: 'Jugar conectado todo el tiempo con carga al 100% genera estrés químico en celdas de litio por calor interno.',
                serviceName: 'Calibración de Batería & Límite Inteligente al 80%',
                serviceDesc: 'Diagnóstico de ciclos de desgaste y configuración de modo cuidado de batería para triplicar su vida útil.',
                servicePrice: '$12.00'
            }
        ]
    }
};

let modeloActualId = 'sys-titan';
let indiceImagenActual = 0;
let severidadFiltroActual = 'all';

// ====================================================================
// INICIALIZACIÓN
// ====================================================================
document.addEventListener('DOMContentLoaded', () => {
    // 1. Leer parámetro ?modelo= en la URL si viene desde Catalogo.html
    const params = new URLSearchParams(window.location.search);
    const modeloParam = params.get('modelo');
    if (modeloParam && MODELOS_DETALLE[modeloParam]) {
        modeloActualId = modeloParam;
    }

    // 2. Listeners del selector superior de modelos
    document.querySelectorAll('.model-pill').forEach(pill => {
        pill.addEventListener('click', () => {
            const id = pill.getAttribute('data-model');
            if (MODELOS_DETALLE[id]) {
                modeloActualId = id;
                indiceImagenActual = 0;
                cargarModelo(id);
            }
        });
    });

    // 3. Listeners de filtros de fallas comunes
    document.querySelectorAll('.fault-filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.fault-filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            severidadFiltroActual = btn.getAttribute('data-severity');
            renderizarFallas(MODELOS_DETALLE[modeloActualId]);
        });
    });

    // 4. Menú móvil
    const mobileBtn = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    if (mobileBtn && navMenu) {
        mobileBtn.addEventListener('click', () => {
            navMenu.classList.toggle('nav-menu-active');
        });
    }

    // 5. Renderizado inicial
    cargarModelo(modeloActualId);
});

// ====================================================================
// CARGAR TODA LA INFORMACIÓN DE UN MODELO
// ====================================================================
function cargarModelo(id) {
    const data = MODELOS_DETALLE[id];
    if (!data) return;

    // Actualizar pills activas
    document.querySelectorAll('.model-pill').forEach(p => {
        p.classList.toggle('active', p.getAttribute('data-model') === id);
    });

    // Breadcrumb y títulos
    document.getElementById('breadcrumbModelName').textContent = data.name;
    document.getElementById('detailModelTitle').textContent = data.name;
    document.getElementById('detailModelDesc').textContent = data.desc;
    document.getElementById('detailWarranty').textContent = data.warranty;
    document.getElementById('galleryOverlayTag').textContent = data.overlayTag;

    // Badges
    const catBadge = document.getElementById('detailCategoryBadge');
    catBadge.textContent = data.category;
    catBadge.className = 'system-badge ' + data.badgeClass;
    document.getElementById('detailStockBadge').textContent = data.stock;

    // Precios
    document.getElementById('detailPriceUsd').textContent = '$' + data.price.toLocaleString('en-US', { minimumFractionDigits: 2 });
    const precioLocal = data.price * TASA_CAMBIO_HNL;
    document.getElementById('detailPriceLocal').textContent = '~ L. ' + precioLocal.toLocaleString('en-US', { minimumFractionDigits: 2 }) + ' HNL';

    // Highlights rápidos
    document.getElementById('hlCpu').textContent = data.highlights.cpu;
    document.getElementById('hlGpu').textContent = data.highlights.gpu;
    document.getElementById('hlRam').textContent = data.highlights.ram;
    document.getElementById('hlStorage').textContent = data.highlights.storage;

    // Enlace al cotizador en Catalogo.html
    const btnQuote = document.getElementById('btnGoToQuote');
    if (btnQuote) {
        btnQuote.href = `Catalogo.html?cotizar=${id}#cotizador-montaje`;
    }

    // Renderizar Galería, Especificaciones y Fallas Comunes
    renderizarGaleria(data);
    renderizarEspecificaciones(data);
    renderizarFallas(data);
}

// ====================================================================
// GALERÍA DE IMÁGENES
// ====================================================================
function renderizarGaleria(data) {
    const thumbsContainer = document.getElementById('galleryThumbnails');
    if (!thumbsContainer) return;

    thumbsContainer.innerHTML = data.gallery.map((imgObj, idx) => `
        <button class="thumb-item ${idx === indiceImagenActual ? 'active' : ''}" onclick="seleccionarImagenGaleria(${idx})">
            <img src="${imgObj.src}" alt="${imgObj.caption}" onerror="this.onerror=null;this.src='${imgObj.fallback}';">
            <span class="thumb-caption">${imgObj.caption}</span>
        </button>
    `).join('');

    actualizarImagenPrincipal();
}

function seleccionarImagenGaleria(index) {
    indiceImagenActual = index;
    actualizarImagenPrincipal();

    document.querySelectorAll('#galleryThumbnails .thumb-item').forEach((btn, idx) => {
        btn.classList.toggle('active', idx === index);
    });
}

function cambiarImagenGaleria(delta) {
    const total = MODELOS_DETALLE[modeloActualId].gallery.length;
    indiceImagenActual = (indiceImagenActual + delta + total) % total;
    seleccionarImagenGaleria(indiceImagenActual);
}

function actualizarImagenPrincipal() {
    const mainImg = document.getElementById('mainGalleryImage');
    const imgObj = MODELOS_DETALLE[modeloActualId].gallery[indiceImagenActual];
    if (!mainImg || !imgObj) return;

    mainImg.style.opacity = '0.35';
    setTimeout(() => {
        mainImg.src = imgObj.src;
        mainImg.alt = imgObj.caption;
        mainImg.onerror = function () {
            this.onerror = null;
            this.src = imgObj.fallback;
        };
        mainImg.style.opacity = '1';
    }, 120);
}

// ====================================================================
// ESPECIFICACIONES TÉCNICAS Y BENCHMARKS
// ====================================================================
function renderizarEspecificaciones(data) {
    const specsContainer = document.getElementById('specsRowsContainer');
    const benchContainer = document.getElementById('benchmarksList');

    if (specsContainer) {
        specsContainer.innerHTML = data.specs.map(row => `
            <div class="spec-row-item">
                <span class="spec-row-key">${row.key}</span>
                <span class="spec-row-value">${row.value}</span>
            </div>
        `).join('');
    }

    if (benchContainer) {
        benchContainer.innerHTML = data.benchmarks.map(b => `
            <div class="benchmark-item">
                <span class="benchmark-title">${b.title}</span>
                <span class="benchmark-score">${b.score}</span>
            </div>
        `).join('');
    }
}

// ====================================================================
// FALLAS COMUNES Y SERVICIOS ASOCIADOS
// ====================================================================
function renderizarFallas(data) {
    const grid = document.getElementById('faultsGrid');
    if (!grid) return;

    const filtradas = data.faults.filter(f =>
        severidadFiltroActual === 'all' || f.severity === severidadFiltroActual
    );

    if (filtradas.length === 0) {
        grid.innerHTML = `<p style="color: #8b92a5; text-align: center; grid-column: 1 / -1;">No hay fallas registradas en esta categoría para este modelo.</p>`;
        return;
    }

    grid.innerHTML = filtradas.map(f => `
        <article class="fault-card">
            <div class="fault-card-top">
                <div class="fault-icon">${f.icon}</div>
                <span class="severity-badge severity-${f.severity}">${f.severityLabel}</span>
            </div>

            <h3 class="fault-title">${f.title}</h3>

            <div class="fault-cause-box">
                <strong>Causa probable:</strong> ${f.cause}
            </div>

            <div class="fault-service-box">
                <div class="service-header-row">
                    <span class="service-label">🛠️ ${f.serviceName}</span>
                    <span class="service-price-tag">${f.servicePrice}</span>
                </div>
                <p class="service-desc">${f.serviceDesc}</p>
                <button type="button" class="btn-request-service" onclick="solicitarServicioFalla('${data.name}', '${f.serviceName}', '${f.servicePrice}')">
                    Solicitar Diagnóstico / Servicio
                </button>
            </div>
        </article>
    `).join('');
}

// ====================================================================
// SOLICITAR SERVICIO VÍA WHATSAPP
// ====================================================================
function solicitarServicioFalla(modelo, servicio, precio) {
    const mensaje = `👋 ¡Hola Luna Tech Showroom! Necesito asistencia técnica:%0A%0A` +
        `💻 *Modelo:* ${encodeURIComponent(modelo)}%0A` +
        `🛠️ *Servicio solicitado:* ${encodeURIComponent(servicio)}%0A` +
        `💲 *Precio referencial:* ${encodeURIComponent(precio)}%0A%0A` +
        `¿Tienen disponibilidad para agendar revisión en taller?`;

    const numeroWhatsApp = '50499999999';
    window.open(`https://api.whatsapp.com/send?phone=${numeroWhatsApp}&text=${mensaje}`, '_blank');
}

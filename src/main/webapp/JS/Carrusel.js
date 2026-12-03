/**
 * ===================================================
 * CARRUSEL AUTOMÁTICO & CONTROLES
 * ===================================================
 */
document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.carousel-slide');
    const dotsContainer = document.querySelector('.carousel-indicators');
    const prevBtn = document.querySelector('.prev-btn-icon');
    const carouselSection = document.querySelector('.hero-carousel');

    if (!slides.length) return;

    let currentIndex = 0;
    const totalSlides = slides.length;
    const autoPlayIntervalTime = 5000; // 5 segundos entre imágenes (puedes cambiarlo)
    let autoPlayTimer = null;

    // 1. Generar los círculos indicadores dinámicamente según la cantidad de diapositivas
    dotsContainer.innerHTML = '';
    slides.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.classList.add('indicator-dot');
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', `Ir a imagen ${index + 1}`);
        if (index === 0) dot.classList.add('active');

        // Efecto visual de progreso
        const ring = document.createElement('span');
        ring.classList.add('progress-ring');
        dot.appendChild(ring);

        // Al hacer clic en un círculo, cambia a esa diapositiva
        dot.addEventListener('click', () => {
            goToSlide(index);
            resetAutoPlay();
        });

        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.indicator-dot');

    // 2. Función para mostrar una diapositiva específica
    function goToSlide(index) {
        slides[currentIndex].classList.remove('active');
        if (dots[currentIndex]) dots[currentIndex].classList.remove('active');

        currentIndex = index;
        if (currentIndex >= totalSlides) currentIndex = 0;
        if (currentIndex < 0) currentIndex = totalSlides - 1;

        slides[currentIndex].classList.add('active');
        if (dots[currentIndex]) dots[currentIndex].classList.add('active');
    }

    // 3. Funciones para diapositiva Siguiente y Anterior
    function nextSlide() {
        goToSlide(currentIndex + 1);
    }

    function prevSlide() {
        goToSlide(currentIndex - 1);
    }

    // 4. Botón de volver a la imagen anterior
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoPlay();
        });
    }

    // 5. Iniciar Carrusel Automático
    function startAutoPlay() {
        if (!autoPlayTimer) {
            autoPlayTimer = setInterval(nextSlide, autoPlayIntervalTime);
        }
    }

    function stopAutoPlay() {
        if (autoPlayTimer) {
            clearInterval(autoPlayTimer);
            autoPlayTimer = null;
        }
    }

    function resetAutoPlay() {
        stopAutoPlay();
        startAutoPlay();
    }

    // Pausar rotación automática cuando el cursor está sobre el carrusel
    if (carouselSection) {
        carouselSection.addEventListener('mouseenter', stopAutoPlay);
        carouselSection.addEventListener('mouseleave', startAutoPlay);
    }

    // Iniciar por primera vez
    startAutoPlay();

    // 6. Navegación con teclado (Flechas izquierda y derecha)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
            resetAutoPlay();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
            resetAutoPlay();
        }
    });

    // 7. Soporte para gestos táctiles (Swipe en celulares)
    let touchStartX = 0;
    let touchEndX = 0;

    carouselSection.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    carouselSection.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const threshold = 50;
        if (touchEndX < touchStartX - threshold) {
            nextSlide(); // Deslizar hacia la izquierda -> siguiente
            resetAutoPlay();
        }
        if (touchEndX > touchStartX + threshold) {
            prevSlide(); // Deslizar hacia la derecha -> anterior
            resetAutoPlay();
        }
    }

    // 8. Menú Móvil Hamburguesa
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
        });
    }

    // 9. Animación Interactiva 3D para las Tarjetas (Efecto Tilt de Inicio.css)
    const cards3D = document.querySelectorAll('.card');

    cards3D.forEach(card => {
        const parent = card.parentElement;
        if (!parent) return;

        parent.addEventListener('mousemove', (e) => {
            const rect = parent.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Rotación dinámica según la posición del cursor
            const xCenter = rect.width / 2;
            const yCenter = rect.height / 2;
            const rotateX = ((y - yCenter) / yCenter) * -12;
            const rotateY = ((x - xCenter) / xCenter) * 14;

            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });

        parent.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // 10. Desplegable / Modal al presionar SEE MORE
    const seeMoreBtns = document.querySelectorAll('.see-more');
    const closeBtns = document.querySelectorAll('.modal-close-btn');
    const overlays = document.querySelectorAll('.modal-overlay');

    seeMoreBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const targetModalId = btn.getAttribute('data-modal');
            if (targetModalId) {
                const targetModal = document.getElementById(targetModalId);
                if (targetModal) {
                    targetModal.classList.add('active');
                    document.body.style.overflow = 'hidden'; // Pausar scroll de fondo
                }
            }
        });
    });

    function closeModal(modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.card-modal');
            if (modal) closeModal(modal);
        });
    });

    overlays.forEach(overlay => {
        overlay.addEventListener('click', () => {
            const modal = overlay.closest('.card-modal');
            if (modal) closeModal(modal);
        });
    });

    // Cerrar con la tecla Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.card-modal.active');
            if (activeModal) closeModal(activeModal);
        }
    });

    // 11. Animación de Aparición al hacer scroll (Scroll Reveal Escalonado)
    const cardParents = document.querySelectorAll('.parent');

    if ('IntersectionObserver' in window) {
        const cardObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('card-appear');
                    observer.unobserve(entry.target); // Dejar de observar una vez que ya apareció
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        });

        cardParents.forEach(parent => cardObserver.observe(parent));
    } else {
        // Respaldo para navegadores antiguos
        cardParents.forEach(parent => parent.classList.add('card-appear'));
    }

    // 12. Tablero de Tipos de Reparación de Computadoras (Cálculo del total)
    const repairCards = document.querySelectorAll('.repair-card-item');
    const selectedList = document.getElementById('selected-list');
    const totalDisplay = document.getElementById('total-amount-display');
    const hardwareTotalDisplay = document.getElementById('hardware-total-display');
    const btnReset = document.getElementById('btn-reset-order');
    const btnFinalize = document.getElementById('btn-finalize-order');
    const btnAddRepair = document.getElementById('btn-add-repair');
    const repairSelect = document.getElementById('repair-select');
    const equipmentInput = document.getElementById('equipment-input');

    let selectedRepairs = [];

    function updateSummary() {
        if (!selectedList || !totalDisplay) return;

        if (selectedRepairs.length === 0) {
            selectedList.innerHTML = '<span class="no-items-text">Haz clic en "Añadir" en las reparaciones de arriba para sumarlas al total.</span>';
            totalDisplay.textContent = '$0.00';
            if (hardwareTotalDisplay) hardwareTotalDisplay.textContent = '$0.00';
            return;
        }

        selectedList.innerHTML = '';
        let total = 0;

        selectedRepairs.forEach((item, index) => {
            total += item.price;
            const chip = document.createElement('div');
            chip.className = 'selected-chip';
            chip.innerHTML = `<span>${item.name} ($${item.price.toFixed(2)})</span><span class="selected-chip-remove" data-index="${index}" title="Quitar">✕</span>`;
            selectedList.appendChild(chip);
        });

        totalDisplay.textContent = `$${total.toFixed(2)}`;
        if (hardwareTotalDisplay) hardwareTotalDisplay.textContent = `$${total.toFixed(2)}`;

        // Eventos para quitar items desde los chips
        document.querySelectorAll('.selected-chip-remove').forEach(removeBtn => {
            removeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const idx = parseInt(removeBtn.getAttribute('data-index'));
                const removedItem = selectedRepairs.splice(idx, 1)[0];
                
                // Actualizar estilo de la tarjeta correspondiente
                document.querySelectorAll('.repair-card-item').forEach(card => {
                    if (card.getAttribute('data-name') === removedItem.name) {
                        card.classList.remove('selected');
                        const btn = card.querySelector('.repair-action-btn');
                        if (btn) btn.textContent = 'Añadir';
                    }
                });

                updateSummary();
            });
        });
    }

    // Toggle al hacer clic en las tarjetas de reparación y hardware
    function bindCardEvents() {
        document.querySelectorAll('.repair-card-item').forEach(card => {
            card.addEventListener('click', () => {
                const name = card.getAttribute('data-name');
                const price = parseFloat(card.getAttribute('data-price')) || 0;
                const btn = card.querySelector('.repair-action-btn');

                // Pequeña animación táctil de clic
                if (btn) {
                    btn.style.transform = 'scale(0.92)';
                    setTimeout(() => { btn.style.transform = ''; }, 180);
                }

                const existingIndex = selectedRepairs.findIndex(item => item.name === name);
                if (existingIndex > -1) {
                    // Quitar
                    selectedRepairs.splice(existingIndex, 1);
                    card.classList.remove('selected');
                    if (btn) btn.textContent = 'Añadir';
                } else {
                    // Añadir
                    selectedRepairs.push({ name, price });
                    card.classList.add('selected');
                    if (btn) btn.textContent = 'Añadido';
                }
                updateSummary();
            });
        });
    }

    bindCardEvents();

    // Botón para reiniciar selección
    if (btnReset) {
        btnReset.addEventListener('click', () => {
            selectedRepairs = [];
            document.querySelectorAll('.repair-card-item').forEach(card => {
                card.classList.remove('selected');
                const btn = card.querySelector('.repair-action-btn');
                if (btn) btn.textContent = 'Añadir';
            });
            updateSummary();
        });
    }

    // Botón para finalizar / cotizar
    if (btnFinalize) {
        btnFinalize.addEventListener('click', () => {
            if (selectedRepairs.length === 0) {
                alert('Por favor selecciona al menos una reparación para calcular el presupuesto.');
                return;
            }
            const total = selectedRepairs.reduce((acc, curr) => acc + curr.price, 0);
            const equipo = equipmentInput && equipmentInput.value.trim() ? equipmentInput.value.trim() : 'Equipo General';
            alert(`Presupuesto generado para: ${equipo}\nTotal de reparaciones y hardware: $${total.toFixed(2)}\n¡Orden lista para procesar!`);
        });
    }

    // Botón para ingresar reparación rápida desde el selector
    if (btnAddRepair && repairSelect) {
        btnAddRepair.addEventListener('click', () => {
            const selectedOpt = repairSelect.options[repairSelect.selectedIndex];
            if (!selectedOpt || !selectedOpt.value) {
                alert('Selecciona un tipo de reparación del menú desplegable.');
                return;
            }

            const name = selectedOpt.value;
            const price = parseFloat(selectedOpt.getAttribute('data-price')) || 50;

            const existingIndex = selectedRepairs.findIndex(item => item.name === name);
            if (existingIndex === -1) {
                selectedRepairs.push({ name, price });
                document.querySelectorAll('.repair-card-item').forEach(card => {
                    if (card.getAttribute('data-name') === name) {
                        card.classList.add('selected');
                        const btn = card.querySelector('.repair-action-btn');
                        if (btn) btn.textContent = 'Añadido';
                    }
                });
                updateSummary();
            }
        });
    }

    // 13. Pestañas del Tablero de Reparación (Animación de cambio y aparición)
    const windowTabs = document.querySelectorAll('.window-tab');
    const tabViews = document.querySelectorAll('.tab-content-view');

    windowTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetId = tab.getAttribute('data-tab');
            if (!targetId) return;

            // Animación al botón presionado
            tab.style.transform = 'scale(0.95)';
            setTimeout(() => { tab.style.transform = ''; }, 150);

            // Actualizar pestaña activa
            windowTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Mostrar vista con animación de entrada
            tabViews.forEach(view => {
                view.classList.remove('active');
                if (view.id === targetId) {
                    view.style.animation = 'none';
                    view.offsetHeight; // Forzar reflow
                    view.style.animation = '';
                    view.classList.add('active');
                }
            });
        });
    });
});

/**
 * GALERÍA DE ARTE - SUBASTAS
 * Aplicación principal
 */

(function() {
    'use strict';

    // === ESTADO DE LA APLICACIÓN ===
    let currentSlide = 0;
    let slidesPerView = 4;
    let currentObra = null;
    let isDragging = false;
    let startX = 0;
    let scrollLeft = 0;

    // === ELEMENTOS DEL DOM ===
    const slideshowTrack = document.getElementById('slideshowTrack');
    const indicators = document.getElementById('indicators');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');
    const commentForm = document.getElementById('commentForm');
    const toast = document.getElementById('toast');

    // === INICIALIZACIÓN ===
    function init() {
        updateSlidesPerView();
        renderObras();
        renderIndicators();
        updateGalleryInfo();
        setupEventListeners();
        updateSlidePosition();
    }

    // === CALCULAR OBRAS POR VISTA ===
    function updateSlidesPerView() {
        const width = window.innerWidth;
        if (width < 480) {
            slidesPerView = 1;
        } else if (width < 768) {
            slidesPerView = 2;
        } else if (width < 1024) {
            slidesPerView = 3;
        } else {
            slidesPerView = 4;
        }
    }

    // === RENDERIZAR OBRAS ===
    function renderObras() {
        slideshowTrack.innerHTML = OBRAS.map(obra => {
            const hasBids = obra.pujaExclusiva > 0 || obra.pujaColeccionista > 0;
            const hasExclusiveBid = obra.pujaExclusiva > 0;
            let badgeHTML = '';

            if (hasExclusiveBid) {
                badgeHTML = '<span class="obra-badge exclusive-bid">Puja exclusiva</span>';
            } else if (hasBids) {
                badgeHTML = '<span class="obra-badge has-bids">Con pujas</span>';
            }

            const maxBid = Math.max(obra.pujaExclusiva, obra.pujaColeccionista);

            return `
                <article class="obra-card" data-id="${obra.id}">
                    ${badgeHTML}
                    <img
                        src="${obra.imagen}"
                        alt="${obra.titulo}"
                        class="obra-card-image"
                        loading="lazy"
                    >
                    <div class="obra-card-overlay">
                        <h3 class="obra-card-title">${obra.titulo}</h3>
                        ${maxBid > 0
                            ? `<p class="obra-card-bid">Puja más alta: ${GALLERY_CONFIG.moneda}${maxBid}</p>`
                            : `<p class="obra-card-bid">Sin pujas aún</p>`
                        }
                    </div>
                </article>
            `;
        }).join('');

        // Event listeners para cada obra
        document.querySelectorAll('.obra-card').forEach(card => {
            card.addEventListener('click', () => {
                const id = parseInt(card.dataset.id);
                openModal(id);
            });
        });
    }

    // === RENDERIZAR INDICADORES ===
    function renderIndicators() {
        const totalGroups = Math.ceil(OBRAS.length / slidesPerView);
        indicators.innerHTML = Array.from({ length: totalGroups }, (_, i) =>
            `<span class="indicator ${i === 0 ? 'active' : ''}" data-index="${i}"></span>`
        ).join('');

        indicators.querySelectorAll('.indicator').forEach(ind => {
            ind.addEventListener('click', () => {
                currentSlide = parseInt(ind.dataset.index);
                updateSlidePosition();
            });
        });
    }

    // === ACTUALIZAR POSICIÓN DEL SLIDESHOW ===
    function updateSlidePosition() {
        const cardWidth = 280 + 24; // ancho + gap
        const offset = currentSlide * slidesPerView * cardWidth;
        slideshowTrack.style.transform = `translateX(-${offset}px)`;

        // Actualizar indicadores
        indicators.querySelectorAll('.indicator').forEach((ind, i) => {
            ind.classList.toggle('active', i === currentSlide);
        });
    }

    // === NAVEGACIÓN ===
    function nextSlide() {
        const totalGroups = Math.ceil(OBRAS.length / slidesPerView);
        currentSlide = (currentSlide + 1) % totalGroups;
        updateSlidePosition();
    }

    function prevSlide() {
        const totalGroups = Math.ceil(OBRAS.length / slidesPerView);
        currentSlide = (currentSlide - 1 + totalGroups) % totalGroups;
        updateSlidePosition();
    }

    // === ACTUALIZAR INFO DE LA GALERÍA ===
    function updateGalleryInfo() {
        document.getElementById('totalObras').textContent = OBRAS.length;

        const obrasConPujas = OBRAS.filter(o =>
            o.pujaExclusiva > 0 || o.pujaColeccionista > 0
        ).length;
        document.getElementById('obrasPujadas').textContent = obrasConPujas;

        document.getElementById('diasRestantes').textContent = GALLERY_CONFIG.diasRestantes;

        // Actualizar título y subtítulo
        document.querySelector('.gallery-title').textContent = GALLERY_CONFIG.titulo;
        document.querySelector('.gallery-subtitle').textContent = GALLERY_CONFIG.coleccion;
    }

    // === MODAL ===
    function openModal(obraId) {
        currentObra = OBRAS.find(o => o.id === obraId);
        if (!currentObra) return;

        // Imagen y detalles básicos
        document.getElementById('modalImage').src = currentObra.imagen;
        document.getElementById('modalImage').alt = currentObra.titulo;
        document.getElementById('modalTitle').textContent = currentObra.titulo;
        document.getElementById('modalDescription').textContent = currentObra.descripcion;
        document.getElementById('modalTecnica').textContent = currentObra.tecnica;
        document.getElementById('modalDimensiones').textContent = currentObra.dimensiones;
        document.getElementById('modalYear').textContent = currentObra.year;

        // Calcular mínimos de subasta
        const minExclusiva = currentObra.costoImpresion + currentObra.costoEnvio;
        const minColeccionista = Math.round(minExclusiva * GALLERY_CONFIG.margenColeccionista);

        document.getElementById('minExclusiva').textContent = minExclusiva;
        document.getElementById('minColeccionista').textContent = minColeccionista;

        // Pujas actuales
        document.getElementById('pujaExclusiva').textContent =
            currentObra.pujaExclusiva > 0 ? `${GALLERY_CONFIG.moneda}${currentObra.pujaExclusiva}` : 'Sin pujas';
        document.getElementById('pujaColeccionista').textContent =
            currentObra.pujaColeccionista > 0 ? `${GALLERY_CONFIG.moneda}${currentObra.pujaColeccionista}` : 'Sin pujas';

        // Establecer valor mínimo en los inputs
        document.getElementById('bidExclusiva').min = minExclusiva;
        document.getElementById('bidExclusiva').placeholder = `Mín. ${minExclusiva}`;
        document.getElementById('bidColeccionista').min = minColeccionista;
        document.getElementById('bidColeccionista').placeholder = `Mín. ${minColeccionista}`;

        // Renderizar comentarios
        renderComments();

        // Mostrar modal
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
        currentObra = null;

        // Limpiar inputs
        document.getElementById('bidExclusiva').value = '';
        document.getElementById('bidColeccionista').value = '';
        document.getElementById('commenterName').value = '';
        document.getElementById('commentText').value = '';
    }

    // === COMENTARIOS ===
    function renderComments() {
        const commentsList = document.getElementById('commentsList');
        const commentCount = document.getElementById('commentCount');

        if (!currentObra || currentObra.comentarios.length === 0) {
            commentsList.innerHTML = '<p style="color: var(--text-muted); font-size: 0.9rem;">Sé el primero en comentar esta obra.</p>';
            commentCount.textContent = '(0)';
            return;
        }

        commentCount.textContent = `(${currentObra.comentarios.length})`;
        commentsList.innerHTML = currentObra.comentarios.map(c => `
            <div class="comment-item">
                <div class="comment-header">
                    <span class="comment-author">${escapeHtml(c.autor)}</span>
                    <span class="comment-date">${formatDate(c.fecha)}</span>
                </div>
                <p class="comment-body">${escapeHtml(c.texto)}</p>
            </div>
        `).join('');
    }

    function addComment(autor, texto) {
        if (!currentObra) return;

        const nuevoComentario = {
            autor: autor.trim(),
            fecha: new Date().toISOString().split('T')[0],
            texto: texto.trim()
        };

        currentObra.comentarios.push(nuevoComentario);
        renderComments();
        showToast('Comentario agregado', 'success');

        // Aquí podrías enviar a un servidor
        console.log('Nuevo comentario:', nuevoComentario);
    }

    // === PUJAS ===
    function handleBid(type) {
        if (!currentObra) return;

        const isExclusive = type === 'exclusive';
        const inputId = isExclusive ? 'bidExclusiva' : 'bidColeccionista';
        const input = document.getElementById(inputId);
        const bidAmount = parseFloat(input.value);

        // Calcular mínimo
        const minExclusiva = currentObra.costoImpresion + currentObra.costoEnvio;
        const minColeccionista = Math.round(minExclusiva * GALLERY_CONFIG.margenColeccionista);
        const minRequired = isExclusive ? minExclusiva : minColeccionista;

        // Validaciones
        if (isNaN(bidAmount) || bidAmount <= 0) {
            showToast('Por favor ingresa una cantidad válida', 'error');
            return;
        }

        if (bidAmount < minRequired) {
            showToast(`La puja mínima es ${GALLERY_CONFIG.moneda}${minRequired}`, 'error');
            return;
        }

        const currentBid = isExclusive ? currentObra.pujaExclusiva : currentObra.pujaColeccionista;
        if (bidAmount <= currentBid) {
            showToast(`Tu puja debe ser mayor a ${GALLERY_CONFIG.moneda}${currentBid}`, 'error');
            return;
        }

        // Registrar puja
        if (isExclusive) {
            currentObra.pujaExclusiva = bidAmount;
            document.getElementById('pujaExclusiva').textContent = `${GALLERY_CONFIG.moneda}${bidAmount}`;
        } else {
            currentObra.pujaColeccionista = bidAmount;
            document.getElementById('pujaColeccionista').textContent = `${GALLERY_CONFIG.moneda}${bidAmount}`;
        }

        input.value = '';
        renderObras();
        updateGalleryInfo();
        showToast(`Puja de ${GALLERY_CONFIG.moneda}${bidAmount} registrada`, 'success');

        // Aquí podrías enviar a un servidor
        console.log('Nueva puja:', {
            obraId: currentObra.id,
            tipo: type,
            cantidad: bidAmount,
            fecha: new Date().toISOString()
        });
    }

    // === TOAST NOTIFICATIONS ===
    function showToast(message, type = 'info') {
        toast.textContent = message;
        toast.className = 'toast show ' + type;

        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // === UTILIDADES ===
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function formatDate(dateStr) {
        const date = new Date(dateStr);
        return date.toLocaleDateString('es-ES', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    }

    // === EVENT LISTENERS ===
    function setupEventListeners() {
        // Navegación
        prevBtn.addEventListener('click', prevSlide);
        nextBtn.addEventListener('click', nextSlide);

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (modalOverlay.classList.contains('active')) {
                if (e.key === 'Escape') closeModal();
            } else {
                if (e.key === 'ArrowLeft') prevSlide();
                if (e.key === 'ArrowRight') nextSlide();
            }
        });

        // Modal
        modalClose.addEventListener('click', closeModal);
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeModal();
        });

        // Comentarios
        commentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('commenterName').value;
            const text = document.getElementById('commentText').value;

            if (name.trim() && text.trim()) {
                addComment(name, text);
                document.getElementById('commenterName').value = '';
                document.getElementById('commentText').value = '';
            }
        });

        // Pujas
        document.querySelectorAll('.bid-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                handleBid(btn.dataset.type);
            });
        });

        // Drag to scroll
        slideshowTrack.addEventListener('mousedown', (e) => {
            isDragging = true;
            startX = e.pageX - slideshowTrack.offsetLeft;
            scrollLeft = slideshowTrack.scrollLeft;
            slideshowTrack.style.cursor = 'grabbing';
        });

        slideshowTrack.addEventListener('mouseleave', () => {
            isDragging = false;
            slideshowTrack.style.cursor = 'grab';
        });

        slideshowTrack.addEventListener('mouseup', () => {
            isDragging = false;
            slideshowTrack.style.cursor = 'grab';
        });

        slideshowTrack.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            e.preventDefault();
            const x = e.pageX - slideshowTrack.offsetLeft;
            const walk = (x - startX) * 2;
            slideshowTrack.scrollLeft = scrollLeft - walk;
        });

        // Touch events para móviles
        let touchStartX = 0;
        slideshowTrack.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
        });

        slideshowTrack.addEventListener('touchend', (e) => {
            const touchEndX = e.changedTouches[0].clientX;
            const diff = touchStartX - touchEndX;

            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    nextSlide();
                } else {
                    prevSlide();
                }
            }
        });

        // Resize
        window.addEventListener('resize', () => {
            updateSlidesPerView();
            renderIndicators();
            updateSlidePosition();
        });
    }

    // === INICIAR ===
    document.addEventListener('DOMContentLoaded', init);

})();

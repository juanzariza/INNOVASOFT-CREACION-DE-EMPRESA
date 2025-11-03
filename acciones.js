    // --- Lógica General de Carruseles ---
    function initializeCarousel(carouselSelector, cardSelector, options = {}) {
        const carouselWrapper = document.querySelector(carouselSelector);
        if (!carouselWrapper) return;

        const carouselTrack = carouselWrapper.querySelector('.carousel-track');
        const cards = carouselWrapper.querySelectorAll(cardSelector);
        const prevButton = carouselWrapper.querySelector('.carousel-button.prev');
        const nextButton = carouselWrapper.querySelector('.carousel-button.next');
        const carouselDotsContainer = carouselWrapper.querySelector('.carousel-dots');

        if (cards.length === 0) return;

        let autoplayInterval;
        const AUTOPLAY_DELAY = options.autoplayDelay || 5000;
        const enableAutoplay = options.autoplay !== false;

        let currentIndex = 0;
        let cardsPerView = options.defaultCardsPerView || 3;

        function updateCardsPerView() {
            if (window.innerWidth <= 768) {
                cardsPerView = 1;
            } else if (window.innerWidth <= 1024) {
                cardsPerView = 2;
            } else {
                cardsPerView = options.defaultCardsPerView || 3;
            }
            
            const maxIndex = Math.ceil(cards.length / cardsPerView) - 1;
            if (currentIndex > maxIndex) {
                currentIndex = maxIndex;
            }
            if (currentIndex < 0 && cards.length > 0) {
                currentIndex = 0;
            } else if (cards.length === 0) {
                currentIndex = 0;
            }
            
            if (enableAutoplay) resetAutoplay();
            updateCarousel();
            createDots();
        }

        function createDots() {
            if (!carouselDotsContainer) return;
            carouselDotsContainer.innerHTML = '';
            const numDots = Math.ceil(cards.length / cardsPerView);
            if (numDots <= 1) return;

            for (let i = 0; i < numDots; i++) {
                const dot = document.createElement('span');
                dot.classList.add('dot');
                if (i === currentIndex) dot.classList.add('active');
                dot.addEventListener('click', () => {
                    currentIndex = i;
                    if (enableAutoplay) resetAutoplay();
                    updateCarousel();
                });
                carouselDotsContainer.appendChild(dot);
            }
        }

        function updateCarousel() {
            const cardWidth = cards[0].offsetWidth + (parseFloat(getComputedStyle(cards[0]).marginLeft) * 2);
            const offset = -currentIndex * cardWidth * cardsPerView;
            carouselTrack.style.transform = `translateX(${offset}px)`;

            if (carouselDotsContainer) {
                Array.from(carouselDotsContainer.children).forEach((dot, index) => {
                    dot.classList.toggle('active', index === currentIndex);
                });
            }

            const maxIndex = Math.ceil(cards.length / cardsPerView) - 1;
            prevButton.disabled = currentIndex <= 0;
            nextButton.disabled = currentIndex >= maxIndex;
        }

        function autoAdvanceCarousel() {
            const maxIndex = Math.ceil(cards.length / cardsPerView) - 1;
            currentIndex = (currentIndex < maxIndex) ? currentIndex + 1 : 0;
            updateCarousel();
        }

        function resetAutoplay() {
            clearInterval(autoplayInterval);
            autoplayInterval = setInterval(autoAdvanceCarousel, AUTOPLAY_DELAY);
        }

        prevButton.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                if (enableAutoplay) resetAutoplay();
                updateCarousel();
            }
        });

        nextButton.addEventListener('click', () => {
            if (currentIndex < Math.ceil(cards.length / cardsPerView) - 1) {
                currentIndex++;
                if (enableAutoplay) resetAutoplay();
                updateCarousel();
            }
        });

        if (enableAutoplay) {
            carouselWrapper.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
            carouselWrapper.addEventListener('mouseleave', () => resetAutoplay());
        }

        window.addEventListener('resize', updateCardsPerView);
        updateCardsPerView();
        if (enableAutoplay) resetAutoplay();
    }

    // --- Inicialización de los Carruseles ---
    document.addEventListener('DOMContentLoaded', () => {
        // Carrusel de Innovación
        initializeCarousel('.innovation-highlight .carousel-wrapper', '.innovation-card', {
            autoplay: true,
            defaultCardsPerView: 2
        });

        // Carrusel del Equipo
        initializeCarousel('.team-carousel', '.team-member-card', {
            autoplay: true,
            defaultCardsPerView: 2
        });
    });


    // --- Lógica de Scroll Suave y Animaciones ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.feature-card, .value-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });

    // --- Lógica de Partículas ---
        const canvas = document.getElementById('particles-js');
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        let particlesArray;

        // Particle class
        class Particle {
            constructor(x, y, directionX, directionY, size, color) {
                this.x = x;
                this.y = y;
                this.directionX = directionX;
                this.directionY = directionY;
                this.size = size;
                this.color = color;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
                ctx.fillStyle = this.color;
                ctx.fill();
            }

            update() {
                if (this.x > canvas.width || this.x < 0) {
                    this.directionX = -this.directionX;
                }
                if (this.y > canvas.height || this.y < 0) {
                    this.directionY = -this.directionY;
                }
                this.x += this.directionX;
                this.y += this.directionY;
                this.draw();
            }
        }

        function init() {
            particlesArray = [];
            let numberOfParticles = (canvas.height * canvas.width) / 9000;
            for (let i = 0; i < numberOfParticles; i++) {
                let size = (Math.random() * 2) + 1;
                let x = (Math.random() * ((canvas.width - size * 2) - (size * 2)) + size * 2);
                let y = (Math.random() * ((canvas.height - size * 2) - (size * 2)) + size * 2);
                let directionX = (Math.random() * .4) - .2;
                let directionY = (Math.random() * .4) - .2;
                let color = 'rgba(102, 126, 234, 0.8)';
                particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
            }
        }

        function connect() {
            let opacityValue = 1;
            for (let a = 0; a < particlesArray.length; a++) {
                for (let b = a; b < particlesArray.length; b++) {
                    let distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x))
                        + ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));
                    if (distance < (canvas.width / 7) * (canvas.height / 7)) {
                        opacityValue = 1 - (distance / 20000);
                        ctx.strokeStyle = `rgba(126, 75, 162, ${opacityValue})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                        ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                        ctx.stroke();
                    }
                }
            }
        }

        function animate() {
            requestAnimationFrame(animate);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
            }
            connect();
        }

        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            init();
        });

        init();
        animate();
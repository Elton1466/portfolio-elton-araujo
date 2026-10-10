/**
 * ====================================================================
 * PORTFÓLIO PROFISSIONAL - ELTON LIMA ARAUJO
 * Motor de Interatividade, WebGL Three.js, GSAP & Motion One
 * Padrão: Senior Front-end / Motion Engineering (WCAG 2.1 AA)
 * ====================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Inicializar Gerenciador de Temas
    initThemeManager();

    // 2. Inicializar Menu Mobile Responsivo (IHC & WCAG 2.1 AA)
    initMobileMenu();

    // 3. Inicializar Three.js WebGL Hero Engine
    initThreeJSHero();

    // 4. Inicializar GSAP + ScrollTrigger (Coreografia de Entrada)
    initGSAPScrollAnimations();

    // 5. Inicializar Motion One (Micro-interações de UI)
    initMotionMicroInteractions();

    // 6. Inicializar Typewriter Effect
    initTypewriter();

    // 7. Inicializar Carrosséis de Projetos
    initCarousels();
});

/* ====================================================================
   1. GERENCIADOR DE TEMA (DARK / LIGHT MODE COM BROADCAST)
   ==================================================================== */
const themeListeners = [];

function registerThemeChangeListener(callback) {
    if (typeof callback === 'function') {
        themeListeners.push(callback);
    }
}

function initThemeManager() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector('i') : null;
    const body = document.body;

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        body.classList.add('light-mode');
        if (themeIcon) {
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        }
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const isLight = body.classList.toggle('light-mode');
            const currentTheme = isLight ? 'light' : 'dark';
            localStorage.setItem('theme', currentTheme);

            if (themeIcon) {
                if (isLight) {
                    themeIcon.classList.replace('fa-moon', 'fa-sun');
                } else {
                    themeIcon.classList.replace('fa-sun', 'fa-moon');
                }
            }

            // Notifica os módulos cadastrados (ex: Three.js WebGL Engine)
            themeListeners.forEach(cb => cb(currentTheme));
        });
    }
}

/* ====================================================================
   1.1 MENU MOBILE RESPONSIVO & ACESSIBILIDADE (WCAG 2.1 AA)
   ==================================================================== */
function initMobileMenu() {
    const menuToggleBtn = document.getElementById('menu-toggle');
    const primaryNav = document.getElementById('primary-nav');
    const menuIcon = menuToggleBtn ? menuToggleBtn.querySelector('i') : null;

    if (!menuToggleBtn || !primaryNav) return;

    function toggleMenu(show) {
        const isExpanded = show !== undefined ? show : primaryNav.classList.contains('active');
        const shouldBeActive = !isExpanded;

        primaryNav.classList.toggle('active', shouldBeActive);
        menuToggleBtn.setAttribute('aria-expanded', shouldBeActive ? 'true' : 'false');
        menuToggleBtn.setAttribute('aria-label', shouldBeActive ? 'Fechar menu de navegação' : 'Abrir menu de navegação');

        if (menuIcon) {
            if (shouldBeActive) {
                menuIcon.classList.replace('fa-bars', 'fa-xmark');
            } else {
                menuIcon.classList.replace('fa-xmark', 'fa-bars');
            }
        }
    }

    menuToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMenu();
    });

    // Fechar menu ao clicar em qualquer link interno de navegação
    const navLinks = primaryNav.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (primaryNav.classList.contains('active')) {
                toggleMenu(true);
            }
        });
    });

    // Fechar menu ao pressionar a tecla ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && primaryNav.classList.contains('active')) {
            toggleMenu(true);
            menuToggleBtn.focus();
        }
    });

    // Fechar menu ao clicar fora do cabeçalho
    document.addEventListener('click', (e) => {
        const header = document.querySelector('header');
        if (primaryNav.classList.contains('active') && header && !header.contains(e.target)) {
            toggleMenu(true);
        }
    });
}

/* ====================================================================
   2. THREE.JS 3D WEBGL HERO ENGINE (INTERATIVO & RESPONSIVO)
   ==================================================================== */
function initThreeJSHero() {
    const container = document.getElementById('hero-canvas-container');
    const heroSection = document.getElementById('home');
    if (!container || typeof THREE === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Dimensões do Container
    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    // 1. Cena, Câmera e Renderizador
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 1000);
    camera.position.z = 70;

    const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0); // Fundo transparente
    container.appendChild(renderer.domElement);

    // Grupo de Objetos 3D
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // Função para capturar cores CSS ativas
    function getCssColors() {
        const computed = getComputedStyle(document.documentElement);
        const primary = computed.getPropertyValue('--primary-blue').trim() || '#0284c7';
        const accent = computed.getPropertyValue('--accent-blue').trim() || '#38bdf8';
        const isLightMode = document.body.classList.contains('light-mode');
        return {
            primary: new THREE.Color(primary),
            accent: new THREE.Color(accent),
            isLightMode
        };
    }

    let colors = getCssColors();

    // 2. Textura Circular Suave para as Partículas
    function createCircleTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 64;
        canvas.height = 64;
        const ctx = canvas.getContext('2d');

        const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
        gradient.addColorStop(0.3, 'rgba(255, 255, 255, 0.85)');
        gradient.addColorStop(0.7, 'rgba(255, 255, 255, 0.2)');
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 64, 64);

        return new THREE.CanvasTexture(canvas);
    }

    const particleTexture = createCircleTexture();

    // 3. Malha de Partículas Conectadas (Constelação / Rede de Dados)
    const particleCount = window.innerWidth < 768 ? 60 : 110;
    const maxDistance = 16.5;
    const particlesData = [];
    const positions = new Float32Array(particleCount * 3);
    const particleGeometry = new THREE.BufferGeometry();

    const spreadX = 95;
    const spreadY = 65;
    const spreadZ = 45;

    for (let i = 0; i < particleCount; i++) {
        const x = (Math.random() - 0.5) * spreadX;
        const y = (Math.random() - 0.5) * spreadY;
        const z = (Math.random() - 0.5) * spreadZ;

        positions[i * 3] = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = z;

        const speed = prefersReducedMotion ? 0.005 : 0.024;
        particlesData.push({
            velocity: new THREE.Vector3(
                (Math.random() - 0.5) * speed,
                (Math.random() - 0.5) * speed,
                (Math.random() - 0.5) * speed
            ),
            numConnections: 0
        });
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage));

    // Material de Partículas
    const particleMaterial = new THREE.PointsMaterial({
        color: colors.primary,
        size: window.innerWidth < 768 ? 2.4 : 3.0,
        map: particleTexture,
        transparent: true,
        opacity: colors.isLightMode ? 0.75 : 0.9,
        blending: colors.isLightMode ? THREE.NormalBlending : THREE.AdditiveBlending,
        depthWrite: false
    });

    const pointCloud = new THREE.Points(particleGeometry, particleMaterial);
    worldGroup.add(pointCloud);

    // Linhas Conectoras entre Partículas
    const maxLineSegments = particleCount * particleCount;
    const linePositions = new Float32Array(maxLineSegments * 6);
    const lineColors = new Float32Array(maxLineSegments * 6);

    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3).setUsage(THREE.DynamicDrawUsage));
    lineGeometry.setAttribute('color', new THREE.BufferAttribute(lineColors, 3).setUsage(THREE.DynamicDrawUsage));

    const lineMaterial = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: colors.isLightMode ? 0.45 : 0.65,
        blending: colors.isLightMode ? THREE.NormalBlending : THREE.AdditiveBlending,
        depthWrite: false
    });

    const linesMesh = new THREE.LineSegments(lineGeometry, lineMaterial);
    worldGroup.add(linesMesh);

    // 4. Geometrias Wireframe Abstratas Flutuantes
    const geoGroup = new THREE.Group();
    worldGroup.add(geoGroup);

    // Icosaedro Principal
    const icoGeo = new THREE.IcosahedronGeometry(19, 1);
    const icoMat = new THREE.MeshBasicMaterial({
        color: colors.accent,
        wireframe: true,
        transparent: true,
        opacity: colors.isLightMode ? 0.12 : 0.18
    });
    const icosahedron = new THREE.Mesh(icoGeo, icoMat);
    icosahedron.position.set(24, -3, -12);
    geoGroup.add(icosahedron);

    // Octaedro Superior
    const octGeo = new THREE.OctahedronGeometry(11, 0);
    const octMat = new THREE.MeshBasicMaterial({
        color: colors.primary,
        wireframe: true,
        transparent: true,
        opacity: colors.isLightMode ? 0.1 : 0.16
    });
    const octahedron = new THREE.Mesh(octGeo, octMat);
    octahedron.position.set(-28, 15, -16);
    geoGroup.add(octahedron);

    // Torus Inferior
    const torusGeo = new THREE.TorusGeometry(9, 1.6, 8, 24);
    const torusMat = new THREE.MeshBasicMaterial({
        color: colors.accent,
        wireframe: true,
        transparent: true,
        opacity: colors.isLightMode ? 0.08 : 0.13
    });
    const torus = new THREE.Mesh(torusGeo, torusMat);
    torus.position.set(-16, -20, -22);
    geoGroup.add(torus);

    // 5. Atualização Dinâmica de Cores do Three.js ao Mudar Tema
    function updateThemeMaterials() {
        colors = getCssColors();

        particleMaterial.color.copy(colors.primary);
        particleMaterial.opacity = colors.isLightMode ? 0.75 : 0.9;
        particleMaterial.blending = colors.isLightMode ? THREE.NormalBlending : THREE.AdditiveBlending;
        particleMaterial.needsUpdate = true;

        lineMaterial.opacity = colors.isLightMode ? 0.45 : 0.65;
        lineMaterial.blending = colors.isLightMode ? THREE.NormalBlending : THREE.AdditiveBlending;
        lineMaterial.needsUpdate = true;

        icoMat.color.copy(colors.accent);
        icoMat.opacity = colors.isLightMode ? 0.12 : 0.18;

        octMat.color.copy(colors.primary);
        octMat.opacity = colors.isLightMode ? 0.1 : 0.16;

        torusMat.color.copy(colors.accent);
        torusMat.opacity = colors.isLightMode ? 0.08 : 0.13;
    }

    registerThemeChangeListener(() => {
        updateThemeMaterials();
    });

    // 6. Efeito Parallax com Mouse & Touch (Interpolação Lerp)
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;

    function onMouseMove(event) {
        mouseX = (event.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    }

    function onTouchMove(event) {
        if (event.touches.length > 0) {
            mouseX = (event.touches[0].clientX / window.innerWidth) * 2 - 1;
            mouseY = -(event.touches[0].clientY / window.innerHeight) * 2 + 1;
        }
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    // 7. Redimensionamento Responsivo
    function onWindowResize() {
        width = container.clientWidth || window.innerWidth;
        height = container.clientHeight || window.innerHeight;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    }

    window.addEventListener('resize', onWindowResize);

    // 8. Otimização com IntersectionObserver (Pausa quando fora da tela)
    let isVisible = true;
    let animationFrameId = null;

    if ('IntersectionObserver' in window && heroSection) {
        const heroObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                isVisible = entry.isIntersecting;
                if (isVisible && !animationFrameId) {
                    animate();
                }
            });
        }, { threshold: 0.05 });
        heroObserver.observe(heroSection);
    }

    // 9. Loop de Renderização a 60FPS
    const clock = new THREE.Clock();

    function animate() {
        if (!isVisible) {
            animationFrameId = null;
            return;
        }

        animationFrameId = requestAnimationFrame(animate);

        const delta = clock.getDelta();
        const elapsedTime = clock.getElapsedTime();

        // Parallax Amortecido
        targetRotationY = mouseX * 0.35;
        targetRotationX = -mouseY * 0.35;

        worldGroup.rotation.y += (targetRotationY - worldGroup.rotation.y) * 0.04;
        worldGroup.rotation.x += (targetRotationX - worldGroup.rotation.x) * 0.04;

        // Rotação e Flutuação das Geometrias
        const rotFactor = prefersReducedMotion ? 0.05 : 0.22;
        icosahedron.rotation.x += 0.4 * rotFactor * delta;
        icosahedron.rotation.y += 0.6 * rotFactor * delta;
        icosahedron.position.y = -3 + Math.sin(elapsedTime * 0.8) * 1.5;

        octahedron.rotation.y += 0.5 * rotFactor * delta;
        octahedron.rotation.z += 0.3 * rotFactor * delta;
        octahedron.position.y = 15 + Math.cos(elapsedTime * 0.7) * 1.2;

        torus.rotation.x += 0.3 * rotFactor * delta;
        torus.rotation.z += 0.4 * rotFactor * delta;

        // Movimento Contínuo e Conexão de Partículas
        let lineVertexIndex = 0;
        let lineConnectionsCount = 0;
        const posArray = particleGeometry.attributes.position.array;

        for (let i = 0; i < particleCount; i++) {
            particlesData[i].numConnections = 0;
            const i3 = i * 3;

            if (!prefersReducedMotion) {
                posArray[i3] += particlesData[i].velocity.x;
                posArray[i3 + 1] += particlesData[i].velocity.y;
                posArray[i3 + 2] += particlesData[i].velocity.z;

                // Limites com reflexão suave
                if (posArray[i3] < -spreadX / 2 || posArray[i3] > spreadX / 2) {
                    particlesData[i].velocity.x = -particlesData[i].velocity.x;
                }
                if (posArray[i3 + 1] < -spreadY / 2 || posArray[i3 + 1] > spreadY / 2) {
                    particlesData[i].velocity.y = -particlesData[i].velocity.y;
                }
                if (posArray[i3 + 2] < -spreadZ / 2 || posArray[i3 + 2] > spreadZ / 2) {
                    particlesData[i].velocity.z = -particlesData[i].velocity.z;
                }
            }

            // Conexões de Linhas entre nós próximos
            for (let j = i + 1; j < particleCount; j++) {
                const j3 = j * 3;
                const dx = posArray[i3] - posArray[j3];
                const dy = posArray[i3 + 1] - posArray[j3 + 1];
                const dz = posArray[i3 + 2] - posArray[j3 + 2];
                const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

                if (dist < maxDistance) {
                    particlesData[i].numConnections++;
                    particlesData[j].numConnections++;

                    const alpha = 1.0 - dist / maxDistance;

                    linePositions[lineVertexIndex++] = posArray[i3];
                    linePositions[lineVertexIndex++] = posArray[i3 + 1];
                    linePositions[lineVertexIndex++] = posArray[i3 + 2];

                    linePositions[lineVertexIndex++] = posArray[j3];
                    linePositions[lineVertexIndex++] = posArray[j3 + 1];
                    linePositions[lineVertexIndex++] = posArray[j3 + 2];

                    const r = colors.primary.r;
                    const g = colors.primary.g;
                    const b = colors.primary.b;

                    lineColors[lineConnectionsCount++] = r * alpha;
                    lineColors[lineConnectionsCount++] = g * alpha;
                    lineColors[lineConnectionsCount++] = b * alpha;

                    lineColors[lineConnectionsCount++] = r * alpha;
                    lineColors[lineConnectionsCount++] = g * alpha;
                    lineColors[lineConnectionsCount++] = b * alpha;
                }
            }
        }

        lineGeometry.setDrawRange(0, lineVertexIndex / 3);
        lineGeometry.attributes.position.needsUpdate = true;
        lineGeometry.attributes.color.needsUpdate = true;
        particleGeometry.attributes.position.needsUpdate = true;

        renderer.render(scene, camera);
    }

    animate();
}

/* ====================================================================
   3. GSAP + SCROLLTRIGGER (COREOGRAFIA DE ENTRADA & STAGGER)
   ==================================================================== */
function initGSAPScrollAnimations() {
    if (typeof gsap === 'undefined') return;

    if (typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // A. Animação de Entrada da Seção Hero
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 1 } });
    heroTl.from('.hero-content h1', { opacity: 0, y: 40, delay: 0.2 })
          .from('#typewriter-text', { opacity: 0, y: 20 }, '-=0.6')
          .from('.hero-content p', { opacity: 0, y: 25 }, '-=0.6')
          .from('.hero-content .btn-group', { opacity: 0, y: 20 }, '-=0.6')
          .from('.hero-profile', { opacity: 0, scale: 0.85, duration: 1.1, ease: 'back.out(1.4)' }, '-=0.8');

    // B. Animação dos Títulos de Seção
    gsap.utils.toArray('.section-title').forEach(title => {
        gsap.from(title, {
            scrollTrigger: {
                trigger: title,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: 'power3.out'
        });
    });

    // C. Efeito Stagger na Grade de Educação & Habilidades (Cards)
    const skillCards = gsap.utils.toArray('.skills-grid-clean .skill-card-clean');
    if (skillCards.length) {
        gsap.from(skillCards, {
            scrollTrigger: {
                trigger: '.skills-grid-clean',
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 50,
            duration: 0.85,
            stagger: 0.15,
            ease: 'power3.out',
            onComplete: () => {
                // Anima as barras de progresso após o card surgir
                document.querySelectorAll('.skill-bar-fill').forEach(bar => {
                    const targetWidth = bar.getAttribute('data-progress') || bar.style.width;
                    gsap.fromTo(bar, { width: '0%' }, { width: targetWidth, duration: 1.2, ease: 'power2.out' });
                });
            }
        });
    }

    // D. Efeito Stagger na Seção de Experiência / Trajetória (Timeline)
    const timelineItems = gsap.utils.toArray('.timeline .timeline-item');
    if (timelineItems.length) {
        timelineItems.forEach((item, index) => {
            gsap.from(item, {
                scrollTrigger: {
                    trigger: item,
                    start: 'top 82%',
                    toggleActions: 'play none none none'
                },
                opacity: 0,
                x: index % 2 === 0 ? -35 : 35,
                duration: 0.85,
                ease: 'power2.out'
            });
        });
    }

    // E. Efeito Stagger nos Cards de Projetos & Pesquisas
    const projectRows = gsap.utils.toArray('.projects-wrapper .project-row');
    if (projectRows.length) {
        projectRows.forEach(row => {
            gsap.from(row, {
                scrollTrigger: {
                    trigger: row,
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                },
                opacity: 0,
                y: 60,
                duration: 0.9,
                ease: 'power3.out'
            });
        });
    }
}

/* ====================================================================
   4. MOTION ONE / MOTION.DEV (MICRO-INTERAÇÕES DE ALTA FIDELIDADE)
   ==================================================================== */
function initMotionMicroInteractions() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Helper para invocar o Motion One de forma segura
    const motionAnimate = (typeof window.Motion !== 'undefined' && window.Motion.animate)
        ? window.Motion.animate
        : null;

    // A. Micro-interações em Botões (.btn-primary e .btn-outline)
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            if (motionAnimate) {
                motionAnimate(btn, { scale: 1.04 }, { easing: [0.16, 1, 0.3, 1], duration: 0.25 });
            } else if (typeof gsap !== 'undefined') {
                gsap.to(btn, { scale: 1.04, duration: 0.25, ease: 'power2.out' });
            }
        });

        btn.addEventListener('mouseleave', () => {
            if (motionAnimate) {
                motionAnimate(btn, { scale: 1 }, { easing: [0.16, 1, 0.3, 1], duration: 0.25 });
            } else if (typeof gsap !== 'undefined') {
                gsap.to(btn, { scale: 1, duration: 0.25, ease: 'power2.out' });
            }
        });

        btn.addEventListener('mousedown', () => {
            if (motionAnimate) {
                motionAnimate(btn, { scale: 0.96 }, { duration: 0.1 });
            } else if (typeof gsap !== 'undefined') {
                gsap.to(btn, { scale: 0.96, duration: 0.1 });
            }
        });

        btn.addEventListener('mouseup', () => {
            if (motionAnimate) {
                motionAnimate(btn, { scale: 1.04 }, { duration: 0.15 });
            } else if (typeof gsap !== 'undefined') {
                gsap.to(btn, { scale: 1.04, duration: 0.15 });
            }
        });
    });

    // B. Micro-interação no Botão de Troca de Tema (Rotação & Morph Suave)
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const icon = themeBtn.querySelector('i');
            if (motionAnimate) {
                motionAnimate(themeBtn, { rotate: [0, 360], scale: [0.85, 1.15, 1] }, { duration: 0.5, easing: [0.34, 1.56, 0.64, 1] });
                if (icon) {
                    motionAnimate(icon, { scale: [0.6, 1] }, { duration: 0.35 });
                }
            } else if (typeof gsap !== 'undefined') {
                gsap.fromTo(themeBtn, { rotate: 0, scale: 0.85 }, { rotate: 360, scale: 1, duration: 0.5, ease: 'back.out(2)' });
            }
        });
    }

    // C. Micro-interação nos Links de Redes Sociais
    const socialLinks = document.querySelectorAll('.social-links a');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            if (motionAnimate) {
                motionAnimate(link, { scale: 1.12, y: -4 }, { duration: 0.25, easing: [0.16, 1, 0.3, 1] });
            } else if (typeof gsap !== 'undefined') {
                gsap.to(link, { scale: 1.12, y: -4, duration: 0.25 });
            }
        });

        link.addEventListener('mouseleave', () => {
            if (motionAnimate) {
                motionAnimate(link, { scale: 1, y: 0 }, { duration: 0.25, easing: [0.16, 1, 0.3, 1] });
            } else if (typeof gsap !== 'undefined') {
                gsap.to(link, { scale: 1, y: 0, duration: 0.25 });
            }
        });
    });
}

/* ====================================================================
   5. EFEITO TYPEWRITER
   ==================================================================== */
function initTypewriter() {
    const typewriterEl = document.getElementById('typewriter-text');
    if (!typewriterEl) return;

    const texts = [
        "Desenvolvedor em Formação",
        "Foco em TI & Inovação",
        "Arquitetura, Redes & Código"
    ];
    let count = 0;
    let index = 0;
    let currentText = '';
    let letter = '';
    let isDeleting = false;

    function type() {
        if (count === texts.length) {
            count = 0;
        }
        currentText = texts[count];

        if (isDeleting) {
            letter = currentText.slice(0, --index);
        } else {
            letter = currentText.slice(0, ++index);
        }

        typewriterEl.textContent = letter + '|';

        let typeSpeed = isDeleting ? 35 : 75;

        if (!isDeleting && letter.length === currentText.length) {
            typeSpeed = 2200;
            isDeleting = true;
        } else if (isDeleting && letter.length === 0) {
            isDeleting = false;
            count++;
            typeSpeed = 400;
        }

        setTimeout(type, typeSpeed);
    }

    type();
}

/* ====================================================================
   6. CARROSSÉIS DE PROJETOS
   ==================================================================== */
/* ====================================================================
   6. CARROSSÉIS DE PROJETOS & ACESSIBILIDADE (WCAG 2.1 AA)
   ==================================================================== */
function initCarousels() {
    const carousels = document.querySelectorAll('[data-carousel]');

    carousels.forEach((carousel, carouselIdx) => {
        const track = carousel.querySelector('[data-carousel-track]');
        if (!track) return;

        const slides = Array.from(track.children);
        const nextButton = carousel.querySelector('[data-carousel-btn="next"]');
        const prevButton = carousel.querySelector('[data-carousel-btn="prev"]');
        const dotsNav = carousel.querySelector('[data-carousel-dots]');
        let currentIndex = 0;

        if (!slides.length) return;

        // Configuração de Acessibilidade WAI-ARIA no Carrossel
        carousel.setAttribute('role', 'region');
        carousel.setAttribute('aria-roledescription', 'carousel');
        carousel.setAttribute('tabindex', '0');
        carousel.setAttribute('aria-label', `Carrossel de imagens do projeto ${carouselIdx + 1}`);

        slides.forEach((slide, i) => {
            slide.setAttribute('role', 'group');
            slide.setAttribute('aria-roledescription', 'slide');
            slide.setAttribute('aria-label', `Slide ${i + 1} de ${slides.length}`);
        });

        if (dotsNav) {
            dotsNav.innerHTML = '';
            slides.forEach((_, i) => {
                const dot = document.createElement('button');
                dot.classList.add('dot');
                dot.setAttribute('aria-label', `Ir para o slide ${i + 1} de ${slides.length}`);
                if (i === 0) {
                    dot.classList.add('active');
                    dot.setAttribute('aria-current', 'true');
                } else {
                    dot.setAttribute('aria-current', 'false');
                }
                dot.addEventListener('click', () => goToSlide(i));
                dotsNav.appendChild(dot);
            });
        }

        const dots = dotsNav ? Array.from(dotsNav.children) : [];

        function updateCarousel() {
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
            dots.forEach((dot, index) => {
                const isActive = index === currentIndex;
                dot.classList.toggle('active', isActive);
                dot.setAttribute('aria-current', isActive ? 'true' : 'false');
            });
        }

        function goToSlide(index) {
            currentIndex = index;
            updateCarousel();
        }

        if (nextButton) {
            nextButton.addEventListener('click', () => {
                currentIndex = (currentIndex + 1) % slides.length;
                updateCarousel();
            });
        }

        if (prevButton) {
            prevButton.addEventListener('click', () => {
                currentIndex = (currentIndex - 1 + slides.length) % slides.length;
                updateCarousel();
            });
        }

        // Navegação por Teclado (Setas Esquerda / Direita) ao focar no carrossel
        carousel.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') {
                e.preventDefault();
                currentIndex = (currentIndex + 1) % slides.length;
                updateCarousel();
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                currentIndex = (currentIndex - 1 + slides.length) % slides.length;
                updateCarousel();
            }
        });

        // Suporte a Gestos de Toque (Touch Swipe para Mobile)
        let startX = 0;
        let endX = 0;

        carousel.addEventListener('touchstart', (e) => {
            if (e.touches.length > 0) {
                startX = e.touches[0].clientX;
            }
        }, { passive: true });

        carousel.addEventListener('touchend', (e) => {
            if (e.changedTouches.length > 0) {
                endX = e.changedTouches[0].clientX;
                const diffX = startX - endX;
                if (Math.abs(diffX) > 40) {
                    if (diffX > 0) {
                        // Swipe para a esquerda (próximo slide)
                        currentIndex = (currentIndex + 1) % slides.length;
                    } else {
                        // Swipe para a direita (slide anterior)
                        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
                    }
                    updateCarousel();
                }
            }
        }, { passive: true });
    });
}

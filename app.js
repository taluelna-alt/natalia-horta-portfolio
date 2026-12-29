const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('is-visible');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const hero = document.querySelector('.hero');
const movingImages = document.querySelectorAll('[data-speed]');
hero.addEventListener('mousemove', (event) => {
  const x = (event.clientX / window.innerWidth - 0.5) * 2;
  const y = (event.clientY / window.innerHeight - 0.5) * 2;
  movingImages.forEach((image) => {
    const speed = Number(image.dataset.speed);
    image.style.marginLeft = `${x * speed * 120}px`;
    image.style.marginTop = `${y * speed * 120}px`;
  });
});
hero.addEventListener('mouseleave', () => {
  movingImages.forEach((image) => {
    image.style.marginLeft = '0px';
    image.style.marginTop = '0px';
  });
});

// Parallax editorial: el texto queda estable y solo se mueven las imágenes,
// dentro de su propio escenario, para evitar que se pisen las jerarquías.
const parallaxItems = [
  ...document.querySelectorAll('.cat-photo, .web-screen, .social-card, .ai-stage img, .merch-stage img')
].map((element, index) => {
  element.classList.add('parallax-item');
  const distance = 110 + (index % 3) * 18;
  const baseTransform = window.getComputedStyle(element).transform;
  return { element, distance, baseTransform };
});
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let parallaxFrame = null;
const updateParallax = () => {
  parallaxFrame = null;
  if (reducedMotion.matches) return;
  parallaxItems.forEach(({ element, distance, baseTransform }) => {
    const stage = element.closest('.catjones-stage, .web-stage, .social-stage, .ai-stage, .merch-stage') || element;
    const rect = stage.getBoundingClientRect();
    if (rect.bottom < -120 || rect.top > window.innerHeight + 120) return;
    const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
    const offset = -(progress * distance);
    const preservedTransform = baseTransform === 'none' ? '' : baseTransform;
    element.style.transform = `translateY(${offset.toFixed(2)}px) ${preservedTransform}`.trim();
  });
};
const requestParallax = () => {
  if (!parallaxFrame) parallaxFrame = window.requestAnimationFrame(updateParallax);
};
window.addEventListener('scroll', requestParallax, { passive: true });
window.addEventListener('resize', requestParallax);
reducedMotion.addEventListener?.('change', requestParallax);
requestParallax();

const scrollProgress = document.createElement('div');
scrollProgress.className = 'scroll-progress';
scrollProgress.setAttribute('aria-hidden', 'true');
document.body.append(scrollProgress);
const updateScrollProgress = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.style.scale = `${scrollable ? window.scrollY / scrollable : 0} 1`;
};
window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('resize', updateScrollProgress);
updateScrollProgress();

const projectData = {
  catjones: {
    kicker: '01 / Marca propia · Branding · Producto · Dirección de arte',
    title: 'Catjones',
    intro: 'Durante más de 10 años desarrollé Catjones de punta a punta: producto, identidad, dirección de arte y comunicación.',
    detail: 'Marca propia desarrollada y gestionada durante más de 10 años.',
    brief: [
      { label: 'Contexto', text: 'Marca propia de productos para gatos, desarrollada desde el producto hasta la comunicación.' },
      { label: 'Mi aporte', text: 'Responsable de la construcción visual y la dirección creativa durante más de 10 años.' },
      { label: 'Sistema visual', text: 'Identidad, tono, dirección de arte y criterios gráficos aplicados de forma consistente en cada punto de contacto.' },
      { label: 'Aplicaciones', text: 'Producto, packaging, fotografía, publicidad, contenido para redes, tienda online y piezas comerciales.' },
      { label: 'Resultado', text: 'Un sistema de marca reconocible y flexible, capaz de acompañar nuevas líneas y puntos de contacto.' }
    ],
    images: ['assets/workana/catjones/IMG_0746.jpg','assets/workana/catjones/IMG_0747.jpg','assets/workana/catjones/photo-output-24.png','assets/workana/catjones/photo-output-14.png','assets/workana/catjones/download-4.jpeg','assets/workana/catjones/download.jpeg','assets/workana/catjones/download-1.jpeg','assets/workana/catjones/download-3.jpeg','assets/workana/catjones/chau-comedero.png','assets/workana/catjones/6DD5030B.png']
  },
  merch: {
    kicker: '02 / Catjones · Producto · Ilustración',
    title: 'Merchandising Catjones',
    intro: 'Colección de objetos ilustrados para extender el universo de Catjones a productos físicos.',
    detail: 'Ilustración original, diseño de producto y dirección de arte para una línea de merchandising de Catjones.',
    brief: [
      { label: 'Contexto', text: 'Extensión del universo Catjones hacia una línea de objetos ilustrados.' },
      { label: 'Mi aporte', text: 'Dirección de arte, ilustración y diseño de producto.' },
      { label: 'Sistema visual', text: 'Creación de personajes, recursos gráficos, paleta cromática y tono visual para sostener una colección reconocible.' },
      { label: 'Aplicaciones', text: 'Artes desarrollados para vasos, tazas, textiles, tote bags y piezas de presentación de producto.' },
      { label: 'Resultado', text: 'Una colección coherente que traduce el lenguaje de la marca a objetos físicos sin perder su personalidad.' }
    ],
    images: ['assets/workana/merch/merch-catalogo.png','assets/workana/merch/merch-cat-club-glass.png','assets/workana/merch/merch-breakfast.png','assets/workana/merch/merch-mugs-cat.png','assets/workana/merch/merch-cute-angry-glass.png','assets/workana/merch/merch-dog-person-glass.png','assets/workana/merch/merch-tote.png']
  },
  web: {
    kicker: '03 / Diseño UI/UX · Diseño web · E-commerce · Dirección visual',
    title: 'Diseño UI/UX',
    intro: 'Diseño interfaces y experiencias digitales para marcas y e-commerce, combinando UI/UX y dirección visual.',
    detail: 'UI/UX, arquitectura visual y dirección de arte para sitios de marca y tiendas online.',
    brief: [
      { label: 'Contexto', text: 'Sitios de marca y tiendas online que necesitan ordenar contenido, catálogo y recorridos de navegación.' },
      { label: 'Mi aporte', text: 'Diseño UI/UX, arquitectura visual y dirección de arte.' },
      { label: 'Sistema visual', text: 'Definición de jerarquías, componentes, tipografía, color, imágenes y criterios de composición para cada interfaz.' },
      { label: 'Aplicaciones', text: 'Home, secciones de contenido, páginas de producto, categorías, recursos de e-commerce y adaptación responsive.' },
      { label: 'Resultado', text: 'Interfaces claras y consistentes, donde la identidad de marca se integra con una experiencia de uso ordenada.' }
    ],
    images: ['assets/workana/web/gloria-suzuki-home-mockup.png','assets/workana/web/download-5.jpeg','assets/workana/web/download-6.jpeg','assets/workana/web/download-7.jpeg','assets/workana/web/download-8.jpeg','assets/workana/web/download-9.jpeg','assets/workana/web/electrohermanos-home-mockup-cropped.png']
  },
  social: {
    kicker: '04 / Social media · Diseño de contenido · Dirección de arte',
    title: 'Contenido para redes',
    intro: 'Diseño sistemas de contenido para redes: grillas, carruseles, reels y piezas informativas adaptadas a cada marca.',
    detail: 'Diseño de contenido, dirección de arte y sistemas visuales para redes sociales.',
    brief: [
      { label: 'Contexto', text: 'Perfiles de construcción, bienestar, servicios técnicos y real estate con necesidades de comunicación sostenida.' },
      { label: 'Mi aporte', text: 'Diseño de contenido y dirección visual para construir una presencia reconocible en redes.' },
      { label: 'Sistema visual', text: 'Organización de grillas, jerarquías, tipografías, color, imágenes y recursos gráficos según cada identidad.' },
      { label: 'Aplicaciones', text: 'Carruseles, historias, portadas de reels, piezas informativas, promocionales y tratamiento de imagen.' },
      { label: 'Resultado', text: 'Sistemas de contenido reconocibles y flexibles, preparados para distintos formatos y ritmos de publicación.' }
    ],
    images: ['assets/social/prokobra.jpg','assets/social/blanc-essence-social.jpg','assets/social/aplitex.jpg','assets/social/nova-domus.jpg']
  },
  ai: {
    kicker: '05 / Dirección de arte · IA generativa · Concepto visual',
    title: 'Imagen y concepto visual',
    intro: 'Creo conceptos visuales y escenas con dirección de arte e IA generativa para comunicación y presentación de productos.',
    detail: 'Dirección de arte, concepto visual y producción de imágenes con IA generativa.',
    brief: [
      { label: 'Contexto', text: 'Imágenes conceptuales para comunicación, contenido digital y presentación de productos.' },
      { label: 'Mi aporte', text: 'Dirección de arte, concepto visual y producción con herramientas de IA generativa.' },
      { label: 'Sistema visual', text: 'Definición de atmósfera, encuadre, iluminación, color, styling, personajes, objetos y narrativa.' },
      { label: 'Aplicaciones', text: 'Escenas de producto, campañas, contenido editorial, universos de marca y piezas para distintos formatos.' },
      { label: 'Resultado', text: 'Imágenes originales y versátiles, construidas alrededor de una idea visual definida y consistente.' }
    ],
    images: ['assets/workana/ai/0ABD4E05.jpg','assets/workana/ai/CCC975F2.PNG','assets/workana/ai/22ST-Construccion.jpg','assets/workana/ai/ChatGPTImage13jul.png','assets/workana/ai/5DBC32F4.PNG','assets/workana/social/sonrisa-sabanas.png','assets/workana/social/social-02.png','assets/workana/social/ropa-cama-sol.png','assets/workana/social/rutina-spa.png','assets/workana/social/A1BA5BC9.PNG','assets/workana/social/spa-calido.png','assets/workana/social/social-07.png','assets/workana/social/social-08.png','assets/workana/social/social-09.png','assets/workana/social/social-10.png','assets/workana/social/643ACAB9.PNG','assets/workana/social/848C6160.PNG','assets/workana/social/photo-output-51.png']
  }
};

const projectCardContent = {
  catjones: {
    kicker: 'Marca propia · Branding · Dirección de arte',
    title: 'Catjones',
    description: 'Durante más de 10 años construí Catjones de punta a punta: productos, identidad visual, dirección de arte, fotografía, packaging, publicidad, redes y e-commerce.'
  },
  merch: {
    kicker: 'Catjones · Producto · Ilustración',
    title: 'Merchandising Catjones',
    description: 'Expansión de la identidad de Catjones hacia objetos ilustrados y piezas de merchandising: vasos, tazas, textiles y tote bags.'
  },
  web: {
    kicker: 'Diseño UI/UX · Web · E-commerce',
    title: 'Diseño UI/UX',
    description: 'Diseño interfaces y experiencias digitales con estructura, jerarquía visual y dirección de arte para sitios de marca y tiendas online.'
  },
  social: {
    kicker: 'Social media · Diseño de contenido · Dirección de arte',
    title: 'Contenido para redes',
    description: 'Diseño y desarrollo contenido visual para redes sociales: grillas, carruseles, reels y piezas informativas adaptadas a cada identidad de marca.'
  },
  ai: {
    kicker: 'Dirección de arte · IA generativa',
    title: 'Imagen y concepto visual',
    description: 'Creo escenas y universos visuales con inteligencia artificial, combinando concepto, composición, narrativa y dirección de arte.'
  }
};

document.querySelectorAll('.open-project').forEach((link) => {
  const content = projectCardContent[link.dataset.project];
  const card = link.closest('.case');
  if (!content || !card) return;
  const heading = card.querySelector('.case-heading');
  heading.querySelector('.mono').textContent = content.kicker;
  heading.querySelector('h2').textContent = content.title;
  heading.querySelector('.case-desc').textContent = content.description;
});
document.querySelectorAll('.case .case-index').forEach((index, position) => {
  index.textContent = String(position + 1).padStart(2, '0');
});

const modal = document.querySelector('.project-modal');
const modalKicker = document.querySelector('#modal-kicker');
const modalTitle = document.querySelector('#modal-title');
const modalIntro = document.querySelector('#modal-intro');
const modalBrief = document.querySelector('#modal-brief');
const modalGallery = document.querySelector('#modal-gallery');
let activeImages = [];
let activeImageIndex = 0;
let galleryTimer = null;
let activeProjectIsWeb = false;

const lightbox = document.createElement('div');
lightbox.className = 'image-lightbox';
lightbox.setAttribute('aria-hidden', 'true');
lightbox.innerHTML = '<button class="lightbox-close" aria-label="Cerrar imagen">×</button><img alt="Vista ampliada del proyecto">';
document.body.append(lightbox);
const lightboxImage = lightbox.querySelector('img');

const renderGalleryImage = () => {
  const image = modalGallery.querySelector('.gallery-main img');
  if (!image || !activeImages.length) return;
  image.classList.remove('is-changing');
  void image.offsetWidth;
  image.src = activeImages[activeImageIndex];
  image.alt = `${modalTitle.textContent} — pieza ${activeImageIndex + 1}`;
  image.classList.add('is-changing');
  if (activeProjectIsWeb) modalGallery.querySelector('.gallery-main').scrollTop = 0;
  modalGallery.querySelector('.gallery-count').textContent = `${String(activeImageIndex + 1).padStart(2, '0')} / ${String(activeImages.length).padStart(2, '0')}`;
  modalGallery.querySelectorAll('.gallery-thumb').forEach((thumb, index) => thumb.classList.toggle('is-active', index === activeImageIndex));
  modalGallery.querySelector('.gallery-thumbs')?.querySelector('.is-active')?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
};

const stopGalleryTimer = () => {
  if (galleryTimer) window.clearInterval(galleryTimer);
  galleryTimer = null;
};

const stepGallery = (step) => {
  activeImageIndex = (activeImageIndex + step + activeImages.length) % activeImages.length;
  renderGalleryImage();
};

document.querySelectorAll('.open-project').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const project = projectData[link.dataset.project];
    if (!project) return;
    modalKicker.textContent = project.kicker;
    modalTitle.textContent = project.title;
    modalIntro.textContent = project.intro;
    modalBrief.innerHTML = (project.brief || []).map(({ label, text }) => `<div class="brief-item"><span>${label}</span><p>${text}</p></div>`).join('');
    activeImages = project.images;
    activeImageIndex = 0;
    activeProjectIsWeb = link.dataset.project === 'web';
    stopGalleryTimer();
    modal.classList.toggle('is-web-gallery', activeProjectIsWeb);
    modalGallery.innerHTML = `<div class="gallery-stage"><button class="gallery-arrow gallery-prev" aria-label="Imagen anterior">←</button><div class="gallery-main">${activeProjectIsWeb ? '<div class="web-browser-bar"><i></i><i></i><i></i><span>vista previa del sitio web</span></div>' : ''}<img alt=""></div><button class="gallery-arrow gallery-next" aria-label="Imagen siguiente">→</button></div><div class="gallery-meta"><span class="gallery-count"></span><span>${activeProjectIsWeb ? 'vista general de la landing' : 'clic para ampliar'}</span>${activeProjectIsWeb ? '<button type="button" class="web-preview-action">Explorar en detalle ↗</button>' : ''}</div><div class="gallery-thumbs" aria-label="Miniaturas del proyecto"></div>`;
    const thumbs = modalGallery.querySelector('.gallery-thumbs');
    activeImages.forEach((src, index) => {
      const thumb = document.createElement('button');
      thumb.className = 'gallery-thumb';
      thumb.type = 'button';
      thumb.setAttribute('aria-label', `Ver imagen ${index + 1}`);
      thumb.innerHTML = `<img src="${src}" alt="">`;
      thumb.addEventListener('click', () => {
        activeImageIndex = index;
        renderGalleryImage();
      });
      thumbs.appendChild(thumb);
    });
    modalGallery.querySelector('.gallery-prev').addEventListener('click', () => stepGallery(-1));
    modalGallery.querySelector('.gallery-next').addEventListener('click', () => stepGallery(1));
    const openDetail = () => {
      lightboxImage.src = activeImages[activeImageIndex];
      lightboxImage.alt = `${project.title} — vista ampliada`;
      lightbox.classList.toggle('web-detail', activeProjectIsWeb);
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
    };
    modalGallery.querySelector('.gallery-main').addEventListener('click', openDetail);
    modalGallery.querySelector('.web-preview-action')?.addEventListener('click', openDetail);
    renderGalleryImage();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
});

document.querySelectorAll('[data-close-modal]').forEach((button) => {
  button.addEventListener('click', () => {
    stopGalleryTimer();
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  });
});

lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox || event.target.closest('.lightbox-close')) {
    lightbox.classList.remove('is-open');
    lightbox.classList.remove('web-detail');
    lightbox.setAttribute('aria-hidden', 'true');
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.classList.contains('is-open')) {
    modal.querySelector('[data-close-modal]').click();
  }
  if (modal.classList.contains('is-open') && !lightbox.classList.contains('is-open')) {
    if (event.key === 'ArrowRight') stepGallery(1);
    if (event.key === 'ArrowLeft') stepGallery(-1);
  }
});

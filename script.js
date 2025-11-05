// Plataforma Educativa de los Idiomas Originarios de Bolivia
// JavaScript - Funcionalidades básicas del prototipo

// Menú hamburguesa para dispositivos móviles
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Cerrar menú al hacer click en un enlace (móvil)
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Función para mostrar información sobre cada idioma
function mostrarInfo(idioma) {
    const mensajes = {
        quechua: 'Quechua: Idioma andino con una rica historia. Aquí aprenderás lecciones básicas, vocabulario y gramática esencial.',
        aymara: 'Aymara: Lengua milenaria del altiplano. Descubre su gramática única, pronunciación y cultura ancestral.',
        guarani: 'Guaraní: Idioma de las tierras bajas. Explora su vocabulario, expresiones cotidianas y tradiciones culturales.'
    };
    
    alert(mensajes[idioma] || 'Información no disponible');
}

// Scroll suave para la navegación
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

// Intersection Observer para animaciones de entrada
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observar todas las secciones y tarjetas
document.querySelectorAll('section, .idioma-card, .multimedia-item').forEach(element => {
    element.classList.add('fade-in');
    observer.observe(element);
});

// Animación para las tarjetas al cargar
window.addEventListener('load', () => {
    const cards = document.querySelectorAll('.idioma-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('loaded');
        }, index * 150);
    });
});

// Botón "Explorar Idiomas" del hero
const btnExplorar = document.querySelector('.hero .btn-primary');
if (btnExplorar) {
    btnExplorar.addEventListener('click', () => {
        document.querySelector('#idiomas').scrollIntoView({ behavior: 'smooth' });
    });
}

// Manejo del formulario de contacto con validación
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const inputs = contactForm.querySelectorAll('input, textarea');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = 'red';
            } else {
                input.style.borderColor = '';
            }
        });
        
        if (isValid) {
            // Mostrar mensaje de éxito con animación
            const successMsg = document.createElement('div');
            successMsg.className = 'success-message';
            successMsg.textContent = '✓ ¡Gracias por tu mensaje! Te contactaremos pronto.';
            contactForm.parentNode.insertBefore(successMsg, contactForm);
            
            setTimeout(() => {
                successMsg.remove();
            }, 4000);
            
            contactForm.reset();
        } else {
            alert('Por favor, completa todos los campos del formulario.');
        }
    });
}

// Efecto de contador animado para estadísticas
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start).toLocaleString();
        }
    }, 16);
}

// Añadir efecto parallax al hero
let lastScrollY = window.pageYOffset;
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrolled = window.pageYOffset;
        hero.style.backgroundPositionY = `${scrolled * 0.5}px`;
    }
});

// Efecto de escritura para el título hero
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Indicador de progreso de scroll
const scrollIndicator = document.getElementById('scrollIndicator');
window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.pageYOffset / windowHeight) * 100;
    if (scrollIndicator) {
        scrollIndicator.style.width = scrolled + '%';
    }
});

// Botón de volver arriba
const scrollToTopBtn = document.getElementById('scrollToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add('visible');
    } else {
        scrollToTopBtn.classList.remove('visible');
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Añadir interactividad a las tarjetas de idiomas
const idiomaCards = document.querySelectorAll('.idioma-card');
idiomaCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-15px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Efecto de aparición gradual para los elementos de la lista
const listItems = document.querySelectorAll('.idioma-detalles li');
listItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-20px)';
    
    setTimeout(() => {
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        item.style.opacity = '1';
        item.style.transform = 'translateX(0)';
    }, index * 100);
});

// Mejorar la experiencia de navegación
document.addEventListener('DOMContentLoaded', () => {
    // Suavizar todas las transiciones
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Prevenir comportamiento predeterminado de arrastre en botones
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('dragstart', (e) => e.preventDefault());
});

// Añadir feedback táctil para dispositivos móviles
if ('ontouchstart' in window) {
    document.querySelectorAll('.btn-card, .btn-primary').forEach(button => {
        button.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        button.addEventListener('touchend', function() {
            this.style.transform = '';
        });
    });
}

console.log('Plataforma Educativa de Idiomas Originarios de Bolivia');
console.log('Sistema cargado correctamente');
console.log('✓ Intersection Observer implementado');
console.log('✓ Videos de YouTube embebidos');
console.log('✓ Validación de formulario activa');
console.log('✓ Indicador de progreso agregado');
console.log('✓ Botón de scroll to top activo');
console.log('✓ Animaciones mejoradas');
console.log('Ready! ');


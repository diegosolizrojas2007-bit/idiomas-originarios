// JavaScript para la lección de Quechua

// Sistema de navegación entre secciones
const menuSecciones = document.querySelector('.menu-secciones');
const seccionesContenido = document.querySelectorAll('.seccion-contenido');
const tarjetasSecciones = document.querySelectorAll('.seccion-card');
const botonesVolver = document.querySelectorAll('.btn-volver');

// Guardar posición de scroll del menú y de cada sección
let scrollPosicionMenu = 0;
let scrollPosiciones = {
    alfabeto: 0,
    vocabulario: 0,
    frases: 0,
    practica: 0
};
let seccionActual = null;

// Función para mostrar una sección específica
function mostrarSeccion(nombreSeccion) {
    // Guardar el scroll de la sección actual antes de cambiar
    if (seccionActual) {
        scrollPosiciones[seccionActual] = window.pageYOffset;
    } else {
        // Si venimos del menú, guardar su posición
        scrollPosicionMenu = window.pageYOffset;
    }
    
    // Ocultar el menú y el hero
    if (menuSecciones) {
        menuSecciones.style.display = 'none';
    }
    
    const heroLeccion = document.querySelector('.hero-leccion');
    if (heroLeccion) {
        heroLeccion.style.display = 'none';
    }
    
    // Ocultar todas las secciones
    seccionesContenido.forEach(seccion => {
        seccion.style.display = 'none';
    });
    
    // Mostrar la sección seleccionada
    const seccionSeleccionada = document.getElementById(nombreSeccion);
    if (seccionSeleccionada) {
        seccionSeleccionada.style.display = 'block';
    }
    
    // Actualizar sección actual
    seccionActual = nombreSeccion;
    
    // Restaurar el scroll de esta sección (si ya había estado aquí)
    setTimeout(() => {
        const posicionGuardada = scrollPosiciones[nombreSeccion] || 0;
        window.scrollTo(0, posicionGuardada);
    }, 0);
}

// Función para volver al menú
function volverAlMenu() {
    // Guardar el scroll de la sección actual antes de salir
    if (seccionActual) {
        scrollPosiciones[seccionActual] = window.pageYOffset;
    }
    
    // Mostrar el menú y el hero
    if (menuSecciones) {
        menuSecciones.style.display = 'block';
    }
    
    const heroLeccion = document.querySelector('.hero-leccion');
    if (heroLeccion) {
        heroLeccion.style.display = 'block';
    }
    
    // Ocultar todas las secciones
    seccionesContenido.forEach(seccion => {
        seccion.style.display = 'none';
    });
    
    // Ya no hay sección actual
    seccionActual = null;
    
    // Restaurar la posición de scroll del menú
    setTimeout(() => {
        window.scrollTo(0, scrollPosicionMenu);
    }, 0);
}

// Event listeners para las tarjetas del menú
tarjetasSecciones.forEach(tarjeta => {
    const boton = tarjeta.querySelector('.btn-seccion');
    if (boton) {
        boton.addEventListener('click', (e) => {
            e.stopPropagation();
            const seccion = tarjeta.dataset.seccion;
            mostrarSeccion(seccion);
        });
    }
    
    // También hacer click en toda la tarjeta
    tarjeta.addEventListener('click', () => {
        const seccion = tarjeta.dataset.seccion;
        mostrarSeccion(seccion);
    });
});

// Event listeners para los botones de volver
botonesVolver.forEach(boton => {
    boton.addEventListener('click', volverAlMenu);
});

// Event listeners para los enlaces del navbar
const navLinks = document.querySelectorAll('[data-nav-seccion]');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const seccion = link.dataset.navSeccion;
        mostrarSeccion(seccion);
        
        // Cerrar menú móvil si está abierto
        const navMenu = document.getElementById('navMenu');
        if (navMenu) {
            navMenu.classList.remove('active');
        }
    });
});

// Sistema de pestañas para vocabulario
const tabs = document.querySelectorAll('.tab-btn');
const contenidos = document.querySelectorAll('.vocabulario-content');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Remover clase active de todos
        tabs.forEach(t => t.classList.remove('active'));
        contenidos.forEach(c => c.classList.remove('active'));
        
        // Activar el seleccionado
        tab.classList.add('active');
        const categoria = tab.dataset.categoria;
        document.getElementById(categoria).classList.add('active');
    });
});
// Sistema de ejercicios estilo Duolingo con niveles
let nivelActual = 1;
let ejercicioActual = 1;
let ejerciciosCompletados = 0;
const ejerciciosPorNivel = 5;
const totalNiveles = 7;

const menuNiveles = document.getElementById('menuNiveles');
const contenedorEjercicios = document.getElementById('contenedorEjercicios');
const todosLosEjercicios = document.querySelectorAll('.ejercicio-duolingo');
const btnSiguiente = document.getElementById('btnSiguiente');
const pantallaFinal = document.getElementById('pantallaFinal');
const btnReiniciar = document.getElementById('btnReiniciar');
const btnSiguienteNivel = document.getElementById('btnSiguienteNivel');
const btnVolverNiveles = document.getElementById('btnVolverNiveles');
const nivelBadge = document.getElementById('nivelBadge');
const nivelTitulo = document.getElementById('nivelTitulo');

// Datos de los niveles
const nivelesInfo = {
    1: { nombre: "Saludos Básicos", badge: "Nivel 1" },
    2: { nombre: "Familia", badge: "Nivel 2" },
    3: { nombre: "Números", badge: "Nivel 3" },
    4: { nombre: "Naturaleza", badge: "Nivel 4" },
    5: { nombre: "Frases Útiles", badge: "Nivel 5" },
    6: { nombre: "Vocabulario Mixto", badge: "Nivel 6" },
    7: { nombre: "Traducción Avanzada", badge: "Nivel 7" }
};

let ejerciciosDuolingo = [];

// Función para iniciar un nivel
function iniciarNivel(numeroNivel) {
    nivelActual = numeroNivel;
    ejercicioActual = 1;
    ejerciciosCompletados = 0;
    
    // Ocultar menú y mostrar ejercicios
    if (menuNiveles) menuNiveles.style.display = 'none';
    if (contenedorEjercicios) contenedorEjercicios.style.display = 'block';
    
    // Filtrar ejercicios del nivel actual
    ejerciciosDuolingo = Array.from(todosLosEjercicios).filter(ej => {
        return ej.dataset.nivel == numeroNivel;
    });
    
    // Ocultar todos y mostrar solo el primero del nivel actual
    todosLosEjercicios.forEach(ej => {
        ej.classList.remove('active');
    });
    
    // Solo activar el primer ejercicio del nivel
    if (ejerciciosDuolingo.length > 0) {
        ejerciciosDuolingo[0].classList.add('active');
    }
    
    // Actualizar header del nivel
    if (nivelBadge) nivelBadge.textContent = nivelesInfo[numeroNivel].badge;
    if (nivelTitulo) nivelTitulo.textContent = nivelesInfo[numeroNivel].nombre;
    
    // Configurar cada ejercicio del nivel
    configurarEjercicios();
    
    // Actualizar progreso
    actualizarProgresoDuolingo();
    
    // Scroll al inicio
    window.scrollTo(0, 0);
}

// Configurar ejercicios del nivel actual
function configurarEjercicios() {
    ejerciciosDuolingo.forEach((ejercicio, index) => {
        const opciones = ejercicio.querySelectorAll('.opcion-duolingo');
        const feedback = ejercicio.querySelector('.feedback-duolingo');
        
        // Limpiar estado previo
        opciones.forEach(btn => {
            btn.disabled = false;
            btn.classList.remove('correcta', 'incorrecta');
        });
        feedback.textContent = '';
        feedback.className = 'feedback-duolingo';
        
        let respondido = false;

        opciones.forEach(opcion => {
            // Remover listeners previos clonando
            const nuevoBoton = opcion.cloneNode(true);
            opcion.parentNode.replaceChild(nuevoBoton, opcion);
        });
        
        // Agregar nuevos listeners
        const opcionesActualizadas = ejercicio.querySelectorAll('.opcion-duolingo');
        opcionesActualizadas.forEach(opcion => {
            opcion.addEventListener('click', () => {
                if (respondido) return;
                
                respondido = true;
                const esCorrecta = opcion.dataset.correcta === 'true';
                
                // Deshabilitar todos los botones
                opcionesActualizadas.forEach(btn => btn.disabled = true);
                
                if (esCorrecta) {
                    opcion.classList.add('correcta');
                    feedback.textContent = '¡Excelente! ✓ Respuesta correcta';
                    feedback.className = 'feedback-duolingo correcto show';
                    ejerciciosCompletados++;
                    celebrar();
                } else {
                    opcion.classList.add('incorrecta');
                    // Mostrar la respuesta correcta
                    opcionesActualizadas.forEach(btn => {
                        if (btn.dataset.correcta === 'true') {
                            btn.classList.add('correcta');
                        }
                    });
                    feedback.textContent = '✗ Incorrecto. La respuesta correcta está en verde.';
                    feedback.className = 'feedback-duolingo incorrecto show';
                }
                
                // Actualizar progreso
                actualizarProgresoDuolingo();
                
                // Mostrar botón siguiente
                if (btnSiguiente) {
                    btnSiguiente.style.opacity = '1';
                }
            });
        });
    });
}

// Event listeners para las tarjetas de niveles
document.querySelectorAll('.nivel-card').forEach(card => {
    const botonNivel = card.querySelector('.btn-nivel');
    const numeroNivel = parseInt(card.dataset.nivel);
    
    if (botonNivel) {
        botonNivel.addEventListener('click', (e) => {
            e.stopPropagation();
            iniciarNivel(numeroNivel);
        });
    }
    
    card.addEventListener('click', () => {
        iniciarNivel(numeroNivel);
    });
});

// Botón siguiente
if (btnSiguiente) {
    btnSiguiente.addEventListener('click', () => {
        if (ejercicioActual < ejerciciosPorNivel) {
            // Pasar al siguiente ejercicio
            ejerciciosDuolingo.forEach(ej => ej.classList.remove('active'));
            ejercicioActual++;
            ejerciciosDuolingo[ejercicioActual - 1].classList.add('active');
            btnSiguiente.style.opacity = '0';
            
            // NO hacer scroll, mantener posición actual
            
            // Actualizar indicador
            actualizarProgresoDuolingo();
        } else {
            // Mostrar pantalla final
            ejerciciosDuolingo.forEach(ej => ej.classList.remove('active'));
            btnSiguiente.style.opacity = '0';
            mostrarPantallaFinal();
        }
    });
}

// Botón reiniciar
if (btnReiniciar) {
    btnReiniciar.addEventListener('click', () => {
        reiniciarPractica();
    });
}

// Botón siguiente nivel
if (btnSiguienteNivel) {
    btnSiguienteNivel.addEventListener('click', () => {
        if (nivelActual < totalNiveles) {
            iniciarNivel(nivelActual + 1);
        }
    });
}

// Botón volver a niveles
if (btnVolverNiveles) {
    btnVolverNiveles.addEventListener('click', () => {
        volverAMenuNiveles();
    });
}

// Click en el header del nivel para volver al menú
const nivelActualHeader = document.querySelector('.nivel-actual-header');
if (nivelActualHeader) {
    nivelActualHeader.addEventListener('click', () => {
        volverAMenuNiveles();
    });
}

function volverAMenuNiveles() {
    if (menuNiveles) menuNiveles.style.display = 'block';
    if (contenedorEjercicios) contenedorEjercicios.style.display = 'none';
    if (pantallaFinal) {
        pantallaFinal.classList.remove('show');
        pantallaFinal.style.display = 'none';
    }
    window.scrollTo(0, 0);
}

function actualizarProgresoDuolingo() {
    const porcentaje = (ejercicioActual / ejerciciosPorNivel) * 100;
    const progresoFillMini = document.getElementById('progresoFillMini');
    const preguntaActual = document.getElementById('preguntaActual');
    const totalPreguntas = document.getElementById('totalPreguntas');
    
    if (progresoFillMini) {
        progresoFillMini.style.width = porcentaje + '%';
    }
    
    if (preguntaActual) {
        preguntaActual.textContent = ejercicioActual;
    }
    
    if (totalPreguntas) {
        totalPreguntas.textContent = ejerciciosPorNivel;
    }
}

function mostrarPantallaFinal() {
    if (pantallaFinal) {
        pantallaFinal.classList.add('show');
        pantallaFinal.style.display = 'flex';
        
        // Actualizar estadísticas
        const statCorrectas = document.getElementById('statCorrectas');
        const statTotal = document.getElementById('statTotal');
        
        if (statCorrectas) statCorrectas.textContent = ejerciciosCompletados;
        if (statTotal) statTotal.textContent = ejerciciosPorNivel;
        
        // Mostrar/ocultar botón siguiente nivel
        if (btnSiguienteNivel) {
            if (nivelActual < totalNiveles) {
                btnSiguienteNivel.style.display = 'block';
            } else {
                btnSiguienteNivel.style.display = 'none';
            }
        }
        
        // Celebración final
        for (let i = 0; i < 20; i++) {
            setTimeout(() => celebrar(), i * 100);
        }
    }
}

function reiniciarPractica() {
    // Ocultar pantalla final
    if (pantallaFinal) {
        pantallaFinal.classList.remove('show');
        pantallaFinal.style.display = 'none';
    }
    
    // Volver a iniciar el nivel actual
    iniciarNivel(nivelActual);
}

function celebrar() {
    // Crear estrellitas de celebración
    for (let i = 0; i < 10; i++) {
        const estrella = document.createElement('div');
        estrella.textContent = '⭐';
        estrella.style.cssText = `
            position: fixed;
            left: ${Math.random() * 100}vw;
            top: -50px;
            font-size: 2rem;
            animation: caer ${2 + Math.random() * 2}s ease-in forwards;
            z-index: 9999;
            pointer-events: none;
        `;
        
        document.body.appendChild(estrella);
        
        setTimeout(() => estrella.remove(), 4000);
    }
}


// Agregar animación de caída para las estrellas
const style = document.createElement('style');
style.textContent = `
    @keyframes caer {
        to {
            top: 100vh;
            transform: rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Animación de entrada para las tarjetas de vocabulario
const observerVocab = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                entry.target.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, 100);
            
            observerVocab.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

// Observar todas las tarjetas
document.querySelectorAll('.vocab-card, .letra-card, .frase-card').forEach(card => {
    observerVocab.observe(card);
});

// Efecto de hover en tarjetas de vocabulario
document.querySelectorAll('.vocab-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

console.log('Módulo de lección Quechua cargado ✓');
console.log('¡Allin p\'unchay! (Buenos días)');


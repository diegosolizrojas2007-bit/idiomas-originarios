# 🇧🇴 Plataforma Educativa de Idiomas Originarios de Bolivia

Plataforma web interactiva para aprender **Quechua**, **Aymara** y **Guaraní**, los tres idiomas originarios más hablados de Bolivia.

## 📋 Descripción

Este proyecto es una plataforma educativa completa que permite a estudiantes aprender los fundamentos de los idiomas originarios bolivianos a través de:

- 📝 Alfabeto y pronunciación
- 📚 Vocabulario categorizado
- 💬 Frases útiles
- ✏️ Ejercicios interactivos estilo Duolingo

## ✨ Características

### 🎓 Tres Idiomas Completos
- **Quechua**: Idioma andino más hablado
- **Aymara**: Lengua ancestral del altiplano
- **Guaraní**: Idioma de las tierras bajas

### 🎮 Funcionalidades Interactivas
- ✅ Sistema de lecciones por secciones
- ✅ **35 ejercicios por idioma** organizados en 7 niveles
- ✅ Sistema de progresión por niveles (Duolingo-style)
- ✅ Ejercicios tipo Duolingo (una pregunta a la vez)
- ✅ Validación automática de respuestas
- ✅ Feedback inmediato con colores
- ✅ Barra de progreso visual por nivel
- ✅ Navegación entre niveles (Siguiente/Reintentar/Ver Todos)
- ✅ Celebraciones al completar ejercicios


### 📱 Diseño Responsive
- Móviles (< 768px)
- Tablets (769px - 1024px)
- Escritorio (> 1024px)
- Menú hamburguesa en móviles

### 🎨 Interfaz Moderna
- Paleta de colores boliviana (terracota, naranja, amarillo)
- Gradientes atractivos
- Animaciones suaves
- Cards interactivas con hover

### 🔄 Navegación Inteligente
- Guarda posición de scroll
- No sube automáticamente al cambiar secciones
- Transiciones sin animación (instantáneas)
- Mantiene estado entre páginas

## 🚀 Cómo Usar

### Opción 1: Abrir Directamente
```bash
# Simplemente abre index.html en tu navegador
xdg-open index.html
# O doble click en el archivo
```

### Opción 2: Con Live Server
```bash
# Si tienes Python instalado
python -m http.server 8000

# O con PHP
php -S localhost:8000
```

Luego abre: `http://localhost:8000`

## 📂 Estructura del Proyecto

```
BTH/
├── index.html              # Página principal
├── quechua.html           # Lección de Quechua
├── aymara.html            # Lección de Aymara
├── guarani.html           # Lección de Guaraní
├── styles.css             # Estilos globales + modo oscuro
├── leccion.css            # Estilos específicos de lecciones
├── script.js              # Funcionalidad principal + modo oscuro
├── leccion-quechua.js     # Lógica de lecciones (usado por las 3)
└── README.md              # Este archivo
```

## 🎯 Contenido Educativo

### Por Idioma:
- **6 letras** del alfabeto con pronunciación
- **28 palabras** de vocabulario (4 categorías)
  - Saludos (6)
  - Familia (6)
  - Números 1-10 (10)
  - Naturaleza (6)
- **6 frases útiles** con contexto
- **3 ejercicios** interactivos

### Total: 120+ elementos educativos

## 💻 Tecnologías

- **HTML5**: Estructura semántica
- **CSS3**: Variables, Grid, Flexbox, Animaciones
- **JavaScript ES6+**: Vanilla JS sin frameworks
- **APIs**: Intersection Observer, localStorage

## 🎨 Paleta de Colores

### Modo Claro
```css
--color-primario: #D84315   /* Rojo terracota */
--color-secundario: #F57C00 /* Naranja cálido */
--color-acento: #FBC02D     /* Amarillo dorado */
--color-verde: #388E3C      /* Verde bandera */
--color-fondo: #FFF8E1      /* Beige suave */
```

### Modo Oscuro
```css
--color-primario: #E57373   /* Rojo suave */
--color-secundario: #FF9800 /* Naranja brillante */
--color-fondo: #1E1E1E      /* Fondo oscuro */
--color-texto: #E0E0E0      /* Texto claro */
```

## 📱 Características por Sección

### Alfabeto
- Letras con pronunciación guiada
- Ejemplos de palabras
- Cards con hover effect

### Vocabulario
- Sistema de pestañas por categoría
- Animaciones de entrada

### Frases
- Contexto de uso
- Traducción literal
- Aplicación práctica

### Práctica
- **7 Niveles progresivos** con 35 ejercicios totales
- Sistema de navegación por niveles (menú de selección)
- Ejercicios estilo Duolingo (una pregunta a la vez)
- Feedback visual inmediato (✓ correcto / ✗ incorrecto)
- Barra de progreso por nivel
- Header clickeable para volver al menú de niveles
- Botones de navegación: Siguiente Nivel / Reintentar / Ver Todos
- Estadísticas al finalizar cada nivel
- Pantalla de resultados con celebración

## 🌟 Características Especiales

### Sistema de Scroll
- **Memoria**: Guarda posición en cada sección
- **Inteligente**: No molesta al usuario
- **Suave**: Transiciones instantáneas

### Ejercicios Duolingo-style
- **7 Niveles por idioma**: 105 ejercicios en total (35 por idioma)
  - Nivel 1: Saludos Básicos (5 ejercicios)
  - Nivel 2: Familia (5 ejercicios)
  - Nivel 3: Números (5 ejercicios)
  - Nivel 4: Naturaleza (5 ejercicios)
  - Nivel 5: Frases Útiles (5 ejercicios)
  - Nivel 6: Vocabulario Mixto (5 ejercicios)
  - Nivel 7: Traducción Avanzada (5 ejercicios)
- **Visual**: Una pregunta visible a la vez
- **Feedback**: Verde (✓) o Rojo (✗)
- **Progreso**: Barra superior "Pregunta X de 5"
- **Navegación**: Header clickeable para volver al menú de niveles
- **Celebración**: Confeti al completar cada nivel

## 🎓 Apropiado Para

- ✅ Proyecto final de colegio
- ✅ Trabajo universitario básico
- ✅ Portfolio personal
- ✅ Aprendizaje autodidacta
- ✅ Introducción a idiomas originarios

## 📝 Notas del Proyecto

- **Sin dependencias externas**: Todo es vanilla
- **100% portable**: Funciona sin servidor
- **Offline ready**: No requiere internet
- **Código limpio**: Bien organizado y comentado
- **Responsive**: Funciona en todos los dispositivos

## 🚧 Mejoras Futuras Sugeridas

- [ ] Audio real de hablantes nativos
- [ ] Más ejercicios variados
- [ ] Sistema de puntuación avanzado
- [ ] Guardar progreso del usuario
- [ ] Más idiomas (de los 36 oficiales de Bolivia)
- [ ] Certificados de completación
- [ ] Quiz final comprehensive

## 👨‍💻 Desarrollo

Este proyecto fue desarrollado con:
- **Enfoque educativo**: Contenido cultural boliviano
- **UX moderna**: Inspirado en apps de idiomas populares
- **Código limpio**: Prácticas actuales de desarrollo web
- **Sin frameworks**: Para mejor comprensión y portabilidad

## 📄 Licencia

Proyecto educativo para la preservación y promoción de idiomas originarios bolivianos.

---

**Desarrollado con ❤️ para Bolivia** 🇧🇴

*"Jallalla Bolivia"* (Quechua)  
*"Qullasuyu jach'a marka"* (Aymara)  
*"Mba'éichapa Bolivia"* (Guaraní)

## 🔗 Navegación Rápida

- 🏠 [Inicio](index.html)
- 📝 [Quechua](quechua.html)
- 📝 [Aymara](aymara.html)
- 📝 [Guaraní](guarani.html)


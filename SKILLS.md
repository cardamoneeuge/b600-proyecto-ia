# SKILLS.md — B600 | PEC 6

## 1. Objetivo

Este documento reúne las comprobaciones y los ajustes técnicos que deben aplicarse al proyecto B600 durante su desarrollo y revisión.

El objetivo es mantener una web funcional, organizada y coherente con el diseño creado en Figma Make.

Las correcciones propuestas por las herramientas de IA deben revisarse antes de incorporarlas al proyecto.

## 2. Estructura HTML

- Utilizar etiquetas semánticas siempre que corresponda.
- Mantener una jerarquía clara de títulos.
- Comprobar que los enlaces tengan destinos correctos.
- Asociar los campos de los formularios con sus etiquetas.
- Revisar que los botones se utilicen para ejecutar acciones.
- Mantener el idioma español y la configuración de viewport.

**Ajuste pendiente:** realizar la validación final del HTML mediante W3C.

## 3. Estilos CSS

- Mantener los colores, la tipografía y los componentes definidos en Figma Make.
- Conservar los estilos en el archivo externo `css/estilos.css`.
- Reutilizar estilos comunes para evitar reglas duplicadas.
- Evitar dimensiones que provoquen desbordamientos.
- Mantener la coherencia visual entre las diferentes vistas bancarias.

**Ajuste pendiente:** comprobar la validación final del CSS.

## 4. Adaptación responsive

Se deben revisar los siguientes aspectos:

- Distribución de elementos en pantallas de escritorio, tablet y móvil.
- Comportamiento del menú lateral.
- Tamaño y distribución de las tarjetas informativas.
- Lectura de tablas y movimientos bancarios.
- Visualización de formularios y ventanas modales.
- Ausencia de desplazamiento horizontal innecesario.

Se realizaron pruebas iniciales en distintos tamaños de pantalla.

**Ajuste pendiente:** completar la revisión visual de todas las secciones.

## 5. Funcionalidades JavaScript

El archivo `js/main.js` contiene las interacciones del proyecto.

Las principales funcionalidades que deben comprobarse son:

- Acceso a la banca con datos de demostración.
- Navegación entre Resumen, Movimientos, Análisis, Objetivos, Avisos y Ayuda.
- Filtros de ingresos y gastos.
- Apertura y cierre de formularios y ventanas modales.
- Simulación de operaciones bancarias.
- Funcionamiento de los botones de navegación.

**Ajuste pendiente:** realizar una última comprobación de la consola del navegador y verificar que no aparezcan errores de JavaScript.

## 6. Accesibilidad

Durante la revisión se deben comprobar:

- Textos alternativos en las imágenes.
- Etiquetas accesibles en botones e iconos.
- Contraste suficiente entre textos y fondos.
- Navegación mediante teclado.
- Visibilidad del foco al seleccionar elementos.
- Comprensión de los mensajes y formularios.

**Ajuste pendiente:** revisar especialmente el contraste y la navegación por teclado.

## 7. Recursos y rendimiento

- Mantener únicamente las imágenes necesarias.
- Revisar el tamaño de los recursos gráficos.
- Evitar archivos que no se utilizan.
- Comprobar que las rutas de imágenes, CSS y JavaScript funcionen correctamente.

La optimización debe realizarse sin modificar innecesariamente la apariencia del diseño original.

## 8. Reglas para realizar correcciones

Antes de aceptar una modificación propuesta por IA:

1. Identificar qué problema se quiere solucionar.
2. Revisar el código que se va a modificar.
3. Aplicar únicamente los cambios necesarios.
4. Probar nuevamente la funcionalidad afectada.
5. Comprobar que el diseño sigue siendo coherente con Figma Make.
6. Conservar el cambio si funciona correctamente.

## 9. Estado de la revisión

La estructura principal y las funcionalidades de B600 ya están desarrolladas.

Las tareas pendientes se centran en las comprobaciones finales de validación, accesibilidad y visualización.

Estas revisiones se completarán antes de preparar la entrega definitiva de la PEC 6.
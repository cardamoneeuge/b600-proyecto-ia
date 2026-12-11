
# B600 — Banca Digital con IA

**PEC 6**  
**Tipo de proyecto:** prototipo académico de banca digital desarrollado con ayuda de IA y revisado por la alumna.  
**Tecnologías de la versión adaptada:** HTML5, CSS3 y JavaScript nativo.

## 1. Descripción del proyecto

B600 es una propuesta académica de banca digital. Su objetivo es presentar una experiencia sencilla y clara para consultar información financiera y explorar operaciones simuladas. **No es una entidad bancaria real:** los importes, movimientos, credenciales y confirmaciones son ficticios.

El proyecto se diseñó inicialmente con **Figma Make**, que generó un prototipo interactivo. Posteriormente, con ayuda de **ChatGPT**, se adaptó a HTML, CSS y JavaScript nativo para poder abrirlo directamente desde Visual Studio Code.

## 2. Pantallas y funcionalidades

- **Web pública:** portada, presentación de cuentas, tarjetas, ahorro, financiación, seguridad y acceso a la demostración. Las tarjetas de servicios abren ventanas con información.
- **Acceso de demostración:** DNI/NIE y clave precargados, sin autenticación real.
- **Resumen:** saldo, ingresos, gastos, movimientos recientes, gráficos y objetivos de ahorro.
- **Movimientos:** listado, búsqueda, filtros de todos/ingresos/gastos y formulario de transferencia simulada.
- **Análisis:** panel visual de gastos, categorías y evolución. Sus gráficos son de demostración.
- **Objetivos:** metas de ahorro y formularios para crear objetivos o añadir dinero de manera simulada.
- **Avisos:** listado de alertas y formulario para configurar un aviso simulado. Las flechas de los tres avisos abren ventanas con información sobre el límite de restauración, el objetivo mensual cumplido y una suscripción detectada. Cada ventana permite abrir su configuración o acceder a la sección correspondiente.
- **Ayuda y soporte:** buscador, preguntas frecuentes desplegables y opciones de contacto de demostración.

Las distintas vistas se muestran mediante navegación JavaScript dentro de `index.html`, sin recargar la página. El proyecto cuenta con cinco vistas principales de banca, además de la web pública, el acceso y Ayuda y soporte. No se utilizan archivos HTML independientes para cada vista.

## 3. Herramientas utilizadas

| Herramienta | Uso en el proyecto |
| --- | --- |
| Figma Make | Diseño de alta fidelidad y generación del prototipo interactivo original. |
| ChatGPT | Conversión y adaptación del prototipo a HTML semántico, CSS y JavaScript nativo; reconstrucción de pantallas, iconos e interacciones. |
| Visual Studio Code | Apertura, lectura y revisión de los archivos del proyecto. |
| Live Server | Comprobación local de la navegación y las funciones de demostración. |



## 4. Prompts principales utilizados

### Instrucciones utilizadas en Figma Make

Para desarrollar B600 utilicé Figma Make, proporcionando diferentes instrucciones a medida que avanzaba con el proyecto. Partí de la idea inicial, los wireframes y el diseño que había trabajado en las PEC anteriores.

A continuación, incluyo una versión resumida de las principales instrucciones utilizadas:

**Prompt 1 — Creación del diseño inicial**

"Estoy desarrollando un proyecto de banca digital llamado B600 para mi curso de Diseño Web. Ya tengo definida la estructura, los wireframes y una idea de cómo quiero que se vea la página.

Quiero que me ayudes a crear un diseño de alta fidelidad siguiendo estas referencias, respetando la paleta de colores, la tipografía y la distribución de los elementos.

Busco una estética moderna, sencilla y profesional, con una navegación clara y fácil de utilizar."

**Prompt 2 — Desarrollo de las secciones**

"Ahora quiero que las secciones de Cuentas, Tarjetas, Ahorro y Financiación tengan su propio contenido.

La idea es que, al seleccionar cada apartado, el usuario pueda ver qué información y servicios ofrece el banco.

Intentá mantener el mismo estilo visual que ya tenemos, sin modificar los colores ni la estructura principal."

**Prompt 3 — Ayuda y soporte**

"Necesito completar la sección de Ayuda y soporte, porque actualmente no muestra contenido al hacer click.

Me gustaría que tenga un apartado de preguntas frecuentes y opciones para resolver dudas.

Quiero que sea una sección sencilla de utilizar y que mantenga la misma estética del resto de B600."

**Prompt 4 — Creación de la banca interactiva**

"Ahora quiero que el proyecto sea más interactivo y que podamos simular cómo funcionaría la banca digital.

La idea es que el usuario pueda acceder con unos datos de ejemplo y entrar a su área personal, donde pueda consultar el saldo, los movimientos, los gastos y sus objetivos de ahorro.

También necesito que se puedan probar algunas funciones, como realizar una transferencia o configurar avisos, pero solamente como demostración, sin realizar operaciones reales."

**Prompt 5 — Mantener el diseño original**

"Es importante que las nuevas funcionalidades no cambien lo que ya tenemos diseñado.

Quiero mantener los mismos colores, tipografías, botones, iconos y distribución de las pantallas.

La idea es agregar las interacciones necesarias para mostrar cómo funciona B600, pero sin perder la estética y la estructura que ya definimos."

Posteriormente, utilicé ChatGPT para adaptar el proyecto a HTML, CSS y JavaScript nativo, manteniendo el diseño original y revisando las funcionalidades de cada sección.

### Instrucciones dadas a ChatGPT durante la adaptación

Una vez terminado el prototipo en Figma Make, utilicé ChatGPT para adaptar el proyecto a HTML, CSS y JavaScript nativo.

A continuación, incluyo una versión resumida de las principales instrucciones utilizadas.

**Prompt 1 — Adaptación del proyecto a HTML, CSS y JavaScript**

"Ya tengo desarrollado mi proyecto B600 en Figma Make y quiero adaptarlo a HTML, CSS y JavaScript nativo para poder trabajarlo desde Visual Studio Code.

Necesito que utilices el proyecto original como referencia y que mantengas la misma estructura, los colores, la tipografía y la distribución de las pantallas.

No quiero crear un diseño nuevo, sino reproducir el que ya tengo y adaptarlo a las tecnologías que estamos utilizando en el curso."

**Prompt 2 — Acceso a la banca digital**

"Cuando hago click en Acceder a mi banco, quiero que aparezca la misma pantalla de acceso que tengo en Figma Make.

El DNI o NIE y la clave deben aparecer completados con los datos de demostración, para que el usuario pueda entrar directamente al área personal.

La idea es mostrar cómo funcionaría una banca digital, sin utilizar datos reales ni conectarse a ningún banco."

**Prompt 3 — Funcionalidades de las pantallas**

"Necesito que las secciones de Resumen, Movimientos, Análisis, Objetivos, Avisos y Ayuda y soporte funcionen igual que en el prototipo de Figma Make.

Por ejemplo, en Movimientos quiero que se puedan filtrar ingresos y gastos y abrir el formulario para simular una transferencia.

En Objetivos quiero poder crear una nueva meta de ahorro y en Avisos configurar una alerta.

Es importante que cada sección muestre su contenido y sus funcionalidades, no solamente una pantalla de ejemplo."

**Prompt 4 — Corrección de iconos y diseño**

"Debes respetar los mismos iconos de Figma Make, especialmente los del menú lateral y los botones de las diferentes secciones.

También necesito que mantengas los colores, fuentes y la distribución de los elementos, sin modificar la estructura original."

**Prompt 5 — Revisión del funcionamiento**

"Ahora quiero que revisemos que todas las secciones estén conectadas y que las interacciones funcionen correctamente.

También tenemos que comprobar que la web tenga una adaptación responsive básica y que el código esté organizado."

**Instrucción adicional — Detalles de Avisos**

Se pidió añadir información al pulsar las flechas de los tres avisos (límite de restauración, objetivo mensual cumplido y suscripción detectada), manteniendo el diseño de B600. ChatGPT ayudó a incorporar estas ventanas en `js/main.js`, reutilizando el estilo de las ventanas existentes.

El resultado es una demostración interactiva de B600 que mantiene la estructura y la identidad visual del prototipo original.

## 5. Qué generó la IA y qué se revisó

**Generación mediante IA:** Figma Make generó el diseño y la implementación original del prototipo. ChatGPT generó la adaptación a HTML, CSS y JavaScript, trasladando las pantallas, estilos, SVG e interacciones.

**Revisión y decisiones de la alumna:** se pidió mantener fielmente la estética de Figma Make, conservar una estructura simple de archivos, corregir el acceso de demostración y recuperar los iconos y funciones que faltaban en una primera conversión.

**Correcciones realizadas con ayuda de ChatGPT:**

1. El primer acceso mostraba un mensaje provisional en lugar de abrir la banca; se conectó con el área de cliente.
2. En la primera adaptación, las opciones del menú lateral abrían secciones provisionales; se sustituyeron por las pantallas completas del prototipo.
3. Se recuperaron los iconos SVG de la navegación y de los controles.
4. Se conectaron filtros de movimientos, buscadores, preguntas frecuentes y ventanas de operaciones ficticias.
5. Se añadieron detalles interactivos a los tres avisos, con botones para acceder a su configuración o navegar a Objetivos y Movimientos. Se incorporaron comentarios explicativos en JavaScript.

## 6. Comparación con el proyecto manual

El proyecto manual de las PEC anteriores consiste en un portfolio personal desarrollado con HTML, CSS, Sass y JavaScript. Su desarrollo se realizó de forma manual, utilizando la inteligencia artificial únicamente como apoyo puntual para algunas revisiones.

Por otro lado, B600 es un proyecto de banca digital desarrollado con ayuda de inteligencia artificial, utilizando Figma Make para crear el prototipo y ChatGPT para adaptar el código a HTML, CSS y JavaScript nativo.

Aunque son proyectos diferentes, esta comparación permite analizar las ventajas y dificultades de ambos procesos de desarrollo.

| Aspecto | Portfolio manual | B600 con IA |
| --- | --- | --- |
| Velocidad de desarrollo | El proceso fue más gradual, ya que cada sección se desarrolló y ajustó manualmente. | La IA permitió generar una estructura completa y varias pantallas en menos tiempo. |
| Control del código | Mayor control sobre el HTML, CSS y JavaScript, al trabajar directamente sobre cada archivo. | Fue necesario revisar y adaptar el código generado para conseguir el resultado esperado. |
| Dificultades | La principal dificultad fue trasladar el diseño de Figma al código y conseguir una maquetación correcta. | La principal dificultad fue mantener la estética original y reproducir todas las funcionalidades de Figma Make. |
| Correcciones | Se realizaron ajustes manuales de maquetación, estilos y funcionamiento, con algunas revisiones de apoyo mediante IA. | Se corrigieron problemas de navegación, iconos, acceso y funcionalidades con ayuda de ChatGPT. |
| Fidelidad visual | El desarrollo se realizó tomando como referencia el diseño del portfolio creado en Figma. | Se buscó mantener la estructura, los colores, la tipografía y los componentes originales de Figma Make. |
| Aprendizaje | Permitió comprender mejor la estructura HTML, los estilos CSS y el funcionamiento de JavaScript. | Permitió conocer cómo utilizar la IA para generar código, detectar errores y adaptar un proyecto existente. |

**Conclusión**

El desarrollo manual permitió tener un mayor control sobre el código y comprender mejor cada parte del proyecto.

Por otro lado, la inteligencia artificial facilitó la creación de B600 y permitió desarrollar varias pantallas e interacciones en menos tiempo.

Sin embargo, trabajar con IA también requirió revisar el resultado y realizar correcciones para mantener la fidelidad al diseño original.

Ambos procesos fueron útiles para comprender las diferencias entre desarrollar una web manualmente y utilizar herramientas de inteligencia artificial como apoyo en el diseño y la programación.

En cuanto a la fidelidad visual, ambos proyectos siguieron sus respectivos diseños de referencia. **Respecto al diseño del portfolio de la PEC 3, el proyecto manual es el más fiel**, porque reproduce directamente ese diseño. B600 tiene un diseño propio realizado en Figma Make; el objetivo de su adaptación fue conservar los colores, la tipografía, la estructura y los componentes de ese prototipo, por lo que la comparación visual directa entre ambos proyectos es limitada.

## 7. Estructura de archivos

```text
b600-proyecto-ia/
├── index.html
├── README.md
├── PLAN.md
├── AGENTS.md
├── SKILLS.md
├── GIT.md
├── css/
│   └── estilos.css
├── js/
│   └── main.js
└── assets/
    └── img/
        ├── b600-portada.jpg
        └── b600-posibilidades.jpg
```

Los iconos SVG están incorporados directamente en el HTML y no necesitan archivos adicionales.

Las fotografías utilizadas en la página pública están guardadas localmente en la carpeta `assets/img/`.

## 8. Arquitectura del trabajo

```mermaid
flowchart LR
    A[Diseño y referencias de las primeras PEC] --> B[Figma Make]
    B --> C[Prototipo interactivo B600]
    C --> D[ChatGPT: adaptación a HTML, CSS y JS nativo]
    D --> E[Revisión visual y funcional]
    E --> F[Pruebas con Live Server]
    F --> G[Repositorio de GitHub]
```

## 9. Cómo ejecutar la demostración

1. Abrir la carpeta del proyecto en Visual Studio Code.
2. Abrir `index.html` con Live Server.
3. Elegir **Acceder a mi banco**.
4. Utilizar las credenciales de demostración ya incluidas en el formulario y pulsar **Entrar en mi banco**.
5. Explorar Resumen, Movimientos, Análisis, Objetivos, Avisos y Ayuda y soporte.

Las transferencias, objetivos y avisos son **simulaciones**: no se realizan operaciones bancarias ni se envían datos a ningún servidor.

## 10. Enlaces del proyecto

### Repositorio de GitHub

Pendiente de crear y publicar. Añadir aquí la URL del repositorio independiente de la PEC 6 antes de la entrega.

### Diseño de Figma - PEC 3

https://www.figma.com/design/EDeeBSlTwagK5VLdYWXPRx/PEC3_Revision?node-id=0-1&t=bzR2f7R5NzaZdvsr-1

### Prototipo interactivo de Figma Make

[Ver prototipo B600](https://www.figma.com/make/MGLmMHpoLBwoX9i2ZlL8MQ/proyectoia_final?t=2D1r5HoYNuiWHNSb-1)

### Web publicada

Pendiente de añadir la URL si finalmente se publica mediante GitHub Pages (opcional según el enunciado).


## 11. Revisión y validación del proyecto

Durante el desarrollo de B600 se realizaron diferentes comprobaciones para revisar el funcionamiento de la web y su adaptación al diseño original de Figma Make.

Las principales revisiones fueron:

- Navegación entre las distintas pantallas de la banca digital.
- Funcionamiento del acceso con credenciales de demostración.
- Comprobación de las interacciones de Movimientos, Objetivos, Avisos y Ayuda y soporte.
- Funcionamiento de las ventanas informativas de Cuentas, Tarjetas, Ahorro y Financiación.
- Incorporación de los detalles interactivos de los tres avisos.
- Organización del código en archivos HTML, CSS y JavaScript separados.
- Revisión de las imágenes y los recursos gráficos de la página pública.
- Comprobación básica del diseño responsive en diferentes tamaños de pantalla.
- Validación del HTML y CSS mediante las herramientas del W3C.
- Revisión del código generado con IA y documentación de las correcciones realizadas.

Estas comprobaciones permitieron corregir errores de la primera adaptación, completar las funcionalidades y mantener la estructura visual del prototipo original.

El resultado es una demostración navegable de banca digital, desarrollada con ayuda de inteligencia artificial y revisada durante el proceso de adaptación.

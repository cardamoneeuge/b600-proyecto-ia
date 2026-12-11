# GIT.md — B600 | PEC 6

## 1. Objetivo

Utilizar Git y GitHub para gestionar las versiones del proyecto B600, registrar los cambios realizados y conservar un historial de su desarrollo.

Este repositorio será independiente del portfolio manual, ya que B600 corresponde a la PEC 6, desarrollada con ayuda de inteligencia artificial.

## 2. Desarrollo previo

La primera versión de B600 se creó utilizando Figma Make.

Posteriormente, se utilizó ChatGPT como apoyo para adaptar el prototipo a HTML, CSS y JavaScript nativo, revisar las funcionalidades y corregir problemas encontrados durante las pruebas.

Este proceso se realizó inicialmente en archivos locales.

El repositorio de GitHub se preparará para conservar la versión desarrollada y documentar las modificaciones posteriores.

## 3. Organización de las versiones

Se utilizará la rama `main` para mantener una versión estable del proyecto.

Cuando sea necesario realizar cambios importantes, se podrán utilizar ramas de trabajo antes de incorporarlos a `main`.

Por ejemplo:

- `ia/ajustes-interfaz`: para modificaciones propuestas con ayuda de IA.
- `ia/revision-interacciones`: para correcciones de JavaScript asistidas por IA.
- `manual/revision-final`: para ajustes y comprobaciones manuales.

Estos nombres representan una organización prevista. No se consideran ramas creadas hasta que se utilicen realmente en Git.

## 4. Registro de cambios

Los commits tendrán mensajes claros que permitan identificar cada modificación.

Se distinguirán los cambios realizados con apoyo de IA de las revisiones manuales cuando corresponda.

Ejemplos de mensajes para futuros commits:

- `Inicializa el proyecto B600`
- `docs: incorpora documentación de la PEC 6`
- `ia: ajusta navegación con asistencia de IA`
- `fix: corrige comportamiento de formularios`
- `docs: completa README y enlaces`

Estos mensajes son ejemplos de cómo se registrarán los cambios, no un historial de commits ya realizados.

## 5. Revisión antes de incorporar cambios

Antes de guardar una modificación:

1. Identificar qué archivo y funcionalidad se va a modificar.
2. Revisar la propuesta generada con ayuda de IA.
3. Comprobar que el código funciona correctamente.
4. Verificar que se mantiene la apariencia de Figma Make.
5. Revisar las comprobaciones descritas en `SKILLS.md`.
6. Registrar el cambio mediante un commit descriptivo.

## 6. Archivos y control de versiones

El repositorio incluirá:

- Archivos HTML, CSS y JavaScript.
- Recursos gráficos utilizados por la web.
- `README.md`, `PLAN.md`, `AGENTS.md`, `SKILLS.md` y `GIT.md`.
- Un archivo `.gitignore` para excluir archivos temporales o innecesarios.

No se deben incluir contraseñas reales, datos bancarios personales ni archivos generados por el sistema operativo que no sean necesarios.

## 7. Estado actual

La versión local de B600 está desarrollada y sus principales funcionalidades han sido revisadas.

**Pendiente:**

- Preparar y comprobar el repositorio Git del proyecto.
- Configurar `.gitignore`.
- Registrar los cambios reales mediante commits.
- Subir el código a un repositorio independiente en GitHub.
- Añadir la URL definitiva al `README.md`.

La entrega oficial en Classroom todavía no se ha realizado.
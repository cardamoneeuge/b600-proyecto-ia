
(() => {
    'use strict';

    const $ = (selector, root = document) => root.querySelector(selector);
    const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
    const app = $('#aplicacion');
    const landing = $('#pantalla-publica');
    const acceso = $('#pantalla-acceso');
    const cliente = $('#pantalla-cliente');
    const menuPublico = $('.site-header nav', landing);
    const menuCliente = $('.sidebar', cliente);
    const fondoSidebar = $('#fondo-sidebar');
    const titulo = $('.dash-header > div:first-of-type strong');
    const toast = $('#mensaje-operacion');
    let temporizadorToast;

    // Selector de alta fidelidad y wireframe del diseño original.
    const controlesVista = $$('.viewer-bar button');
    controlesVista.forEach((boton, indice) => {
        boton.addEventListener('click', () => {
            app.classList.toggle('wireframe', indice === 1);
            controlesVista.forEach((b, i) => {
                b.classList.toggle('active', i === indice);
                b.setAttribute('aria-pressed', String(i === indice));
            });
        });
        boton.setAttribute('aria-pressed', String(indice === 0));
    });

    // Menú de la web pública.
    const botonMenuPublico = $('.menu-button', landing);
    botonMenuPublico.setAttribute('aria-expanded', 'false');
    botonMenuPublico.addEventListener('click', () => {
        const abierto = menuPublico.classList.toggle('open');
        botonMenuPublico.setAttribute('aria-expanded', String(abierto));
    });
    $$('a', menuPublico).forEach(enlace => enlace.addEventListener('click', () => {
        menuPublico.classList.remove('open');
        botonMenuPublico.setAttribute('aria-expanded', 'false');
    }));

    // Menú lateral del área privada, con cierre al navegar y fondo en móvil.
    const botonMenuCliente = $('.dash-menu', cliente);
    const cerrarMenuCliente = () => {
        menuCliente.classList.remove('open');
        fondoSidebar.hidden = true;
        botonMenuCliente.setAttribute('aria-expanded', 'false');
    };
    botonMenuCliente.setAttribute('aria-expanded', 'false');
    botonMenuCliente.addEventListener('click', () => {
        const abierto = menuCliente.classList.toggle('open');
        fondoSidebar.hidden = !abierto;
        botonMenuCliente.setAttribute('aria-expanded', String(abierto));
    });
    fondoSidebar.addEventListener('click', cerrarMenuCliente);

    // Navegación entre las tres áreas de B600.
    const mostrarArea = (area) => {
        landing.hidden = area !== 'landing';
        acceso.hidden = area !== 'login';
        cliente.hidden = area !== 'dashboard';
        cerrarMenuCliente();
        menuPublico.classList.remove('open');
        botonMenuPublico.setAttribute('aria-expanded', 'false');
        $('#panel-notificaciones').hidden = true;
        if (area === 'login') {
            $('input[autocomplete="username"]', acceso).value = '12345678M';
            $('input[autocomplete="current-password"]', acceso).value = 'B600demo';
            const error = $('.login-error', acceso);
            if (error) error.remove();
        }
        if (area === 'dashboard') mostrarPagina('Resumen');
        window.scrollTo(0, 0);
    };

    $$('.access-button, .hero-actions .primary, .possibilities-copy .secondary-light', landing)
        .forEach(boton => boton.addEventListener('click', () => mostrarArea('login')));

    // Tarjetas de servicios: información sin salir de la portada.
    // Se reutiliza el estilo de las ventanas ya existentes en B600.
    const informacionServicios = {
        cuentas: {
            titulo: 'Cuentas B600',
            descripcion: 'Consultá tu saldo y tus movimientos desde un mismo lugar. En esta demostración podés explorar cómo se organiza la información de tu cuenta.'
        },
        tarjetas: {
            titulo: 'Tarjetas B600',
            descripcion: 'La propuesta de B600 busca que tus compras sean fáciles de consultar y controlar. Esta sección es informativa y no permite gestionar tarjetas reales.'
        },
        ahorro: {
            titulo: 'Ahorro B600',
            descripcion: 'Definí metas y seguí tus avances. En el área personal de demostración podés visitar la sección Objetivos y probar sus funciones.'
        },
        financiacion: {
            titulo: 'Financiación B600',
            descripcion: 'Conocé la propuesta de financiación de B600. Este proyecto académico no tramita solicitudes ni ofrece productos bancarios reales.'
        }
    };

    const ventanaServicio = document.createElement('div');
    ventanaServicio.className = 'modal-backdrop';
    ventanaServicio.hidden = true;
    ventanaServicio.innerHTML = `
         <section class="action-modal" role="dialog" aria-modal="true"
                  aria-labelledby="titulo-servicio" aria-describedby="descripcion-servicio">
             <header>
                 <span>PRODUCTOS B600</span>
                 <button type="button" aria-label="Cerrar información">×</button>
             </header>
             <h2 id="titulo-servicio"></h2>
             <p id="descripcion-servicio"></p>
             <footer>
                 <button type="button">Cerrar</button>
                 <button type="button" class="primary">Acceder a mi banco</button>
             </footer>
         </section>
     `;
    app.append(ventanaServicio);

    const cerrarServicioBoton = $('.action-modal header button', ventanaServicio);
    const cerrarServicioFooter = $('.action-modal footer button:first-child', ventanaServicio);
    const accederServicioBoton = $('.action-modal footer .primary', ventanaServicio);
    const botonesServicio = [cerrarServicioBoton, cerrarServicioFooter, accederServicioBoton];
    let botonServicioAnterior = null;

    const cerrarServicio = (devolverFoco = true) => {
        if (ventanaServicio.hidden) return;
        ventanaServicio.hidden = true;
        if (devolverFoco) botonServicioAnterior?.focus();
    };

    const abrirServicio = (tipo, boton) => {
        const info = informacionServicios[tipo];
        if (!info) return;
        $('#titulo-servicio', ventanaServicio).textContent = info.titulo;
        $('#descripcion-servicio', ventanaServicio).textContent = info.descripcion;
        botonServicioAnterior = boton;
        ventanaServicio.hidden = false;
        cerrarServicioBoton.focus();
    };

    $$('.service-card', landing).forEach(tarjeta => {
        const flecha = $('button', tarjeta);
        flecha.type = 'button';
        flecha.addEventListener('click', e => {
            e.stopPropagation();
            abrirServicio(tarjeta.id, flecha);
        });
        // También se puede pulsar sobre el resto de la tarjeta con el ratón.
        tarjeta.addEventListener('click', () => abrirServicio(tarjeta.id, flecha));
    });

    cerrarServicioBoton.addEventListener('click', () => cerrarServicio());
    cerrarServicioFooter.addEventListener('click', () => cerrarServicio());
    accederServicioBoton.addEventListener('click', () => {
        cerrarServicio(false);
        mostrarArea('login');
        $('input[autocomplete="username"]', acceso).focus();
    });
    ventanaServicio.addEventListener('mousedown', e => {
        if (e.target === ventanaServicio) cerrarServicio();
    });
    document.addEventListener('keydown', e => {
        if (ventanaServicio.hidden) return;
        if (e.key === 'Escape') {
            e.preventDefault();
            cerrarServicio();
        } else if (e.key === 'Tab') {
            // Mantener el foco dentro de la ventana mientras esté abierta.
            const primero = botonesServicio[0];
            const ultimo = botonesServicio[botonesServicio.length - 1];
            if (e.shiftKey && document.activeElement === primero) {
                e.preventDefault();
                ultimo.focus();
            } else if (!e.shiftKey && document.activeElement === ultimo) {
                e.preventDefault();
                primero.focus();
            }
        }
    });

    $('.login-back', acceso).addEventListener('click', () => mostrarArea('landing'));
    $$('.logo', acceso).forEach(boton => boton.addEventListener('click', () => mostrarArea('landing')));
    $$('.logo', landing).forEach(boton => boton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' })));
    $('.logo', menuCliente).addEventListener('click', () => mostrarArea('landing'));
    $('.side-bottom > button:nth-of-type(2)', menuCliente).addEventListener('click', () => mostrarArea('landing'));

    // Acceso ficticio: mismos valores precargados y validación del prototipo original.
    const clave = $('input[autocomplete="current-password"]', acceso);
    const botonOjo = $('button[aria-label="Mostrar clave"]', acceso);
    botonOjo.addEventListener('click', () => {
        const visible = clave.type === 'text';
        clave.type = visible ? 'password' : 'text';
        botonOjo.setAttribute('aria-label', visible ? 'Mostrar clave' : 'Ocultar clave');
    });
    $('.login-card', acceso).addEventListener('submit', event => {
        event.preventDefault();
        const documento = $('input[autocomplete="username"]', acceso).value.trim();
        if (!documento || !clave.value.trim()) {
            let error = $('.login-error', acceso);
            if (!error) {
                error = document.createElement('p');
                error.className = 'login-error';
                $('.login-submit', acceso).before(error);
            }
            error.textContent = 'Completa tu documento y tu clave para continuar.';
            return;
        }
        mostrarArea('dashboard');
    });

    // Secciones originales del dashboard.
    const paginas = ['Resumen', 'Movimientos', 'Análisis', 'Objetivos', 'Avisos', 'Ayuda y soporte'];
    const mostrarPagina = nombre => {
        if (!paginas.includes(nombre)) return;
        $$('.banca-pagina', cliente).forEach(panel => {
            panel.hidden = panel.dataset.page !== nombre;
        });
        titulo.textContent = nombre;
        $$('.sidebar nav button, .side-bottom > button', menuCliente).forEach(boton => {
            boton.classList.toggle('active', boton.textContent.trim() === nombre);
        });
        cerrarMenuCliente();
        window.scrollTo(0, 0);
    };
    $$('.sidebar nav button', cliente).forEach(boton => {
        boton.addEventListener('click', () => mostrarPagina(boton.textContent.trim()));
    });
    $('.side-bottom > button:first-of-type', cliente).addEventListener('click', () => mostrarPagina('Ayuda y soporte'));
    $$('.transactions-card .card-head button', cliente).forEach(b => b.addEventListener('click', () => mostrarPagina('Movimientos')));
    $$('.spending-card .card-head button', cliente).forEach(b => b.addEventListener('click', () => mostrarPagina('Análisis')));
    $$('.goals-card .card-head button', cliente).forEach(b => b.addEventListener('click', () => mostrarPagina('Objetivos')));

    // Avisos en la campana de la cabecera.
    const botonNotificaciones = $('.notification', cliente);
    const panelNotificaciones = $('#panel-notificaciones');
    botonNotificaciones.setAttribute('aria-expanded', 'false');
    botonNotificaciones.addEventListener('click', () => {
        panelNotificaciones.hidden = !panelNotificaciones.hidden;
        botonNotificaciones.setAttribute('aria-expanded', String(!panelNotificaciones.hidden));
    });
    $('#cerrar-notificaciones').addEventListener('click', () => {
        panelNotificaciones.hidden = true;
        botonNotificaciones.setAttribute('aria-expanded', 'false');
    });

    // Filtros en la página de Movimientos: búsqueda + Todos, Ingresos y Gastos.
    const panelMovimientos = $('#panel-Movimientos');
    const tabsMovimientos = $$('.movement-tabs button', panelMovimientos);
    const buscadorMovimientos = $('.filters input', panelMovimientos);
    const filasMovimientos = $$('.transaction-table .table-row', panelMovimientos);
    const avisoVacio = $('.transaction-table .empty', panelMovimientos) || (() => {
        const p = document.createElement('p');
        p.className = 'empty';
        p.textContent = 'No hay movimientos que coincidan con tu búsqueda.';
        $('.transaction-table', panelMovimientos).append(p);
        return p;
    })();
    let filtroMovimientos = 'Todos';
    const filtrarMovimientos = () => {
        const q = buscadorMovimientos.value.trim().toLocaleLowerCase('es');
        let visibles = 0;
        filasMovimientos.forEach(fila => {
            const descripcion = fila.textContent.toLocaleLowerCase('es');
            const importe = $('b', fila)?.textContent.trim() || '';
            const tipo = importe.startsWith('+') ? 'Ingresos' : 'Gastos';
            const mostrar = descripcion.includes(q) && (filtroMovimientos === 'Todos' || filtroMovimientos === tipo);
            fila.hidden = !mostrar;
            if (mostrar) visibles++;
        });
        avisoVacio.hidden = visibles !== 0;
    };
    avisoVacio.hidden = true;
    buscadorMovimientos.addEventListener('input', filtrarMovimientos);
    tabsMovimientos.forEach(boton => boton.addEventListener('click', () => {
        filtroMovimientos = boton.textContent.trim();
        tabsMovimientos.forEach(t => t.classList.toggle('active', t === boton));
        filtrarMovimientos();
    }));

    // Ayuda y soporte: buscador en preguntas frecuentes y acordeones.
    const panelAyuda = $('.banca-pagina[data-page="Ayuda y soporte"]');
    const buscadorAyuda = $('.help-search input', panelAyuda);
    const preguntas = $$('.faq-list article', panelAyuda);
    const contador = $('.list-heading span', panelAyuda);
    const avisoSinAyuda = document.createElement('div');
    avisoSinAyuda.className = 'help-empty';
    avisoSinAyuda.innerHTML = '<strong>No encontramos esa consulta</strong><p>Prueba con otra palabra o contacta con nuestro equipo.</p>';
    avisoSinAyuda.hidden = true;
    $('.faq-list', panelAyuda).append(avisoSinAyuda);
    preguntas.forEach((pregunta) => {
        const boton = $('button', pregunta);
        const respuesta = $('p', pregunta);
        boton.setAttribute('aria-expanded', String(!respuesta.hidden));
        boton.addEventListener('click', () => {
            const abrir = respuesta.hidden;
            preguntas.forEach(item => {
                item.classList.remove('open');
                $('p', item).hidden = true;
                $('button', item).setAttribute('aria-expanded', 'false');
            });
            if (abrir) {
                pregunta.classList.add('open');
                respuesta.hidden = false;
                boton.setAttribute('aria-expanded', 'true');
            }
        });
    });
    buscadorAyuda.addEventListener('input', () => {
        const q = buscadorAyuda.value.toLocaleLowerCase('es').trim();
        let visibles = 0;
        preguntas.forEach(p => {
            const mostrar = p.textContent.toLocaleLowerCase('es').includes(q);
            p.hidden = !mostrar;
            if (mostrar) visibles++;
        });
        contador.textContent = `${visibles} resultados`;
        avisoSinAyuda.hidden = visibles !== 0;
    });
    $('.help-contact .primary', panelAyuda).addEventListener('click', () => {
        let aviso = $('.contact-notice', panelAyuda);
        if (!aviso) {
            aviso = document.createElement('div');
            aviso.className = 'contact-notice';
            $('.help-contact', panelAyuda).append(aviso);
        }
        aviso.textContent = 'Te hemos añadido a la cola. Un agente te atenderá en breve.';
    });

    // Operaciones simuladas: transferir, nuevo objetivo, añadir dinero y crear aviso.
    const modales = $$('[data-modal]');
    const textosExito = {
        transfer: 'Transferencia simulada correctamente.',
        goal: 'Tu nuevo objetivo se ha creado correctamente.',
        money: 'La aportación se ha añadido a tu objetivo.',
        alert: 'Tu aviso de gasto ya está activo.'
    };
    let modalActivo = null;
    const cerrarModal = () => {
        if (modalActivo) modalActivo.hidden = true;
        modalActivo = null;
    };
    const abrirModal = tipo => {
        cerrarModal();
        modalActivo = $(`[data-modal="${tipo}"]`);
        if (!modalActivo) return;
        $('form', modalActivo).reset();
        modalActivo.hidden = false;
        $('input, select', modalActivo)?.focus();
    };
    const enlazar = (selector, tipo, raiz = cliente) => $$(selector, raiz)
        .forEach(boton => boton.addEventListener('click', () => abrirModal(tipo)));
    enlazar('#panel-Resumen .welcome-row .primary, #panel-Movimientos .page-title .primary', 'transfer');
    enlazar('#panel-Objetivos .page-title .primary', 'goal');
    enlazar('#panel-Objetivos .goal-content button', 'money');
    enlazar('#panel-Avisos .page-title .primary, #panel-Avisos .alert-settings button', 'alert');
    modales.forEach(modal => {
        $('.action-modal header > button', modal).addEventListener('click', cerrarModal);
        $('.action-modal footer > button:first-child', modal).addEventListener('click', cerrarModal);
        modal.addEventListener('mousedown', e => {
            if (e.target === modal) cerrarModal();
        });
        $('form', modal).addEventListener('submit', e => {
            e.preventDefault();
            if (!e.currentTarget.reportValidity()) return;
            const tipo = modal.dataset.modal;
            cerrarModal();
            $('#texto-operacion').textContent = textosExito[tipo];
            toast.hidden = false;
            window.clearTimeout(temporizadorToast);
            temporizadorToast = window.setTimeout(() => { toast.hidden = true; }, 3200);
        });
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') { cerrarModal(); cerrarMenuCliente(); }
    });


    // Guardo la información de los tres avisos.
    const datosAvisos = [
        ['Límite de restauración', 'Has gastado 82 € de tu límite mensual de 100 €. Te quedan 18 € disponibles.', 'Configurar aviso', 'alert'],
        ['Objetivo mensual cumplido', '¡Enhorabuena! Has ahorrado los 250 € previstos para tus objetivos de junio.', 'Ver objetivos', 'Objetivos'],
        ['Suscripción detectada', 'La suscripción Fibra & Móvil se renovó por 49,90 €. El importe no ha cambiado.', 'Ver movimientos', 'Movimientos']
    ];

    // Creo una ventana para mostrar el detalle del aviso.
    const detalleAviso = document.createElement('div');
    detalleAviso.className = 'modal-backdrop';
    detalleAviso.hidden = true;

    // Añado el contenido y los botones de la ventana.
    detalleAviso.innerHTML = `
    <section class="action-modal" role="dialog" aria-modal="true" aria-labelledby="titulo-aviso">
        <header>
            <strong>Detalle del aviso</strong>
            <button type="button" class="cerrar-detalle" aria-label="Cerrar">×</button>
        </header>
        <h2 id="titulo-aviso"></h2>
        <p id="texto-aviso"></p>
        <footer>
            <button type="button" class="cerrar-detalle">Cerrar</button>
            <button type="button" class="primary" id="accion-aviso"></button>
        </footer>
    </section>`;


    // Incorporo la ventana a la página.
    app.append(detalleAviso);

    let avisoActual;
    let botonAnterior;

    // Función para cerrar la ventana y devolver el foco al botón.
    const cerrarDetalleAviso = () => {
        detalleAviso.hidden = true;
        botonAnterior?.focus();
    };

    // Recorro los tres avisos y añado el evento de clic a cada flecha.
    $$('#panel-Avisos .alert-card > button', cliente).forEach((boton, indice) => {
        const datos = datosAvisos[indice];
        if (!datos) return;

        boton.setAttribute('aria-label', `Ver detalle: ${datos[0]}`);

        boton.addEventListener('click', () => {
            avisoActual = datos;
            botonAnterior = boton;

            // Muestro la información del aviso seleccionado.
            $('#titulo-aviso', detalleAviso).textContent = datos[0];
            $('#texto-aviso', detalleAviso).textContent = datos[1];
            $('#accion-aviso', detalleAviso).textContent = datos[2];

            detalleAviso.hidden = false;
            $('.cerrar-detalle', detalleAviso).focus();
        });
    });

    // Permito cerrar la ventana con los botones de cerrar.
    $$('.cerrar-detalle', detalleAviso).forEach(boton => {
        boton.addEventListener('click', cerrarDetalleAviso);
    });

    // Según el aviso, abro su configuración o llevo a otra sección.
    $('#accion-aviso', detalleAviso).addEventListener('click', () => {
        detalleAviso.hidden = true;

        if (avisoActual[3] === 'alert') {
            abrirModal('alert');
            $('#limite-aviso').value = '100';
        } else {
            mostrarPagina(avisoActual[3]);
        }
    });

    // Cierro la ventana si hago clic fuera de ella.
    detalleAviso.addEventListener('click', evento => {
        if (evento.target === detalleAviso) cerrarDetalleAviso();
    });

    // También puedo cerrar la ventana con la tecla Escape.
    detalleAviso.addEventListener('keydown', evento => {
        if (evento.key === 'Escape') cerrarDetalleAviso();
    });

})();

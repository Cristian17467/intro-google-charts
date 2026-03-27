import { DatosGrafica } from './datos.js';
import { OpcionesGrafica } from './opciones.js';

class GestorGrafica {
  constructor(idContenedor, idSlider, idTextoSlider) {
    this.idContenedor = idContenedor;
    this.slider = document.getElementById(idSlider);
    this.textoSlider = document.getElementById(idTextoSlider);
    
    this.panelDetalles = document.getElementById('panel_detalles');
    this.textoDetalles = document.getElementById('texto_detalles');

    this.misDatos = new DatosGrafica();
    this.misOpciones = new OpcionesGrafica();
    this.chart = null; 

    const valorInicial = parseInt(this.slider.value);
    this.misDatos.generarDatosAleatorios(valorInicial);

    const iconoGrafica = "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>📈</text></svg>";
    this.establecerFavicon(iconoGrafica);
  }

  establecerFavicon(urlImagen) {
    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
    }
    link.href = urlImagen;
  }

  iniciar() {
    // Configurar Navegación SPA (Menú Funcional Restaurado)
    this.configurarMenu();

    google.charts.load('current', { packages: ['corechart', 'bar'] });
    google.charts.setOnLoadCallback(() => {
      this.dibujarGrafica();
      this.configurarEventos();
    });
  }

  configurarMenu() {
    const botonesMenu = document.querySelectorAll('.menu-btn');
    const secciones = document.querySelectorAll('.view-section');

    botonesMenu.forEach(boton => {
        boton.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remueve clase activa de todos
            botonesMenu.forEach(b => b.classList.remove('active-link'));
            // Agrega clase activa al clicado
            boton.classList.add('active-link');
            
            // Oculta todas las secciones
            secciones.forEach(sec => sec.classList.add('d-none'));
            
            // Muestra la sección deseada
            const targetId = boton.getAttribute('data-target');
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.classList.remove('d-none');
                
                // Si vuelve a la pestaña de inicio, redibuja la gráfica para evitar errores de renderizado
                if (targetId === 'seccion-inicio' && this.chart) {
                    this.dibujarGrafica();
                }
            }
        });
    });
  }

  configurarEventos() {
    this.slider.addEventListener('input', (evento) => {
      const nuevaCantidad = parseInt(evento.target.value);
      this.textoSlider.textContent = nuevaCantidad;
      
      this.textoSlider.classList.remove('pulse-interaction');
      void this.textoSlider.offsetWidth; 
      this.textoSlider.classList.add('pulse-interaction');
      
      this.ocultarDetalles(); 
      this.misDatos.generarDatosAleatorios(nuevaCantidad);
      this.dibujarGrafica();
    });

    window.addEventListener('resize', () => {
        if(this.chart) this.dibujarGrafica();
    });
  }

  actualizarPanelResumen() {
      const stats = this.misDatos.obtenerEstadisticas();

      // Actualizar Tarjeta Motivación
      document.getElementById('res-mot-prom').textContent = stats.motPromedio;
      document.getElementById('res-mot-desc').innerHTML = `Pico: ${stats.motMax} a las ${stats.horaPicoMot} | Mín: ${stats.motMin}`;

      // Actualizar Tarjeta Energía
      document.getElementById('res-ene-prom').textContent = stats.enePromedio;
      document.getElementById('res-ene-desc').innerHTML = `Pico: ${stats.eneMax} a las ${stats.horaPicoEne} | Mín: ${stats.eneMin}`;

      // Actualizar Tarjeta Rendimiento
      document.getElementById('res-prod-prom').textContent = stats.rendimientoGlobal;
      document.getElementById('res-prod-desc').innerHTML = `Basado en ${stats.totalMediciones} mediciones dinámicas`;
  }

  dibujarGrafica() {
    const dataTable = new google.visualization.DataTable();
    dataTable.addColumn('string', 'Time of Day');
    dataTable.addColumn('number', 'Motivation Level');
    dataTable.addColumn('number', 'Energy Level');
    
    const filasArray = this.misDatos.obtenerFilas();
    if(filasArray.length === 0) return; 

    dataTable.addRows(filasArray);

    if (!this.chart) {
        this.chart = new google.visualization.ColumnChart(
            document.getElementById(this.idContenedor)
        );

        google.visualization.events.addListener(this.chart, 'select', () => {
            this.manejarSeleccion(dataTable);
        });
    }
    
    this.chart.draw(dataTable, this.misOpciones.obtenerConfiguracion());
    
    // Al finalizar de dibujar, actualizamos los datos del resumen
    this.actualizarPanelResumen();
  }

  manejarSeleccion(dataTable) {
    const seleccion = this.chart.getSelection();

    if (seleccion.length > 0) {
        const fila = seleccion[0].row;
        const columna = seleccion[0].column; 

        if (fila !== null && columna !== null) {
            const horaFormateada = dataTable.getFormattedValue(fila, 0);
            const nombreSerie = dataTable.getColumnLabel(columna);
            const valorExacto = dataTable.getValue(fila, columna);
            const colorTexto = columna === 1 ? '#0047ab' : '#c0392b';

            this.textoDetalles.innerHTML = `
                A las <strong>${horaFormateada}</strong>, tu nivel de 
                <span class="fw-bold" style="color: ${colorTexto};">${nombreSerie}</span> 
                fue de <strong>${valorExacto}</strong> sobre 10.
            `;
            
            this.panelDetalles.classList.remove('d-none');
        } else {
            this.ocultarDetalles();
        }
    } else {
        this.ocultarDetalles();
    }
  }

  ocultarDetalles() {
    this.panelDetalles.classList.add('d-none');
  }
}

const miGraficaApp = new GestorGrafica('chart_div', 'puntosSlider', 'valorSlider');
miGraficaApp.iniciar();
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

    // Generamos los datos iniciales
    const valorInicial = parseInt(this.slider.value);
    this.misDatos.generarDatosAleatorios(valorInicial);

    // Favicon Dinámico Premium (Mantenido)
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
    // Cargar paquetes de Google Charts
    google.charts.load('current', { packages: ['corechart', 'bar'] });
    
    // Callback al cargar
    google.charts.setOnLoadCallback(() => {
      this.dibujarGrafica();
      this.configurarEventos();
    });
  }

  configurarEventos() {
    this.slider.addEventListener('input', (evento) => {
      const nuevaCantidad = parseInt(evento.target.value);
      this.textoSlider.textContent = nuevaCantidad;
      
      // --- INTERACCIÓN DE PULSO DE LUZ PREMIUM ---
      // Removemos y agregamos la clase para reiniciar la animación
      this.textoSlider.classList.remove('pulse-interaction');
      void this.textoSlider.offsetWidth; // Forzar reflujo de layout
      this.textoSlider.classList.add('pulse-interaction');
      
      this.ocultarDetalles(); 
      this.misDatos.generarDatosAleatorios(nuevaCantidad);
      this.dibujarGrafica();
    });

    // Gráfica responsiva
    window.addEventListener('resize', () => {
        if(this.chart) this.dibujarGrafica();
    });
  }

  dibujarGrafica() {
    const dataTable = new google.visualization.DataTable();
    dataTable.addColumn('string', 'Time of Day');
    dataTable.addColumn('number', 'Motivation Level');
    dataTable.addColumn('number', 'Energy Level');
    
    const filasArray = this.misDatos.obtenerFilas();
    if(filasArray.length === 0) return; // Evitar error si no hay filas

    dataTable.addRows(filasArray);

    if (!this.chart) {
        this.chart = new google.visualization.ColumnChart(
            document.getElementById(this.idContenedor)
        );

        // Interactividad al hacer clic
        google.visualization.events.addListener(this.chart, 'select', () => {
            this.manejarSeleccion(dataTable);
        });
    }
    
    // Dibujar con las opciones premium MANTENIDAS
    this.chart.draw(dataTable, this.misOpciones.obtenerConfiguracion());
  }

  manejarSeleccion(dataTable) {
    const seleccion = this.chart.getSelection();

    if (seleccion.length > 0) {
        const fila = seleccion[0].row;
        const columna = seleccion[0].column; // 1 para Motivación, 2 para Energía

        if (fila !== null && columna !== null) {
            const horaFormateada = dataTable.getFormattedValue(fila, 0);
            const nombreSerie = dataTable.getColumnLabel(columna);
            const valorExacto = dataTable.getValue(fila, columna);

            // Cambiamos el color del texto dependiendo de la columna seleccionada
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

// Ejecución
const miGraficaApp = new GestorGrafica('chart_div', 'puntosSlider', 'valorSlider');
miGraficaApp.iniciar();
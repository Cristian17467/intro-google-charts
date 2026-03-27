// Archivo: main.js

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

    // === INYECCIÓN DINÁMICA DEL FAVICON ===
    // Usamos un icono SVG generado por texto (o puedes poner './assest/img/mi-icono.png')
    const iconoGrafica = "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>📊</text></svg>";
    this.establecerFavicon(iconoGrafica);
  }

  // === NUEVO MÉTODO: GESTIONA EL FAVICON ===
  establecerFavicon(urlImagen) {
    // 1. Buscamos si ya hay una etiqueta de favicon en el HTML
    let link = document.querySelector("link[rel~='icon']");
    
    // 2. Si no existe, creamos la etiqueta <link> desde cero
    if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        // La inyectamos en el <head> del documento
        document.head.appendChild(link);
    }
    
    // 3. Le asignamos la ruta de la imagen
    link.href = urlImagen;
  }

  iniciar() {
    google.charts.load('current', { packages: ['corechart', 'bar'] });
    
    google.charts.setOnLoadCallback(() => {
      this.dibujarGrafica();
      this.configurarEventos();
    });
  }

  configurarEventos() {
    this.slider.addEventListener('input', (evento) => {
      const nuevaCantidad = parseInt(evento.target.value);
      this.textoSlider.textContent = nuevaCantidad;
      
      this.ocultarDetalles(); 
      
      this.misDatos.generarDatosAleatorios(nuevaCantidad);
      this.dibujarGrafica();
    });
  }

  dibujarGrafica() {
    const dataTable = new google.visualization.DataTable();
    dataTable.addColumn('timeofday', 'Time of Day');
    dataTable.addColumn('number', 'Motivation Level');
    dataTable.addColumn('number', 'Energy Level');
    dataTable.addRows(this.misDatos.obtenerFilas());

    if (!this.chart) {
        this.chart = new google.visualization.ColumnChart(
            document.getElementById(this.idContenedor)
        );

        google.visualization.events.addListener(this.chart, 'select', () => {
            this.manejarSeleccion(dataTable);
        });
    }
    
    this.chart.draw(dataTable, this.misOpciones.obtenerConfiguracion());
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

            this.textoDetalles.innerHTML = `
                A las <strong>${horaFormateada}</strong>, tu nivel de 
                <span class="fw-bold text-primary">${nombreSerie}</span> 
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

// === EJECUCIÓN ===
const miGraficaApp = new GestorGrafica('chart_div', 'puntosSlider', 'valorSlider');
miGraficaApp.iniciar();
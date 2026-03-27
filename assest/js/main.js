// Archivo: main.js

import { DatosGrafica } from './datos.js';
import { OpcionesGrafica } from './opciones.js';

class GestorGrafica {
  constructor(idContenedor, idSlider, idTextoSlider) {
    this.idContenedor = idContenedor;
    this.slider = document.getElementById(idSlider);
    this.textoSlider = document.getElementById(idTextoSlider);
    
    // Referencias a los nuevos elementos HTML para mostrar detalles
    this.panelDetalles = document.getElementById('panel_detalles');
    this.textoDetalles = document.getElementById('texto_detalles');

    this.misDatos = new DatosGrafica();
    this.misOpciones = new OpcionesGrafica();
    
    // Guardaremos la instancia de la gráfica aquí
    this.chart = null; 

    const valorInicial = parseInt(this.slider.value);
    this.misDatos.generarDatosAleatorios(valorInicial);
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
      
      // Al cambiar los datos, ocultamos el panel de detalles anterior
      this.ocultarDetalles(); 
      
      this.misDatos.generarDatosAleatorios(nuevaCantidad);
      this.dibujarGrafica();
    });
  }

  dibujarGrafica() {
    // Creamos la tabla de datos pero necesitamos el DataTable original para leer la info después
    const dataTable = new google.visualization.DataTable();
    dataTable.addColumn('timeofday', 'Time of Day');
    dataTable.addColumn('number', 'Motivation Level');
    dataTable.addColumn('number', 'Energy Level');
    dataTable.addRows(this.misDatos.obtenerFilas());

    // Instanciamos la gráfica y la guardamos en la clase si no existe
    if (!this.chart) {
        this.chart = new google.visualization.ColumnChart(
            document.getElementById(this.idContenedor)
        );

        // --- EL SECRETO DE LA INTERACTIVIDAD ---
        // Agregamos el escuchador de eventos una sola vez al instanciar la gráfica
        google.visualization.events.addListener(this.chart, 'select', () => {
            // Llamamos a nuestro método manejador pasándole la tabla de datos
            this.manejarSeleccion(dataTable);
        });
    }
    
    // Dibujamos
    this.chart.draw(dataTable, this.misOpciones.obtenerConfiguracion());
  }

  // === NUEVO MÉTODO MANEJADOR DE INTERACTIVIDAD ===
  manejarSeleccion(dataTable) {
    // 1. Le pedimos a la gráfica qué barras están seleccionadas
    const seleccion = this.chart.getSelection();

    // 2. Verificamos si hay algo seleccionado
    if (seleccion.length > 0) {
        // Obtenemos la fila y columna seleccionada (usualmente solo una a la vez)
        const fila = seleccion[0].row;
        const columna = seleccion[0].column; // 1 para Motivación, 2 para Energía

        // Por seguridad, verificamos que no sea nulo (a veces se hace clic en los ejes)
        if (fila !== null && columna !== null) {
            // 3. Leemos la información directamente del DataTable original
            
            // Obtenemos la hora formateada (columna 0)
            const horaFormateada = dataTable.getFormattedValue(fila, 0);
            
            // Obtenemos el nombre de la serie (Motivación o Energía)
            const nombreSerie = dataTable.getColumnLabel(columna);
            
            // Obtenemos el valor numérico exacto
            const valorExacto = dataTable.getValue(fila, columna);

            // 4. Actualizamos el HTML para mostrar la info
            this.textoDetalles.innerHTML = `
                A las <strong>${horaFormateada}</strong>, tu nivel de 
                <span class="fw-bold text-primary">${nombreSerie}</span> 
                fue de <strong>${valorExacto}</strong> sobre 10.
            `;
            
            // Mostramos el panel quitando la clase d-none de Bootstrap
            this.panelDetalles.classList.remove('d-none');
        } else {
            // Si el clic fue inválido, ocultamos
            this.ocultarDetalles();
        }
    } else {
        // Si el usuario hizo clic fuera de las barras (deseleccionó), ocultamos el panel
        this.ocultarDetalles();
    }
  }

  // Pequeña función auxiliar para ocultar el panel
  ocultarDetalles() {
    this.panelDetalles.classList.add('d-none');
  }
}

// === EJECUCIÓN ===
const miGraficaApp = new GestorGrafica('chart_div', 'puntosSlider', 'valorSlider');
miGraficaApp.iniciar();
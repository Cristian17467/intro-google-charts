// Archivo: main.js

import { DatosGrafica } from './datos.js';
import { OpcionesGrafica } from './opciones.js';

class GestorGrafica {
  // Ahora el constructor recibe también los IDs del slider
  constructor(idContenedor, idSlider, idTextoSlider) {
    this.idContenedor = idContenedor;
    this.slider = document.getElementById(idSlider);
    this.textoSlider = document.getElementById(idTextoSlider);
    
    this.misDatos = new DatosGrafica();
    this.misOpciones = new OpcionesGrafica();

    // Generamos los datos iniciales basándonos en el valor en el que arranque el slider (ej: 10)
    const valorInicial = parseInt(this.slider.value);
    this.misDatos.generarDatosAleatorios(valorInicial);
  }

  iniciar() {
    google.charts.load('current', { packages: ['corechart', 'bar'] });
    
    google.charts.setOnLoadCallback(() => {
      // 1. Dibujamos por primera vez
      this.dibujarGrafica();
      // 2. Activamos el "oído" del programa para cuando el usuario mueva el slider
      this.configurarEventos();
    });
  }

  configurarEventos() {
    // El evento 'input' se dispara en tiempo real mientras arrastras el control
    this.slider.addEventListener('input', (evento) => {
      const nuevaCantidad = parseInt(evento.target.value);
      
      // Actualizamos el numerito visual en el HTML
      this.textoSlider.textContent = nuevaCantidad;
      
      // Le pedimos a la clase de Datos que genere nuevos números
      this.misDatos.generarDatosAleatorios(nuevaCantidad);
      
      // Volvemos a pintar la gráfica
      this.dibujarGrafica();
    });
  }

  dibujarGrafica() {
    const data = new google.visualization.DataTable();
    data.addColumn('timeofday', 'Time of Day');
    data.addColumn('number', 'Motivation Level');
    data.addColumn('number', 'Energy Level');

    data.addRows(this.misDatos.obtenerFilas());

    const chart = new google.visualization.ColumnChart(
      document.getElementById(this.idContenedor)
    );
    
    chart.draw(data, this.misOpciones.obtenerConfiguracion());
  }
}

// === EJECUCIÓN DEL PROGRAMA ===
// Le pasamos los IDs correctos: el contenedor, el slider y el texto que muestra el número
const miGraficaApp = new GestorGrafica('chart_div', 'puntosSlider', 'valorSlider');

miGraficaApp.iniciar();
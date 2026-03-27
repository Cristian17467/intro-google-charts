// Archivo: graficar.js

// 1. Importamos nuestros datos y opciones desde los otros módulos
import { datosGrafica } from './datos.js';
import { opcionesGrafica } from './opciones.js';

// 2. Cargamos la librería de Google Charts
google.charts.load('current', { packages: ['corechart', 'bar'] });
google.charts.setOnLoadCallback(drawTrendlines);

// 3. Función principal para dibujar
function drawTrendlines() {
  var data = new google.visualization.DataTable();
  
  // Definimos las columnas
  data.addColumn('timeofday', 'Time of Day');
  data.addColumn('number', 'Motivation Level');
  data.addColumn('number', 'Energy Level');

  // Usamos los datos importados
  data.addRows(datosGrafica);

  // Seleccionamos el contenedor en el HTML
  var chart = new google.visualization.ColumnChart(
    document.getElementById('chart_div')
  );
  
  // Dibujamos la gráfica usando las opciones importadas
  chart.draw(data, opcionesGrafica);
}
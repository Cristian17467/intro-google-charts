// Archivo: Opciones.js

export class OpcionesGrafica {
  constructor() {
    this.configuracion = {
      title: '', 
      legend: { position: 'none' },
      /* Le decimos a Google Charts que el fondo sea transparente */
      backgroundColor: 'transparent',
      trendlines: {
        0: { type: 'linear', lineWidth: 5, opacity: 0.3 },
        1: { type: 'exponential', lineWidth: 10, opacity: 0.3 },
      },
      hAxis: {
        title: '', 
        format: 'h:mm a',
        viewWindow: { min: [7, 30, 0], max: [18, 0, 0] }, 
        gridlines: { count: -1 } 
      },
      vAxis: {
        title: 'Rating (scale of 1-10)', 
        viewWindow: { min: 0, max: 10 }
      },
      animation: { duration: 500, easing: 'out' },
      
      /* Reducimos el 'height' a 70% para que el eje X respire y no tape "Time of Day" */
      chartArea: { width: '85%', height: '70%', top: 20 } 
    };
  }

  obtenerConfiguracion() {
    return this.configuracion;
  }
}
export class OpcionesGrafica {
  constructor() {
    this.configuracion = {
      title: null, 
      legend: { position: 'none' },
      backgroundColor: 'transparent',
      colors: ['#0047ab', '#c0392b'], // Azul y Rojo premium
      trendlines: {
        0: { type: 'linear', lineWidth: 4, opacity: 0.4 },
        1: { type: 'exponential', lineWidth: 4, opacity: 0.4 },
      },
      hAxis: {
        title: null, 
        format: 'h:mm a',
        textStyle: { color: '#e0e0e0', fontSize: 12 },
        gridlines: { color: 'transparent' },
        baselineColor: 'rgba(255, 255, 255, 0.2)'
      },
      vAxis: {
        title: 'Rating (scale of 1-10)', 
        titleTextStyle: { color: '#a0a0a0', italic: true },
        textStyle: { color: '#e0e0e0' },
        gridlines: { color: 'rgba(255, 255, 255, 0.05)' },
        viewWindow: { min: 0, max: 10 }
      },
      animation: { duration: 600, easing: 'out' },
      // Hacemos que la gráfica ocupe casi todo el alto (80%) para que no se vea aplastada
      chartArea: { width: '85%', height: '80%', top: 20 } 
    };
  }

  obtenerConfiguracion() {
    return this.configuracion;
  }
}
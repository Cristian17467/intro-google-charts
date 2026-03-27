export class OpcionesGrafica {
  constructor() {
    this.configuracion = {
      title: null, 
      legend: { position: 'none' }, // Ocultamos la de Google porque hicimos la nuestra
      backgroundColor: 'transparent',
      colors: ['#0047ab', '#c0392b'], // Azul oscuro y Rojo granate
      trendlines: {
        0: { type: 'linear', lineWidth: 3, opacity: 0.5 },
        1: { type: 'exponential', lineWidth: 3, opacity: 0.5 },
      },
      hAxis: {
        title: null, 
        format: 'h:mm a',
        textStyle: { color: 'rgba(255, 255, 255, 0.7)', fontSize: 11, fontName: 'Montserrat' },
        gridlines: { color: 'transparent' },
        baselineColor: 'rgba(255, 255, 255, 0.2)'
      },
      vAxis: {
        title: 'Rating (scale of 1-10)', 
        titleTextStyle: { color: 'rgba(255, 255, 255, 0.5)', italic: true, fontName: 'Montserrat' },
        textStyle: { color: 'rgba(255, 255, 255, 0.7)', fontName: 'Montserrat' },
        gridlines: { color: 'rgba(255, 255, 255, 0.05)' },
        viewWindow: { min: 0, max: 10 }
      },
      animation: { duration: 800, easing: 'out' },
      
      // EL SECRETO DE LA ALTURA: 
      // top: 20 le da altura arriba. bottom: 40 asegura que las horas no se corten.
      chartArea: { width: '85%', height: '75%', top: 20, bottom: 40 } 
    };
  }

  obtenerConfiguracion() {
    return this.configuracion;
  }
}
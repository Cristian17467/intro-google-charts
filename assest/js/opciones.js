export class OpcionesGrafica {
  constructor() {
    // Configuración premium MANTENIDA
    this.configuracion = {
      title: null, 
      legend: { position: 'none' }, // Ocultamos la de Google porque hicimos la nuestra personalizada
      backgroundColor: 'transparent',
      colors: ['#0047ab', '#c0392b'], // Azul profundo y Rojo granate
      trendlines: {
        0: { type: 'linear', lineWidth: 3, opacity: 0.5 },
        1: { type: 'exponential', lineWidth: 3, opacity: 0.5 },
      },
      hAxis: {
        title: null, 
        textStyle: { color: '#e6c88a', fontSize: 13, fontName: 'Cinzel', bold: true },
        gridlines: { color: 'transparent' },
        baselineColor: 'rgba(255, 255, 255, 0.2)'
      },
      vAxis: {
        title: 'RATING (SCALE OF 1-10)', 
        titleTextStyle: { 
          color: '#e6c88a',         
          fontName: 'Cinzel',  
          fontSize: 16,             
          bold: true,               
          italic: false             
        },
        textStyle: { color: '#e6c88a', fontSize: 13, fontName: 'Cinzel', bold: true },
        gridlines: { color: 'rgba(255, 255, 255, 0.05)' },
        viewWindow: { min: 0, max: 10 }
      },
      animation: { duration: 800, easing: 'out' },
      
      // Mantenemos la gráfica ALTA como solicitaste en el historial
      chartArea: { width: '85%', height: '75%', top: 20, bottom: 40 } 
    };
  }

  obtenerConfiguracion() {
    return this.configuracion;
  }
}
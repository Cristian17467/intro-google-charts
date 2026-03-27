export class OpcionesGrafica {
  constructor() {
    this.configuracion = {
      title: null, 
      legend: { position: 'none' }, 
      backgroundColor: 'transparent',
      colors: ['#0047ab', '#c0392b'], 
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
        titleTextStyle: { 
          color: '#e6c88a',         
          fontName: 'Cinzel',  
          fontSize: 18,             
          bold: true,               
          italic: false             
        },
        textStyle: { color: 'rgba(255, 255, 255, 0.7)', fontName: 'Montserrat' },
        gridlines: { color: 'rgba(255, 255, 255, 0.05)' },
        viewWindow: { min: 0, max: 10 }
      },
      animation: { duration: 800, easing: 'out' },
      chartArea: { width: '85%', height: '75%', top: 20, bottom: 40 } 
    };
  }

  obtenerConfiguracion() {
    return this.configuracion;
  }
}
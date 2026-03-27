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
        // ACÁ CAMBIAMOS LOS NÚMEROS DE LAS HORAS A COLOR ORO Y FUENTE CINZEL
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
        // ACÁ CAMBIAMOS LOS NÚMEROS DEL EJE Y (1-10) A COLOR ORO Y FUENTE CINZEL
        textStyle: { color: '#e6c88a', fontSize: 13, fontName: 'Cinzel', bold: true },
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
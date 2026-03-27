export class OpcionesGrafica {
  constructor() {
    this.configuracionBase = {
      title: null, 
      legend: { position: 'none' }, 
      backgroundColor: 'transparent',
      colors: ['#0047ab', '#c0392b'], 
      
      // LÍNEAS DE TENDENCIA (Visibles y traslúcidas en formato curva)
      trendlines: {
        0: { type: 'polynomial', degree: 2, color: '#0047ab', lineWidth: 3, opacity: 0.5, visibleInLegend: false }, // Curva Azul
        1: { type: 'polynomial', degree: 2, color: '#c0392b', lineWidth: 3, opacity: 0.5, visibleInLegend: false }, // Curva Roja
      },

      hAxis: {
        title: null, 
        format: 'h:mm a', // Obliga el formato bonito de am/pm en el eje inferior
        textStyle: { color: '#e6c88a', fontSize: 12, fontName: 'Montserrat', bold: true },
        gridlines: { color: 'transparent' },
        baselineColor: 'rgba(255, 255, 255, 0.2)',
        slantedText: true, 
        slantedTextAngle: 45 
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
      chartArea: { width: '85%', height: '70%', top: 20, bottom: 60 } 
    };
  }

  obtenerConfiguracion(cantidadMediciones) {
    let configFinal = { ...this.configuracionBase };
    
    // Evitar que se amontonen los textos dependiendo la cantidad generada
    if (cantidadMediciones > 12) {
        configFinal.hAxis.showTextEvery = Math.ceil(cantidadMediciones / 10);
    } else {
        configFinal.hAxis.showTextEvery = 1;
    }
    
    return configFinal;
  }
}
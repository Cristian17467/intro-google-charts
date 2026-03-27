export class DatosGrafica {
  constructor() {
    this.filas = [];
    this.estadisticas = {}; 
  }

  generarDatosAleatorios(cantidad) {
    this.filas = []; 
    const startTimeHours = 8.0;
    const dayRangeHours = 10.0;
    const noonTimeHours = 12.0; 
    
    const peakRatingMot = 9.3;  
    const peakRatingEne = 9.8;  
    const varianceMot = 10;     
    const varianceEne = 12;     

    let motMax = 0, motMin = 10, motSuma = 0;
    let eneMax = 0, eneMin = 10, eneSuma = 0;
    let horaPicoMot = "", horaPicoEne = "";

    for (let i = 0; i < cantidad; i++) {
      const progreso = cantidad > 1 ? i / (cantidad - 1) : 0;
      const currentHour = startTimeHours + progreso * dayRangeHours;
      
      // Convertir decimal a formato de array de tiempo de Google Charts [hora, minuto, segundo]
      let hours = Math.floor(currentHour);
      let minutes = Math.round((currentHour - hours) * 60);
      if (minutes === 60) { minutes = 0; hours++; }
      
      const timeOfDayValue = [hours, minutes, 0];
      const labelTime = this.formatHourToLabel(currentHour);

      const currentHourFractionFromNoon = (currentHour - noonTimeHours);
      
      let baseRatingMot = peakRatingMot * Math.exp(-(Math.pow(currentHourFractionFromNoon, 2)) / (2 * varianceMot));
      let baseRatingEne = peakRatingEne * Math.exp(-(Math.pow(currentHourFractionFromNoon, 2)) / (2 * varianceEne));

      const noiseMot = (Math.random() * 1.4) - 0.7; 
      const noiseEne = (Math.random() * 1.4) - 0.7;

      let motivacion = parseFloat(Math.max(0, Math.min(10, baseRatingMot + noiseMot)).toFixed(1));
      let energia = parseFloat(Math.max(0, Math.min(10, baseRatingEne + noiseEne)).toFixed(1));

      if (motivacion > motMax) { motMax = motivacion; horaPicoMot = labelTime; }
      if (motivacion < motMin) { motMin = motivacion; }
      motSuma += motivacion;

      if (energia > eneMax) { eneMax = energia; horaPicoEne = labelTime; }
      if (energia < eneMin) { eneMin = energia; }
      eneSuma += energia;

      // Se guarda como {v: formato_array_tiempo, f: formato_texto_legible}
      this.filas.push([{ v: timeOfDayValue, f: labelTime }, motivacion, energia]);
    }

    this.estadisticas = {
        motPromedio: (motSuma / cantidad).toFixed(1),
        motMax: motMax.toFixed(1),
        motMin: motMin.toFixed(1),
        horaPicoMot: horaPicoMot,
        
        enePromedio: (eneSuma / cantidad).toFixed(1),
        eneMax: eneMax.toFixed(1),
        eneMin: eneMin.toFixed(1),
        horaPicoEne: horaPicoEne,
        
        rendimientoGlobal: (((motSuma + eneSuma) / 2) / cantidad).toFixed(1),
        totalMediciones: cantidad
    };
  }

  formatHourToLabel(decimalHour) {
    let hours = Math.floor(decimalHour);
    let minutes = Math.round((decimalHour - hours) * 60);
    
    if (minutes === 60) {
      minutes = 0;
      hours++;
    }
    
    let periodo = hours >= 12 ? 'pm' : 'am';
    let horaMostrada = hours > 12 ? hours - 12 : hours;
    if (horaMostrada === 0) horaMostrada = 12;
    
    let minMostrado = minutes < 10 ? '0' + minutes : minutes;
    
    return `${horaMostrada}:${minMostrado} ${periodo}`;
  }

  obtenerFilas() {
    return this.filas;
  }

  obtenerEstadisticas() {
    return this.estadisticas;
  }
}
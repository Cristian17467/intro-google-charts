export class DatosGrafica {
  constructor() {
    this.filas = [];
  }

  generarDatosAleatorios(cantidad) {
    this.filas = []; 
    // Mantenemos el rango del día de 8 AM a 6 PM (10 horas)
    const startTimeHours = 8.0;
    const dayRangeHours = 10.0;
    const noonTimeHours = 12.0; // El mediodía
    
    // Parámetros de la curva premium
    const peakRatingMot = 9.3;  // Pico de motivación cerca de 10
    const peakRatingEne = 9.8;  // Pico de energía más alto
    const varianceMot = 10;     // Qué tan ancha es la curva de motivación
    const varianceEne = 12;     // La energía se mantiene alta un poco más

    for (let i = 0; i < cantidad; i++) {
      // Calculamos la hora exacta de esta medición dentro del rango del día
      // Progreso va de 0.0 a 1.0 a lo largo de las mediciones
      const progreso = cantidad > 1 ? i / (cantidad - 1) : 0;
      const currentHour = startTimeHours + progreso * dayRangeHours;
      
      // Creamos la etiqueta formateada para el eje X (como 8:00 AM)
      const labelTime = this.formatHourToLabel(currentHour);

      // --- LA NUEVA CURVA GAUSSIANA PREMIUM (PIco a mediodía) ---
      // Distancia en horas al mediodía (puede ser negativa antes, positiva después)
      const currentHourFractionFromNoon = (currentHour - noonTimeHours);
      
      // Calculamos el Rating base siguiendo una función gaussiana (curva premium)
      // Rating = Pico * e^(- (distancia^2) / (2 * varianza))
      let baseRatingMot = peakRatingMot * Math.exp(-(Math.pow(currentHourFractionFromNoon, 2)) / (2 * varianceMot));
      let baseRatingEne = peakRatingEne * Math.exp(-(Math.pow(currentHourFractionFromNoon, 2)) / (2 * varianceEne));

      // Añadimos un ruido aleatorio premium sutil (+ o - 0.7) para mayor realismo
      const noiseMot = (Math.random() * 1.4) - 0.7; 
      const noiseEne = (Math.random() * 1.4) - 0.7;

      // Sumamos la base + el ruido
      let motivacion = baseRatingMot + noiseMot;
      let energia = baseRatingEne + noiseEne;

      // Asegurar que ningún número se pase de 10 ni baje de 0
      motivacion = Math.max(0, Math.min(10, motivacion)).toFixed(1);
      energia = Math.max(0, Math.min(10, energia)).toFixed(1);

      this.filas.push([
        { v: labelTime, f: labelTime }, // v para valor ordenado, f para texto mostrado
        parseFloat(motivacion),
        parseFloat(energia)
      ]);
    }
  }

  // Pequeña función auxiliar para formatear horas decimales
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
}
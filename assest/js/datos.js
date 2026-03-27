// Archivo: Datos.js

export class DatosGrafica {
  constructor() {
    this.filas = [];
  }

  generarDatosAleatorios(cantidad) {
    this.filas = []; 
    let horas = 8;   
    let minutos = 0;

    for (let i = 0; i < cantidad; i++) {
      let periodo = horas >= 12 ? 'pm' : 'am';
      let horaMostrada = horas > 12 ? horas - 12 : horas;
      let minMostrado = minutos === 0 ? '00' : '30';
      let etiquetaHora = `${horaMostrada}:${minMostrado} ${periodo}`;

      // --- LA NUEVA LÓGICA DE CRECIMIENTO ---
      // Calculamos qué tan avanzados estamos en el ciclo (de 0.0 a 1.0)
      let progreso = i / (cantidad > 1 ? cantidad - 1 : 1); 
      
      // La base va subiendo de 1 hasta 9.5 a lo largo del día
      let baseMotivacion = 1 + (progreso * 8.5);
      let baseEnergia = 0.5 + (progreso * 8.5); // La energía empieza un poco más baja

      // Le añadimos un poquito de "ruido" al azar (+ o - 1) para que no sea una línea perfecta
      let ruidoMotivacion = (Math.random() * 2) - 1; 
      let ruidoEnergia = (Math.random() * 2) - 1;

      // Sumamos la base + el ruido
      let motivacion = baseMotivacion + ruidoMotivacion;
      let energia = baseEnergia + ruidoEnergia;

      // Nos aseguramos de que ningún número se pase de 10 ni baje de 0
      motivacion = Math.max(0, Math.min(10, motivacion)).toFixed(1);
      energia = Math.max(0, Math.min(10, energia)).toFixed(1);

      this.filas.push([
        { v: [horas, minutos, 0], f: etiquetaHora },
        parseFloat(motivacion),
        parseFloat(energia)
      ]);

      minutos += 30;
      if (minutos === 60) {
        minutos = 0;
        horas++;
      }
    }
  }

  obtenerFilas() {
    return this.filas;
  }
}
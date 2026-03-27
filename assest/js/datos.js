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

      // Crecimiento progresivo durante el día
      let progreso = i / (cantidad > 1 ? cantidad - 1 : 1); 
      let baseMotivacion = 1 + (progreso * 8.5);
      let baseEnergia = 0.5 + (progreso * 8.5); 

      let ruidoMotivacion = (Math.random() * 2) - 1; 
      let ruidoEnergia = (Math.random() * 2) - 1;

      let motivacion = baseMotivacion + ruidoMotivacion;
      let energia = baseEnergia + ruidoEnergia;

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
/* Huecos de cada tarea del plan preventivo en un mes.
   TODOS cuentan en el total, hechos o no y tengan fecha o no (p. ej. cuando el
   mecánico faltó la semana entera y no se le puso día). */
function prevSemanas(mk){
  var y = +mk.slice(0,4), m = +mk.slice(5,7), semanas = [], actual = [];
  var ultimo = new Date(y, m, 0).getDate();
  for(var d=1; d<=ultimo; d++){
    var dow = new Date(y, m-1, d).getDay();
    if(dow<1 || dow>5) continue;               // solo L-V
    if(dow===1 && actual.length){ semanas.push(actual); actual = []; }
    actual.push(mk+'-'+String(d).padStart(2,'0'));
  }
  if(actual.length) semanas.push(actual);
  return semanas;
}
// [{wi, fecha ('' si no tiene), dias (periodo que cubre el hueco)}]
function prevHuecos(t, mk){
  var semanas = prevSemanas(mk), fechas = t.fechas || {}, periodos;
  var juntar = function(a){ return [].concat.apply([], a); };
  if(t.frecuencia === 'SEMANAL') periodos = semanas;
  else if(t.frecuencia === 'QUINCENAL'){
    var mitad = Math.ceil(semanas.length/2);
    periodos = [juntar(semanas.slice(0,mitad)), juntar(semanas.slice(mitad))];
  }
  else periodos = [juntar(semanas)];
  return periodos.map(function(dias, i){
    var v = fechas[i];
    return {wi:String(i), fecha: typeof v === 'string' ? v : '', dias:dias};
  });
}
// "NO REALIZADA · VACACIONES": la tarea no se hizo porque no estaba su mecánico
function prevEtiquetaND(comp){
  var n = {vacaciones:'VACACIONES', baja:'BAJA', libre:'DÍA LIBRE', asunto:'ASUNTO PROPIO',
           sancion:'SANCIÓN', guardia:'GUARDIA', 'sin turno':'SIN TURNO'};
  return 'NO REALIZADA · ' + (n[comp && comp.motivo] || 'AUSENCIA');
}
// Hecha de verdad (una "no disponible" tiene registro pero no está hecha)
function prevHecha(comp){ return !!comp && !comp.noDisponible; }

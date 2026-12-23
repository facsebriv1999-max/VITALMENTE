// ===== CONFIGURACIÓN DE TU APP =====
// Tu nombre, tu logo y tu color se cambian DENTRO de la app (botón "🎨 Mi marca" en la pestaña Más).
// Aquí solo se configuran 3 cosas técnicas: el "dominio", las horas de entrenamiento y el horario del gimnasio.
window.BRAND={
  editable:true,                         // no lo cambies
  vital:true,                            // tipografía Montserrat + Poppins
  app:'VITALMENTE',                      // título general de la app
  short:'Vitalmente',                    // nombre bajo el ícono en el celular
  tagline:'Bienestar y entrenamiento',
  trainer:'Facundo Rivera', first:'Facundo', gym:'', gymLine:'',
  accent:'#1b9366',                      // Verde Vital
  domain:'migym.app',                    // INVENTA UNA PALABRA en minúsculas, sin espacios. Debe ser igual en firestore.rules
  first_hour:5, last_hour:20,            // primera y última hora de entrenamiento (24 h)
  entrena:null,                          // tu hora habitual de entrenamiento propio (ej. 18 = 6 pm); null = no mostrar
  // horario del gimnasio: 0=Dom,1=Lun,...,6=Sáb → [abre, cierra] en formato 24 h
  hours:{0:[8,14],1:[5,23],2:[5,23],3:[5,23],4:[5,23],5:[5,22],6:[7,15]},
  hoursText:''
};

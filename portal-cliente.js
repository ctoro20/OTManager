// ══════════════════════════════════════════════════════
//  PORTAL CLIENTE — Datos y lógica
// ══════════════════════════════════════════════════════

const ZONAS = {
  'san-bernardo': {
    nombre:   'Zonal San Bernardo',
    region:   'Región Metropolitana Sur',
    ciudades: 'San Bernardo, El Bosque, La Pintana, Calera de Tango',
    contacto: 'Juan Pérez',
    email:    'j.perez@cge.cl',
  },
  'rancagua': {
    nombre:   'Zonal Rancagua',
    region:   'Región del Libertador Bernardo O\'Higgins',
    ciudades: 'Rancagua, Machali, Rengo, San Fernando',
    contacto: 'María Soto',
    email:    'm.soto@cge.cl',
  },
  'talca': {
    nombre:   'Zonal Talca',
    region:   'Región del Maule',
    ciudades: 'Talca, Curicó, Linares, Constitución',
    contacto: 'Roberto Fuentes',
    email:    'r.fuentes@cge.cl',
  },
  'concepcion': {
    nombre:   'Zonal Concepción',
    region:   'Región del Biobío',
    ciudades: 'Concepción, Talcahuano, Coronel, Los Ángeles',
    contacto: 'Ana Torres',
    email:    'a.torres@cge.cl',
  },
  'chillan': {
    nombre:   'Zonal Chillán',
    region:   'Región de Ñuble',
    ciudades: 'Chillán, Chillán Viejo, San Carlos, Bulnes',
    contacto: 'Luis Rojas',
    email:    'l.rojas@cge.cl',
  },
  'temuco': {
    nombre:   'Zonal Temuco',
    region:   'Región de La Araucanía',
    ciudades: 'Temuco, Padre Las Casas, Villarrica, Angol',
    contacto: 'Felipe Mora',
    email:    'f.mora@cge.cl',
  },
};

const SERVICIOS_POR_ZONA = {
  'san-bernardo': ['OT-2025-003','OT-2025-002','OT-2025-005','OT-2025-001'],
  'rancagua':     ['OT-2025-R01','OT-2025-R02'],
  'talca':        ['OT-2025-T01','OT-2025-T02'],
  'concepcion':   ['OT-2025-C01','OT-2025-C02'],
  'chillan':      ['OT-2025-CH01'],
  'temuco':       ['OT-2025-TM01','OT-2025-TM02'],
};

let zonaActual = 'san-bernardo';

// ── Documentación habilitante por profesional ──────────────────
const PROF_DOCS = {
  'PF': {
    nombre:     'Pedro Fuentes Vidal',
    rut:        '14.328.541-7',
    cargo:      'Técnico en Telecomunicaciones',
    empresa:    'Métrica Ingeniería Ltda.',
    foto:       null,
    especialidades: ['Fibra Óptica', 'Cableado Estructurado', 'CCTV'],
    telefono:   '+56 9 8765 4321',
    email:      'p.fuentes@metrica.cl',
    docs: [
      { nombre: 'Cédula de Identidad',                 tipo: 'Identificación',          archivo: 'CI_PedroFuentes.pdf',      vence: '15/08/2029', icon: 'id-card'       },
      { nombre: 'Licencia de Conducir Clase B',        tipo: 'Habilitación',             archivo: 'Licencia_PFuentes.pdf',    vence: '10/06/2027', icon: 'car'           },
      { nombre: 'Certificado de Antecedentes',         tipo: 'Antecedentes',             archivo: 'Antecedentes_PFuentes.pdf',vence: '01/04/2026', icon: 'file-contract' },
      { nombre: 'Curso Trabajo en Alturas (ACHS)',     tipo: 'Capacitación',             archivo: 'Alturas_PFuentes.pdf',     vence: '20/09/2026', icon: 'hard-hat'      },
      { nombre: 'Curso Riesgo Eléctrico BT',           tipo: 'Capacitación',             archivo: 'RiesgoElec_PFuentes.pdf',  vence: '15/11/2026', icon: 'bolt'          },
      { nombre: 'Certificado OTDR Fibra Óptica',       tipo: 'Certificación Técnica',    archivo: 'OTDR_PFuentes.pdf',        vence: '30/06/2027', icon: 'certificate'   },
      { nombre: 'Seguro de Vida Vigente (ACHS)',       tipo: 'Seguro',                   archivo: 'Seguro_PFuentes.pdf',      vence: '31/12/2026', icon: 'shield-alt'    },
      { nombre: 'Examen Preocupacional Vigente',       tipo: 'Salud Ocupacional',        archivo: 'Preocup_PFuentes.pdf',     vence: '12/05/2026', icon: 'heartbeat'     },
    ],
  },
  'GR': {
    nombre:     'Gloria Ramírez Torres',
    rut:        '16.941.028-3',
    cargo:      'Ingeniera en Telecomunicaciones',
    empresa:    'Métrica Ingeniería Ltda.',
    foto:       null,
    especialidades: ['Fibra Óptica', 'Diseño Redes', 'Certificación Fluke'],
    telefono:   '+56 9 6543 2109',
    email:      'g.ramirez@metrica.cl',
    docs: [
      { nombre: 'Cédula de Identidad',                 tipo: 'Identificación',          archivo: 'CI_GloriaRamirez.pdf',     vence: '08/03/2030', icon: 'id-card'       },
      { nombre: 'Título Ingeniería Telecomunicaciones',tipo: 'Título Profesional',       archivo: 'Titulo_GRamirez.pdf',      vence: null,         icon: 'graduation-cap'},
      { nombre: 'Certificado de Antecedentes',         tipo: 'Antecedentes',             archivo: 'Antecedentes_GRamirez.pdf',vence: '14/04/2026', icon: 'file-contract' },
      { nombre: 'Curso Trabajo en Alturas (ACHS)',     tipo: 'Capacitación',             archivo: 'Alturas_GRamirez.pdf',     vence: '05/07/2026', icon: 'hard-hat'      },
      { nombre: 'Certificación Fluke DSX-5000',        tipo: 'Certificación Técnica',    archivo: 'Fluke_GRamirez.pdf',       vence: '18/08/2027', icon: 'certificate'   },
      { nombre: 'Curso Riesgo Eléctrico BT',           tipo: 'Capacitación',             archivo: 'RiesgoElec_GRamirez.pdf',  vence: '22/10/2026', icon: 'bolt'          },
      { nombre: 'Seguro de Vida Vigente (ACHS)',       tipo: 'Seguro',                   archivo: 'Seguro_GRamirez.pdf',      vence: '31/12/2026', icon: 'shield-alt'    },
      { nombre: 'Examen Preocupacional Vigente',       tipo: 'Salud Ocupacional',        archivo: 'Preocup_GRamirez.pdf',     vence: '28/06/2026', icon: 'heartbeat'     },
    ],
  },
  'RA': {
    nombre:     'Rodrigo Álvarez Pinto',
    rut:        '12.875.336-K',
    cargo:      'Instalador de Redes Eléctricas',
    empresa:    'Métrica Ingeniería Ltda.',
    foto:       null,
    especialidades: ['Electricidad BT', 'Redes LAN', 'Certificación Fluke'],
    telefono:   '+56 9 7654 3210',
    email:      'r.alvarez@metrica.cl',
    docs: [
      { nombre: 'Cédula de Identidad',                 tipo: 'Identificación',          archivo: 'CI_RodrigoAlvarez.pdf',    vence: '22/01/2028', icon: 'id-card'       },
      { nombre: 'Licencia de Conducir Clase B',        tipo: 'Habilitación',             archivo: 'Licencia_RAlvarez.pdf',    vence: '05/11/2026', icon: 'car'           },
      { nombre: 'Certificado de Antecedentes',         tipo: 'Antecedentes',             archivo: 'Antecedentes_RAlvarez.pdf',vence: '28/04/2026', icon: 'file-contract' },
      { nombre: 'Curso Trabajo en Alturas (ACHS)',     tipo: 'Capacitación',             archivo: 'Alturas_RAlvarez.pdf',     vence: '11/08/2026', icon: 'hard-hat'      },
      { nombre: 'Curso Riesgo Eléctrico BT (SEC)',     tipo: 'Capacitación',             archivo: 'SEC_RAlvarez.pdf',         vence: '30/09/2026', icon: 'bolt'          },
      { nombre: 'Licencia SEC — Instalador Eléctrico', tipo: 'Habilitación SEC',         archivo: 'LicenciaSEC_RAlvarez.pdf', vence: '15/03/2027', icon: 'plug'          },
      { nombre: 'Certificación Fluke DSX-5000',        tipo: 'Certificación Técnica',    archivo: 'Fluke_RAlvarez.pdf',       vence: '02/05/2027', icon: 'certificate'   },
      { nombre: 'Seguro de Vida Vigente (ACHS)',       tipo: 'Seguro',                   archivo: 'Seguro_RAlvarez.pdf',      vence: '31/12/2026', icon: 'shield-alt'    },
      { nombre: 'Examen Preocupacional Vigente',       tipo: 'Salud Ocupacional',        archivo: 'Preocup_RAlvarez.pdf',     vence: '09/09/2026', icon: 'heartbeat'     },
    ],
  },
};

const CLIENTE = {
  get nombre()   { return 'CGE Distribución'; },
  get zona()     { return ZONAS[zonaActual].nombre; },
  get contacto() { return ZONAS[zonaActual].contacto; },
  get email()    { return ZONAS[zonaActual].email; },
  rut: '76.354.771-K',
};

const SERVICIOS = [
  // ── OT-003: EN EJECUCIÓN (emergencia fibra) ─────────────────
  {
    id:           'OT-2025-003',
    tipo:         'Emergencia',
    asunto:       'Corte de fibra — Planta Sur',
    descripcion:  'Corte de fibra principal que afecta comunicaciones críticas planta sur. Tramo afectado: ~120m, 24 hilos. Requiere intervención inmediata para restablecer enlace.',
    direccion:    'Av. Central 8900, Maipú',
    sucursal:     'Planta Sur',
    prioridad:    'Alta',
    estado:       'En Ejecución',
    fechaSolicitud: '16/03/2025',
    fechaInicio:    '17/03/2025',
    fechaEstimada:  '20/03/2025',
    progreso: 60,
    profesional: {
      initials:      'PF',
      nombre:        'Pedro Fuentes Vidal',
      cargo:         'Técnico en Telecomunicaciones',
      especialidades: ['Fibra Óptica', 'Cableado Estructurado', 'CCTV'],
      telefono:      '+56 9 8765 4321',
      email:         'p.fuentes@metrica.cl',
    },
    timeline: [
      { fecha: '16/03  09:15', evento: 'Solicitud recibida',     desc: 'Requerimiento ingresado por Luis Rojas — CGE Operaciones vía teléfono.',          icon: 'phone',        color: '#6c757d', done: true  },
      { fecha: '16/03  10:30', evento: 'Coordinación técnica',   desc: 'Antecedentes validados. Técnico de fibra óptica asignado al servicio.',             icon: 'user-check',   color: '#0d6efd', done: true  },
      { fecha: '17/03  08:00', evento: 'Técnico en terreno',     desc: 'Pedro Fuentes en Planta Sur. Inspección OTDR del tramo afectado iniciada.',          icon: 'hard-hat',     color: '#fd7e14', done: true  },
      { fecha: '17/03  14:30', evento: 'Trabajos en progreso',   desc: 'Empalme localizado sector km 1.2. Reparación de 120m en ejecución — avance 60%.',   icon: 'tools',        color: '#fd7e14', done: false, active: true },
      { fecha: 'Est. 20/03',   evento: 'Cierre y validación',    desc: 'Pruebas OTDR finales y entrega de informe técnico de cierre.',                       icon: 'check-circle', color: '#198754', done: false },
    ],
    fotos: [
      { label: 'Tramo afectado — estado inicial',  tipo: 'antes'   },
      { label: 'Excavación zona de daño',          tipo: 'durante' },
      { label: 'Proceso de empalme en curso',      tipo: 'durante' },
    ],
    docs: [],
  },

  // ── OT-002: ASIGNADO (fibra Cerrillos) ──────────────────────
  {
    id:           'OT-2025-002',
    tipo:         'Mantención',
    asunto:       'Reparación fibra óptica — Local Cerrillos',
    descripcion:  'Revisión y reparación de empalme de fibra óptica dañado por trabajos de excavación civil. Tramo de 120m, 24 hilos afectados.',
    direccion:    'Ruta 68 km 8, Cerrillos',
    sucursal:     'Local Cerrillos',
    prioridad:    'Media',
    estado:       'Asignado',
    fechaSolicitud: '17/03/2025',
    fechaInicio:    '19/03/2025',
    fechaEstimada:  '21/03/2025',
    progreso: 30,
    profesional: {
      initials:      'GR',
      nombre:        'Gloria Ramírez Torres',
      cargo:         'Ingeniera en Telecomunicaciones',
      especialidades: ['Fibra Óptica', 'Diseño Redes', 'Inspección Técnica'],
      telefono:      '+56 9 6543 2109',
      email:         'g.ramirez@metrica.cl',
    },
    timeline: [
      { fecha: '17/03  08:42', evento: 'Solicitud recibida',   desc: 'Email recibido de Ana Torres — CGE Mantenimiento.',                                    icon: 'envelope',     color: '#6c757d', done: true  },
      { fecha: '17/03  10:00', evento: 'Coordinación técnica', desc: 'Antecedentes validados. Profesional especialista en fibra asignada.',                  icon: 'clipboard-check', color: '#0d6efd', done: true },
      { fecha: '19/03  08:00', evento: 'Técnico en terreno',   desc: 'Gloria Ramírez en Ruta 68. Inspección OTDR para localizar punto de falla.',            icon: 'hard-hat',     color: '#0dcaf0', done: false, active: true },
      { fecha: 'Est. 21/03',   evento: 'Reparación y cierre',  desc: 'Empalme, pruebas de fibra y entrega de informe OTDR.',                                 icon: 'check-circle', color: '#198754', done: false },
    ],
    fotos: [
      { label: 'Inspección OTDR tramo afectado', tipo: 'durante' },
    ],
    docs: [],
  },

  // ── OT-005: CERRADO (certificación Miraflores) ──────────────
  {
    id:           'OT-2025-005',
    tipo:         'Mantención',
    asunto:       'Certificación red — Oficinas Miraflores',
    descripcion:  'Certificación de 45 puntos de red existentes con equipo Fluke LinkIQ. Actualización completa de documentación de red piso 8.',
    direccion:    'Miraflores 222 piso 8, Santiago',
    sucursal:     'Oficinas Administrativas',
    prioridad:    'Baja',
    estado:       'Cerrado',
    fechaSolicitud: '14/03/2025',
    fechaInicio:    '15/03/2025',
    fechaTermino:   '18/03/2025',
    progreso: 100,
    profesional: {
      initials:      'RA',
      nombre:        'Rodrigo Álvarez Pinto',
      cargo:         'Instalador de Redes Eléctricas',
      especialidades: ['Certificación Fluke', 'Redes LAN', 'Electricidad BT'],
      telefono:      '+56 9 7654 3210',
      email:         'r.alvarez@metrica.cl',
    },
    timeline: [
      { fecha: '14/03  16:30', evento: 'Solicitud recibida',      desc: 'Email de Carlos Vega — CGE TI con programa anual de mantención adjunto.',         icon: 'envelope',       color: '#6c757d', done: true },
      { fecha: '14/03  17:00', evento: 'Coordinación técnica',    desc: 'Acceso coordinado con administración edificio Miraflores.',                        icon: 'clipboard-check', color: '#0d6efd', done: true },
      { fecha: '15/03  10:00', evento: 'Técnico en terreno',      desc: 'Rodrigo Álvarez en piso 8. Inicio de certificación con Fluke LinkIQ.',            icon: 'hard-hat',       color: '#fd7e14', done: true },
      { fecha: '17/03  15:00', evento: 'Trabajos completados',    desc: '45 de 45 puntos certificados satisfactoriamente. Informe Fluke generado.',         icon: 'check-circle',   color: '#198754', done: true },
      { fecha: '18/03  09:00', evento: 'Servicio cerrado',        desc: 'Documentación entregada y validada por CGE. Servicio formalmente cerrado.',        icon: 'check-double',   color: '#6f42c1', done: true },
    ],
    fotos: [
      { label: 'Panel de red — estado inicial',    tipo: 'antes'   },
      { label: 'Certificación puntos 1 al 15',     tipo: 'durante' },
      { label: 'Certificación puntos 16 al 45',    tipo: 'durante' },
      { label: 'Panel certificado — resultado OK', tipo: 'despues' },
    ],
    docs: [
      { nombre: 'Hoja_Recepcion_Firmada_OT-2025-005.pdf',      categoria: 'recepcion',  size: '0.8 MB' },
      { nombre: 'Informe_Cierre_Tecnico_OT-2025-005.pdf',      categoria: 'informe',    size: '2.4 MB' },
      { nombre: 'Ficha_Materiales_Cat6_Patch_Panel.pdf',       categoria: 'ficha',      size: '1.1 MB' },
      { nombre: 'Certificado_Garantia_Cables_Panduit.pdf',     categoria: 'garantia',   size: '0.6 MB' },
      { nombre: 'Matriz_Riesgos_OT-2025-005.pdf',             categoria: 'seguridad',  size: '1.8 MB' },
      { nombre: 'Procedimiento_Trabajo_Seguro.pdf',            categoria: 'seguridad',  size: '0.9 MB' },
      { nombre: 'Resultados_Fluke_45_Puntos.pdf',             categoria: 'informe',    size: '5.1 MB' },
    ],
  },

  // ── OT-001: EN REVISIÓN (instalación subestación) ───────────
  {
    id:           'OT-2025-001',
    tipo:         'Instalación',
    asunto:       'Instalación red — Subestación Norte',
    descripcion:  'Instalación de 3 puntos de red dobles (6 tomas RJ45) en sala de control. Cableado Cat6, patch panel 24 puertos y certificación Fluke.',
    direccion:    'Av. Libertador 4320, Santiago',
    sucursal:     'Subestación Norte',
    prioridad:    'Alta',
    estado:       'En Revisión',
    fechaSolicitud: '18/03/2025',
    progreso: 15,
    profesional: null,
    timeline: [
      { fecha: '18/03  09:15', evento: 'Solicitud recibida', desc: 'Email recibido de Juan Pérez — CGE Operaciones con especificaciones técnicas.',  icon: 'envelope', color: '#6c757d', done: true  },
      { fecha: '18/03  10:00', evento: 'Revisión técnica',   desc: 'Coordinador verificando antecedentes, planos y permisos de acceso a subestación.', icon: 'search', color: '#0d6efd', done: false, active: true },
      { fecha: 'Próximamente', evento: 'Asignación técnico', desc: 'Se asignará profesional habilitado para trabajo en instalaciones eléctricas.',    icon: 'user-check',   color: '#6c757d', done: false },
      { fecha: 'Próximamente', evento: 'Ejecución',          desc: 'Instalación y certificación de los puntos de red.',                              icon: 'tools',        color: '#6c757d', done: false },
      { fecha: 'Próximamente', evento: 'Cierre y entrega',   desc: 'Informe técnico y hoja de recepción firmada.',                                   icon: 'check-circle', color: '#6c757d', done: false },
    ],
    fotos: [],
    docs:  [],
  },
];

// Servicios adicionales de otras zonas
const SERVICIOS_EXTRA = [
  // ── RANCAGUA ────────────────────────────────────────
  { id:'OT-2025-R01', tipo:'Instalación', asunto:'Instalación red — Subestación Rancagua Norte', descripcion:'Instalación de cableado estructurado Cat6A en sala de control subestación.', direccion:'Av. O\'Higgins 1250, Rancagua', sucursal:'Subestación Rancagua Norte', prioridad:'Alta', estado:'En Ejecución', fechaSolicitud:'15/03/2025', fechaInicio:'18/03/2025', fechaEstimada:'22/03/2025', progreso:45,
    profesional:{ initials:'GR', nombre:'Gloria Ramírez Torres', cargo:'Ingeniera en Telecomunicaciones', especialidades:['Fibra Óptica','Diseño Redes'], telefono:'+56 9 6543 2109', email:'g.ramirez@metrica.cl' },
    timeline:[
      { fecha:'15/03  10:00', evento:'Solicitud recibida',  desc:'Email de María Soto — CGE Rancagua.', icon:'envelope',   color:'#6c757d', done:true },
      { fecha:'17/03  09:00', evento:'Técnico asignado',    desc:'Gloria Ramírez asignada al servicio.', icon:'user-check', color:'#0d6efd', done:true },
      { fecha:'18/03  08:00', evento:'Trabajos en curso',   desc:'Instalación Cat6A en progreso — avance 45%.', icon:'tools', color:'#fd7e14', done:false, active:true },
      { fecha:'Est. 22/03',   evento:'Cierre y entrega',    desc:'Certificación y entrega de informe.', icon:'check-circle', color:'#198754', done:false },
    ], fotos:[{ label:'Bandeja portacables', tipo:'durante' }], docs:[] },
  { id:'OT-2025-R02', tipo:'Mantención', asunto:'Revisión UPS — Centro Distribución Machalí', descripcion:'Mantención preventiva de sistemas UPS y revisión de tableros eléctricos.', direccion:'Ruta 90 km 3, Machalí', sucursal:'Centro Distribución Machalí', prioridad:'Media', estado:'Cerrado', fechaSolicitud:'10/03/2025', fechaInicio:'12/03/2025', fechaTermino:'14/03/2025', progreso:100,
    profesional:{ initials:'RA', nombre:'Rodrigo Álvarez Pinto', cargo:'Instalador de Redes Eléctricas', especialidades:['Electricidad BT','Redes LAN'], telefono:'+56 9 7654 3210', email:'r.alvarez@metrica.cl' },
    timeline:[
      { fecha:'10/03  09:00', evento:'Solicitud recibida', desc:'Solicitud de mantención preventiva programada.', icon:'envelope',       color:'#6c757d', done:true },
      { fecha:'12/03  08:00', evento:'Técnico en terreno', desc:'Rodrigo Álvarez en Centro Machalí.', icon:'hard-hat',        color:'#fd7e14', done:true },
      { fecha:'14/03  16:00', evento:'Servicio cerrado',   desc:'Mantención completada. Informe entregado.', icon:'check-double',    color:'#6f42c1', done:true },
    ], fotos:[{ label:'Tablero UPS — inicial', tipo:'antes' },{ label:'Revisión interna', tipo:'durante' },{ label:'Resultado OK', tipo:'despues' }],
    docs:[{ nombre:'Informe_Mantencion_UPS_R02.pdf', tipo:'Informe Cierre', size:'1.8 MB' }] },

  // ── TALCA ────────────────────────────────────────────
  { id:'OT-2025-T01', tipo:'Emergencia', asunto:'Corte comunicaciones — Planta Curicó', descripcion:'Falla en enlace de fibra óptica entre planta y centro de control. Afecta SCADA.', direccion:'Av. San Martín 850, Curicó', sucursal:'Planta Curicó', prioridad:'Alta', estado:'Asignado', fechaSolicitud:'19/03/2025', fechaInicio:'20/03/2025', fechaEstimada:'21/03/2025', progreso:25,
    profesional:{ initials:'PF', nombre:'Pedro Fuentes Vidal', cargo:'Técnico en Telecomunicaciones', especialidades:['Fibra Óptica','CCTV'], telefono:'+56 9 8765 4321', email:'p.fuentes@metrica.cl' },
    timeline:[
      { fecha:'19/03  14:00', evento:'Solicitud recibida', desc:'Falla reportada por Roberto Fuentes — CGE Talca.', icon:'phone',      color:'#6c757d', done:true },
      { fecha:'19/03  15:30', evento:'Técnico asignado',   desc:'Pedro Fuentes desplazándose a Curicó.', icon:'user-check', color:'#0d6efd', done:true },
      { fecha:'20/03  08:00', evento:'Diagnóstico',        desc:'Inspección OTDR del tramo afectado.', icon:'hard-hat',   color:'#0dcaf0', done:false, active:true },
      { fecha:'Est. 21/03',   evento:'Reparación y cierre',desc:'Empalme y pruebas finales.', icon:'check-circle', color:'#198754', done:false },
    ], fotos:[], docs:[] },
  { id:'OT-2025-T02', tipo:'Instalación', asunto:'CCTV — Subestación Linares', descripcion:'Instalación de 6 cámaras IP y red dedicada en subestación.', direccion:'Ruta 5 Sur km 280, Linares', sucursal:'Subestación Linares', prioridad:'Baja', estado:'En Revisión', fechaSolicitud:'18/03/2025', progreso:10,
    profesional:null,
    timeline:[
      { fecha:'18/03  11:00', evento:'Solicitud recibida', desc:'Email recibido — CGE Talca.',    icon:'envelope', color:'#6c757d', done:true },
      { fecha:'18/03  15:00', evento:'Revisión técnica',   desc:'Verificando planos y acceso.', icon:'search',   color:'#0d6efd', done:false, active:true },
      { fecha:'Próximamente', evento:'Asignación técnico', desc:'Pendiente.',                     icon:'user-check', color:'#6c757d', done:false },
    ], fotos:[], docs:[] },

  // ── CONCEPCIÓN ───────────────────────────────────────
  { id:'OT-2025-C01', tipo:'Mantención', asunto:'Certificación red — Oficinas Concepción', descripcion:'Certificación de 60 puntos de red Cat6 en edificio corporativo.', direccion:'Barros Arana 650 piso 5, Concepción', sucursal:'Oficinas Corporativas Concepción', prioridad:'Media', estado:'En Ejecución', fechaSolicitud:'14/03/2025', fechaInicio:'17/03/2025', fechaEstimada:'21/03/2025', progreso:70,
    profesional:{ initials:'RA', nombre:'Rodrigo Álvarez Pinto', cargo:'Instalador de Redes Eléctricas', especialidades:['Certificación Fluke','Redes LAN'], telefono:'+56 9 7654 3210', email:'r.alvarez@metrica.cl' },
    timeline:[
      { fecha:'14/03  09:00', evento:'Solicitud recibida',  desc:'Ana Torres — CGE Concepción.',     icon:'envelope',      color:'#6c757d', done:true },
      { fecha:'17/03  08:00', evento:'Técnico en terreno',  desc:'Inicio certificación piso 5.',     icon:'hard-hat',      color:'#fd7e14', done:true },
      { fecha:'19/03  14:00', evento:'Avance 70%',          desc:'42 de 60 puntos certificados.',    icon:'tools',         color:'#fd7e14', done:false, active:true },
      { fecha:'Est. 21/03',   evento:'Cierre',              desc:'Entrega informe Fluke completo.',  icon:'check-circle',  color:'#198754', done:false },
    ], fotos:[{ label:'Panel red piso 5', tipo:'antes' },{ label:'Certificación en curso', tipo:'durante' }], docs:[] },
  { id:'OT-2025-C02', tipo:'Instalación', asunto:'Fibra óptica — Planta Coronel', descripcion:'Tendido de 400m fibra monomodo 12 hilos entre control y subestación.', direccion:'Av. Colón 1100, Coronel', sucursal:'Planta Coronel', prioridad:'Alta', estado:'Cerrado', fechaSolicitud:'05/03/2025', fechaInicio:'08/03/2025', fechaTermino:'15/03/2025', progreso:100,
    profesional:{ initials:'GR', nombre:'Gloria Ramírez Torres', cargo:'Ingeniera en Telecomunicaciones', especialidades:['Fibra Óptica','Diseño Redes'], telefono:'+56 9 6543 2109', email:'g.ramirez@metrica.cl' },
    timeline:[
      { fecha:'05/03', evento:'Solicitud recibida', desc:'Proyecto de tendido aprobado.', icon:'envelope',     color:'#6c757d', done:true },
      { fecha:'08/03', evento:'Inicio obras',       desc:'Tendido fibra monomodo 12H.',  icon:'hard-hat',     color:'#fd7e14', done:true },
      { fecha:'14/03', evento:'Empalmes y pruebas', desc:'OTDR completado sin pérdidas.',icon:'check-circle', color:'#198754', done:true },
      { fecha:'15/03', evento:'Servicio cerrado',   desc:'Documentación entregada.',     icon:'check-double', color:'#6f42c1', done:true },
    ], fotos:[{ label:'Ruta fibra', tipo:'antes' },{ label:'Tendido en ducto', tipo:'durante' },{ label:'Empalme final', tipo:'despues' }],
    docs:[{ nombre:'Informe_Fibra_Coronel_C02.pdf', tipo:'Informe Cierre', size:'3.2 MB' },{ nombre:'OTDR_Resultados_C02.pdf', tipo:'Técnico', size:'4.1 MB' }] },

  // ── CHILLÁN ──────────────────────────────────────────
  { id:'OT-2025-CH01', tipo:'Instalación', asunto:'Red LAN — Subestación Chillán Norte', descripcion:'Instalación completa de red LAN y Wi-Fi industrial para monitoreo SCADA.', direccion:'Ruta 5 Sur km 400, Chillán', sucursal:'Subestación Chillán Norte', prioridad:'Media', estado:'En Revisión', fechaSolicitud:'19/03/2025', progreso:10,
    profesional:null,
    timeline:[
      { fecha:'19/03  10:00', evento:'Solicitud recibida', desc:'Luis Rojas — CGE Chillán.',       icon:'envelope', color:'#6c757d', done:true },
      { fecha:'19/03  12:00', evento:'Revisión técnica',   desc:'Revisando planos de subestación.', icon:'search',   color:'#0d6efd', done:false, active:true },
      { fecha:'Próximamente', evento:'Asignación técnico', desc:'Pendiente.',                       icon:'user-check', color:'#6c757d', done:false },
    ], fotos:[], docs:[] },

  // ── TEMUCO ───────────────────────────────────────────
  { id:'OT-2025-TM01', tipo:'Mantención', asunto:'Revisión fibra — Subestación Temuco Sur', descripcion:'Inspección y limpieza de conectores de fibra óptica en sala de control.', direccion:'Av. Alemania 0123, Temuco', sucursal:'Subestación Temuco Sur', prioridad:'Baja', estado:'Cerrado', fechaSolicitud:'12/03/2025', fechaInicio:'14/03/2025', fechaTermino:'14/03/2025', progreso:100,
    profesional:{ initials:'PF', nombre:'Pedro Fuentes Vidal', cargo:'Técnico en Telecomunicaciones', especialidades:['Fibra Óptica','CCTV'], telefono:'+56 9 8765 4321', email:'p.fuentes@metrica.cl' },
    timeline:[
      { fecha:'12/03', evento:'Solicitud recibida', desc:'Felipe Mora — CGE Temuco.',    icon:'envelope',     color:'#6c757d', done:true },
      { fecha:'14/03', evento:'Técnico en terreno', desc:'Inspección y limpieza OK.',    icon:'hard-hat',     color:'#fd7e14', done:true },
      { fecha:'14/03', evento:'Servicio cerrado',   desc:'Sin novedad. Fibra en estado óptimo.', icon:'check-double', color:'#6f42c1', done:true },
    ], fotos:[{ label:'Conector fibra — inicial', tipo:'antes' },{ label:'Post limpieza', tipo:'despues' }],
    docs:[{ nombre:'Informe_Inspeccion_TM01.pdf', tipo:'Informe Cierre', size:'0.9 MB' }] },
  { id:'OT-2025-TM02', tipo:'Instalación', asunto:'CCTV + red — Planta Villarrica', descripcion:'Instalación de 4 cámaras IP y extensión red LAN en planta.', direccion:'Av. Valdivia 500, Villarrica', sucursal:'Planta Villarrica', prioridad:'Media', estado:'Asignado', fechaSolicitud:'17/03/2025', fechaInicio:'21/03/2025', fechaEstimada:'25/03/2025', progreso:20,
    profesional:{ initials:'GR', nombre:'Gloria Ramírez Torres', cargo:'Ingeniera en Telecomunicaciones', especialidades:['Fibra Óptica','Diseño Redes'], telefono:'+56 9 6543 2109', email:'g.ramirez@metrica.cl' },
    timeline:[
      { fecha:'17/03', evento:'Solicitud recibida', desc:'Felipe Mora — CGE Temuco.',          icon:'envelope',   color:'#6c757d', done:true },
      { fecha:'18/03', evento:'Técnico asignado',   desc:'Gloria Ramírez asignada.',           icon:'user-check', color:'#0d6efd', done:true },
      { fecha:'21/03', evento:'Inicio trabajos',    desc:'Instalación CCTV y red LAN.',        icon:'hard-hat',   color:'#0dcaf0', done:false, active:true },
      { fecha:'Est. 25/03', evento:'Cierre',        desc:'Entrega con pruebas funcionales.',   icon:'check-circle', color:'#198754', done:false },
    ], fotos:[], docs:[] },
];

// Combinar todos los servicios
const TODOS_SERVICIOS = [...SERVICIOS, ...SERVICIOS_EXTRA];

// ══════════════════════════════════════════════════════
//  UTILIDADES
// ══════════════════════════════════════════════════════
function statusBadge(s) {
  const map = { 'Recibido':'recibido','En Revisión':'revision','Disponible':'disponible','Asignado':'asignado','En Ejecución':'ejecucion','Cerrado':'cerrado' };
  return `<span class="badge badge-${map[s]||'secondary'} badge-pill-sm">${s}</span>`;
}
function prioIcon(p) {
  const c = p==='Alta'?'danger':p==='Media'?'warning':'success';
  const i = p==='Alta'?'fa-arrow-up':p==='Media'?'fa-minus':'fa-arrow-down';
  return `<span class="text-${c}" style="font-size:.78rem;font-weight:700"><i class="fas ${i} mr-1"></i>${p}</span>`;
}
function openPanel(title, html) {
  $('#panelTitle').html(title);
  $('#panelContent').html(html);
  $('#slidePanel').addClass('open');
  $('#panelOverlay').addClass('show');
  $('body').addClass('panel-open');
}
function closePanel() {
  $('#slidePanel').removeClass('open');
  $('#profPanel').removeClass('open');
  $('#panelOverlay').removeClass('show');
  $('body').removeClass('panel-open');
}
function getServiciosZona() {
  const ids = SERVICIOS_POR_ZONA[zonaActual] || [];
  return TODOS_SERVICIOS.filter(s => ids.includes(s.id));
}

function cambiarZona(id) {
  zonaActual = id;
  const zona = ZONAS[id];

  // Actualizar badge navbar
  $('#zona-nombre-badge').text(zona.nombre.toUpperCase());

  // Marcar activo en dropdown
  $('.zona-item').css('background','');
  $(`.zona-item[data-zona="${id}"]`).css('background','#f0f5ff');

  // Actualizar welcome banner
  $('#zona-welcome-nombre').text(`Bienvenido, CGE Distribución`);
  $('#zona-welcome-sub').html(`${zona.nombre} &nbsp;·&nbsp; ${zona.region} &nbsp;·&nbsp; Seguimiento en tiempo real`);

  // Badge servicios
  const count = getServiciosZona().length;
  $('#badge-servicios').text(count);

  // Re-render páginas activas
  renderPortalDashboard();
  renderPortalServicios();
  renderPortalDocumentos();

  _portalToast(`Zona cambiada a <strong>${zona.nombre}</strong>`, 'info');
}

function showPortalPage(name) {
  $('.section-page').removeClass('active');
  $(`#page-${name}`).addClass('active');
  $('.nav-sidebar .nav-link').removeClass('portal-active');
  $(`.nav-link[onclick="showPortalPage('${name}')"]`).addClass('portal-active');
  if (name === 'portal-dashboard')  renderPortalDashboard();
  if (name === 'portal-servicios')  renderPortalServicios();
  if (name === 'portal-documentos') renderPortalDocumentos();
}

function scClass(estado) {
  return { 'En Ejecución':'sc-ejecucion','Cerrado':'sc-cerrado','En Revisión':'sc-revision','Asignado':'sc-asignado','Recibido':'sc-recibido' }[estado] || '';
}
function ebClass(estado) {
  return { 'En Ejecución':'eb-ejecucion','Cerrado':'eb-cerrado','En Revisión':'eb-revision','Asignado':'eb-asignado','Recibido':'eb-recibido' }[estado] || '';
}

// ══════════════════════════════════════════════════════
//  DASHBOARD PORTAL
// ══════════════════════════════════════════════════════
function renderPortalDashboard() {
  const lista      = getServiciosZona();
  const total      = lista.length;
  const enEjec     = lista.filter(s => s.estado === 'En Ejecución').length;
  const cerrados   = lista.filter(s => s.estado === 'Cerrado').length;
  const pendientes = lista.filter(s => ['En Revisión','Recibido','Asignado'].includes(s.estado)).length;

  $('#portal-metric-total').text(total);
  $('#portal-metric-ejec').text(enEjec);
  $('#portal-metric-cerrados').text(cerrados);
  $('#portal-metric-pend').text(pendientes);

  // actividad reciente
  let rows = '';
  lista.forEach(s => {
    const pcClass = s.prioridad==='Alta'?'priority-alta':s.prioridad==='Media'?'priority-media':'priority-baja';
    const bar = `<div style="background:#e5e7eb;border-radius:3px;height:5px;width:80px;display:inline-block;vertical-align:middle">
      <div style="width:${s.progreso}%;height:100%;border-radius:3px;background:${s.progreso===100?'#198754':'#fd7e14'}"></div></div>
      <small class="ml-1" style="font-size:.7rem;color:#6c757d">${s.progreso}%</small>`;
    rows += `<tr class="${pcClass}" onclick="verServicio('${s.id}')" style="cursor:pointer">
      <td><strong style="font-family:'Barlow Condensed',sans-serif;color:var(--blue)">${s.id}</strong></td>
      <td style="max-width:180px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:.84rem">${s.asunto}</td>
      <td><span class="badge badge-light border" style="font-size:.7rem">${s.sucursal}</span></td>
      <td>${statusBadge(s.estado)}</td>
      <td>${bar}</td>
      <td><button class="btn btn-xs btn-outline-primary" onclick="verServicio('${s.id}')"><i class="fas fa-eye"></i></button></td>
    </tr>`;
  });
  $('#portal-tabla-body').html(rows);
}

// ══════════════════════════════════════════════════════
//  MIS SERVICIOS
// ══════════════════════════════════════════════════════
function renderPortalServicios(filtro) {
  const zona  = getServiciosZona();
  const lista = filtro ? zona.filter(s => s.estado === filtro) : zona;
  let html = '';
  lista.forEach(s => {
    const profHtml = s.profesional
      ? `<div class="d-flex align-items-center mt-2">
           <div class="prof-avatar-lg mr-2" style="width:30px;height:30px;font-size:.75rem">${s.profesional.initials}</div>
           <div style="font-size:.78rem"><strong>${s.profesional.nombre}</strong><div style="color:#6c757d;font-size:.72rem">${s.profesional.cargo}</div></div>
         </div>`
      : `<div class="mt-2" style="font-size:.78rem;color:#9ca3af"><i class="fas fa-user-clock mr-1"></i>Profesional por asignar</div>`;

    const bar = `<div class="mt-2">
      <div class="d-flex justify-content-between mb-1">
        <small style="font-size:.7rem;color:#6c757d;font-weight:600">PROGRESO</small>
        <small style="font-size:.7rem;color:#6c757d">${s.progreso}%</small>
      </div>
      <div style="background:#e5e7eb;border-radius:3px;height:5px">
        <div style="width:${s.progreso}%;height:100%;border-radius:3px;background:${s.progreso===100?'#198754':s.progreso>50?'#fd7e14':'#0d6efd'};transition:.4s"></div>
      </div></div>`;

    html += `<div class="col-lg-6 mb-3">
      <div class="card service-card ${scClass(s.estado)} h-100" onclick="verServicio('${s.id}')">
        <div class="card-body">
          <div class="d-flex justify-content-between align-items-start mb-2">
            <div>
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:1rem;font-weight:700;color:var(--blue)">${s.id}</div>
              <div style="font-size:.82rem;font-weight:600;color:var(--navy);line-height:1.3">${s.asunto}</div>
            </div>
            <div class="text-right">${statusBadge(s.estado)}<div class="mt-1">${prioIcon(s.prioridad)}</div></div>
          </div>
          <div style="font-size:.78rem;color:#6c757d" class="mb-1">
            <i class="fas fa-map-marker-alt mr-1 text-danger"></i>${s.direccion}
          </div>
          <div style="font-size:.78rem;color:#6c757d">
            <i class="fas fa-building mr-1"></i>${s.sucursal}
            &nbsp;·&nbsp;<i class="fas fa-calendar mr-1"></i>${s.fechaSolicitud}
          </div>
          ${profHtml}
          ${bar}
        </div>
        <div class="card-footer py-2 d-flex justify-content-end">
          <button class="btn btn-sm btn-outline-primary btn-sm" onclick="verServicio('${s.id}')">
            <i class="fas fa-search mr-1"></i>Ver seguimiento
          </button>
        </div>
      </div>
    </div>`;
  });
  $('#portal-servicios-grid').html(html || '<div class="col-12 text-center py-4 text-muted">No hay servicios con ese filtro.</div>');
}

// ══════════════════════════════════════════════════════
//  DOCUMENTOS
// ══════════════════════════════════════════════════════
function renderPortalDocumentos() {
  const CAT_META = {
    recepcion: { label:'Hoja de Recepción Firmada',          icon:'file-signature', color:'#2563eb' },
    informe:   { label:'Informe de Cierre Técnico',          icon:'file-alt',       color:'#6f42c1' },
    ficha:     { label:'Ficha Técnica de Materiales',        icon:'clipboard-list', color:'#0891b2' },
    garantia:  { label:'Certificado de Garantía',            icon:'award',          color:'#16a34a' },
    seguridad: { label:'Matriz de Riesgos / Trabajo Seguro', icon:'shield-alt',     color:'#dc2626' },
  };
  let html = '';
  getServiciosZona().forEach(s => {
    if (!s.docs || s.docs.length === 0) return;
    // Group by category
    const bycat = {};
    s.docs.forEach(d => { (bycat[d.categoria] = bycat[d.categoria] || []).push(d); });
    const catsHtml = Object.entries(bycat).map(([key, docs]) => {
      const m = CAT_META[key] || { label: key, icon:'file', color:'#64748b' };
      return `<div class="doc-categoria">
        <div class="doc-cat-header" style="border-left:3px solid ${m.color}">
          <i class="fas fa-${m.icon}" style="color:${m.color}"></i>
          <span>${m.label}</span>
          <span class="badge badge-pill badge-light ml-auto">${docs.length}</span>
        </div>
        <div class="doc-cat-body">${docs.map(d => `
          <div class="doc-item">
            <i class="fas fa-file-pdf doc-ico"></i>
            <div style="flex:1"><div class="doc-name">${d.nombre}</div><div class="doc-tipo">${d.size}</div></div>
            <button class="btn btn-xs btn-outline-primary ml-2"><i class="fas fa-download mr-1"></i>Descargar</button>
          </div>`).join('')}
        </div>
      </div>`;
    }).join('');
    html += `<div class="card mb-3">
      <div class="card-header d-flex align-items-center">
        <strong style="font-family:'Barlow Condensed',sans-serif;color:var(--blue)">${s.id}</strong>
        <span class="mx-2" style="color:#dee2e6">|</span>
        <span style="font-size:.85rem">${s.asunto}</span>
        <span class="ml-auto">${statusBadge(s.estado)}</span>
      </div>
      <div class="card-body">${catsHtml}</div>
    </div>`;
  });
  $('#portal-docs-list').html(html || '<div class="text-center py-5 text-muted"><i class="fas fa-folder-open fa-2x d-block mb-2"></i>No hay documentos disponibles aún.</div>');
}

// ══════════════════════════════════════════════════════
//  VER SERVICIO — PANEL DETALLE
// ══════════════════════════════════════════════════════
function verServicio(id) {
  const s = TODOS_SERVICIOS.find(x => x.id === id);
  if (!s) return;

  // Steps de progreso
  const STEPS = [
    { label:'Recibido',    icon:'inbox'       },
    { label:'En Revisión', icon:'search'      },
    { label:'Asignado',    icon:'user-check'  },
    { label:'En Ejecución',icon:'tools'       },
    { label:'Cerrado',     icon:'check-double'},
  ];
  const ORDER = ['Recibido','En Revisión','Asignado','En Ejecución','Cerrado'];
  const cur = ORDER.indexOf(s.estado);
  const stepsHtml = STEPS.map((st, i) => {
    const cls = i < cur ? 'done' : i === cur ? 'active' : '';
    return `<div class="p-step ${cls}">
      <div class="p-dot"><i class="fas fa-${st.icon}" style="font-size:.6rem"></i></div>
      <span>${st.label}</span>
    </div>`;
  }).join('');

  // Profesional
  const profHtml = s.profesional
    ? `<div class="prof-info-card">
        <div class="d-flex align-items-start" style="gap:.8rem">
          <div class="prof-avatar-lg">${s.profesional.initials}</div>
          <div style="flex:1">
            <div style="font-family:'Barlow Condensed',sans-serif;font-size:1.05rem;font-weight:700;color:var(--navy)">${s.profesional.nombre}</div>
            <div style="font-size:.78rem;color:#6c757d">${s.profesional.cargo}</div>
            <div class="mt-1">${s.profesional.especialidades.map(e=>`<span class="badge badge-light border mr-1" style="font-size:.68rem">${e}</span>`).join('')}</div>
            <div class="mt-1" style="font-size:.8rem">
              <i class="fas fa-phone mr-1 text-primary"></i>${s.profesional.telefono}
              &nbsp;&nbsp;<i class="fas fa-envelope mr-1 text-primary"></i>${s.profesional.email}
            </div>
          </div>
        </div>
        <div class="mt-2 pt-2" style="border-top:1px solid #c7d8f5">
          <button class="btn btn-sm btn-outline-primary w-100" onclick="verProfesionalPortal('${s.profesional.initials}')">
            <i class="fas fa-id-badge mr-2"></i>Ver perfil y documentación habilitante
          </button>
        </div>
      </div>`
    : `<div class="text-center py-3 text-muted" style="background:#f9fafb;border-radius:.5rem;font-size:.85rem">
        <i class="fas fa-user-clock fa-2x d-block mb-1 text-muted"></i>
        Profesional en proceso de asignación
      </div>`;

  // Timeline
  const tlHtml = s.timeline.map(t => {
    const cls = t.done ? (t.active ? 'active' : 'done') : 'pending';
    const bg  = t.done || t.active ? t.color : '#e5e7eb';
    return `<div class="tl-item ${!t.done && !t.active ? 'pending' : ''}">
      <div class="tl-dot" style="background:${bg}"><i class="fas fa-${t.icon}" style="font-size:.6rem"></i></div>
      <div class="tl-body">
        <div class="tl-event">${t.evento}${t.active ? ' <span class="badge badge-warning" style="font-size:.62rem;vertical-align:middle">En curso</span>' : ''}</div>
        <div class="tl-desc">${t.desc}</div>
        <div class="tl-fecha"><i class="fas fa-clock mr-1"></i>${t.fecha}</div>
      </div>
    </div>`;
  }).join('');

  // ── Registro Fotográfico ──
  const fotosPorTipo = { antes: [], durante: [], despues: [] };
  s.fotos.forEach(f => { if (fotosPorTipo[f.tipo]) fotosPorTipo[f.tipo].push(f); });
  const fotoGrupos = [
    { tipo:'antes',   label:'ANTES',   icon:'clock-rotate-left', color:'#334155' },
    { tipo:'durante', label:'DURANTE', icon:'tools',             color:'#c2410c' },
    { tipo:'despues', label:'DESPUÉS', icon:'check-circle',      color:'#059669' },
  ];
  let fotosHtml = '';
  if (s.fotos.length > 0) {
    fotosHtml = fotoGrupos.map(g => {
      const fotos = fotosPorTipo[g.tipo];
      if (!fotos.length) return '';
      return `<div class="mb-2">
        <div style="font-size:.7rem;font-weight:700;color:${g.color};letter-spacing:.5px;margin-bottom:.4rem">
          <i class="fas fa-${g.icon} mr-1"></i>${g.label} (${fotos.length})
        </div>
        <div class="photo-grid">${fotos.map(f=>`
          <div class="photo-thumb ${f.tipo}">
            <span class="ph-tag">${f.tipo.toUpperCase()}</span>
            <i class="fas fa-camera"></i>
            <div class="ph-label">${f.label}</div>
          </div>`).join('')}
        </div>
      </div>`;
    }).join('');
  } else {
    fotosHtml = `<div class="doc-pendiente"><i class="fas fa-camera mr-2"></i>Sin registro fotográfico aún — se adjuntará durante la ejecución</div>`;
  }

  // ── Documentación técnica y de prevención ──
  const DOC_CATEGORIAS = [
    { key:'recepcion', label:'Hoja de Recepción Firmada',            icon:'file-signature',  color:'#2563eb', badgeClass:'badge-primary' },
    { key:'informe',   label:'Informe de Cierre Técnico',            icon:'file-alt',        color:'#6f42c1', badgeClass:'badge-purple'  },
    { key:'ficha',     label:'Ficha Técnica de Materiales',          icon:'clipboard-list',  color:'#0891b2', badgeClass:'badge-info'    },
    { key:'garantia',  label:'Certificado de Garantía de Productos', icon:'award',           color:'#d97706', badgeClass:'badge-warning' },
    { key:'seguridad', label:'Matriz de Riesgos / Trabajo Seguro',   icon:'shield-alt',      color:'#dc2626', badgeClass:'badge-danger'  },
  ];
  const docsPorCat = {};
  (s.docs || []).forEach(d => {
    if (!docsPorCat[d.categoria]) docsPorCat[d.categoria] = [];
    docsPorCat[d.categoria].push(d);
  });
  let docsHtml = DOC_CATEGORIAS.map(cat => {
    const lista = docsPorCat[cat.key] || [];
    const tieneDoc = lista.length > 0;
    const itemsHtml = tieneDoc
      ? lista.map(d => `
        <div class="doc-item">
          <i class="fas fa-file-pdf doc-ico"></i>
          <div style="flex:1"><div class="doc-name">${d.nombre}</div><div class="doc-tipo">${d.size}</div></div>
          <button class="btn btn-xs btn-outline-primary ml-2"><i class="fas fa-download mr-1"></i>Descargar</button>
        </div>`).join('')
      : `<div class="doc-pendiente"><i class="fas fa-clock mr-1"></i>Pendiente de carga — disponible al cierre del servicio</div>`;
    return `<div class="doc-categoria mb-3">
      <div class="doc-cat-header" style="border-left:3px solid ${cat.color}">
        <i class="fas fa-${cat.icon} mr-2" style="color:${cat.color}"></i>
        <span style="font-weight:700;font-size:.82rem;color:var(--navy)">${cat.label}</span>
        <span class="ml-auto badge ${tieneDoc ? 'badge-success' : 'badge-secondary'}" style="font-size:.65rem">
          ${tieneDoc ? `<i class="fas fa-check mr-1"></i>${lista.length} archivo${lista.length>1?'s':''}` : 'Pendiente'}
        </span>
      </div>
      <div class="doc-cat-body">${itemsHtml}</div>
    </div>`;
  }).join('');

  // Fechas
  let fechasHtml = `<div class="col-6 mb-2"><label class="form-label-sm">Fecha solicitud</label><div style="font-size:.85rem">${s.fechaSolicitud}</div></div>`;
  if (s.fechaInicio)   fechasHtml += `<div class="col-6 mb-2"><label class="form-label-sm">Inicio trabajos</label><div style="font-size:.85rem">${s.fechaInicio}</div></div>`;
  if (s.fechaEstimada) fechasHtml += `<div class="col-6 mb-2"><label class="form-label-sm">Fecha estimada cierre</label><div style="font-size:.85rem;color:#fd7e14"><i class="fas fa-clock mr-1"></i>${s.fechaEstimada}</div></div>`;
  if (s.fechaTermino)  fechasHtml += `<div class="col-6 mb-2"><label class="form-label-sm">Fecha cierre</label><div style="font-size:.85rem;color:#198754"><i class="fas fa-check mr-1"></i>${s.fechaTermino}</div></div>`;

  const html = `
    <!-- ENCABEZADO -->
    <div class="mb-3 d-flex justify-content-between align-items-start">
      <div>
        <h4 style="font-family:'Barlow Condensed',sans-serif;color:var(--navy);margin:0;font-size:1.4rem">${s.id}</h4>
        <div style="font-size:.83rem;color:#6c757d">${s.tipo} &mdash; ${s.sucursal}</div>
      </div>
      <div class="text-right">${statusBadge(s.estado)}<div class="mt-1">${prioIcon(s.prioridad)}</div></div>
    </div>

    <!-- ESTADO BANNER -->
    <div class="estado-banner ${ebClass(s.estado)}">
      <i class="fas fa-circle" style="font-size:.5rem"></i>${s.estado.toUpperCase()}
      &nbsp;·&nbsp; Progreso: <strong>${s.progreso}%</strong>
    </div>

    <!-- PASOS -->
    <div class="form-section-title">Etapas del Servicio</div>
    <div class="progress-steps">${stepsHtml}</div>

    <!-- INFO SERVICIO -->
    <div class="form-section-title">Información del Servicio</div>
    <div class="row mb-3">
      <div class="col-12 mb-2"><label class="form-label-sm">Descripción</label><div style="font-size:.85rem;line-height:1.6">${s.descripcion}</div></div>
      <div class="col-12 mb-2"><label class="form-label-sm"><i class="fas fa-map-marker-alt mr-1 text-danger"></i>Dirección</label><div style="font-size:.85rem">${s.direccion}</div></div>
      ${fechasHtml}
    </div>

    <!-- PROFESIONAL -->
    <div class="form-section-title">Profesional a Cargo</div>
    <div class="mb-3">${profHtml}</div>

    <!-- TIMELINE -->
    <div class="form-section-title">Seguimiento de la Ejecución</div>
    <div class="mb-3">${tlHtml}</div>

    <!-- FOTOS -->
    <div class="form-section-title">Registro Fotográfico</div>
    <div class="mb-3">${fotosHtml}</div>

    <!-- DOCS -->
    <div class="form-section-title">Documentos del Servicio</div>
    <div class="mb-2">${docsHtml}</div>
  `;

  openPanel(`<i class="fas fa-search mr-2"></i>Seguimiento — ${s.id}`, html);
}

// ══════════════════════════════════════════════════════
//  NUEVO SERVICIO (desde portal cliente)
// ══════════════════════════════════════════════════════
function openNuevoServicio() {
  const html = `
    <div class="estado-banner eb-recibido mb-3">
      <i class="fas fa-info-circle"></i>
      Complete el formulario. Su solicitud será recibida y coordinada en un plazo máximo de 24 horas hábiles.
    </div>

    <div class="form-section-title">Tipo de Requerimiento</div>
    <div class="row mb-3">
      <div class="col-6 mb-2">
        <label class="form-label-sm">Tipo de servicio</label>
        <select class="form-control form-control-sm" id="ns-tipo">
          <option value="">-- Seleccione --</option>
          <option>Instalación</option>
          <option>Mantención</option>
          <option>Emergencia</option>
          <option>Certificación</option>
          <option>Inspección</option>
        </select>
      </div>
      <div class="col-6 mb-2">
        <label class="form-label-sm">Prioridad estimada</label>
        <select class="form-control form-control-sm" id="ns-prioridad">
          <option>Media</option>
          <option>Alta</option>
          <option>Baja</option>
        </select>
      </div>
      <div class="col-12 mb-2">
        <label class="form-label-sm">Título / Asunto</label>
        <input class="form-control form-control-sm" id="ns-asunto" placeholder="Ej: Corte de fibra sala de control Subestación Norte"/>
      </div>
      <div class="col-12 mb-2">
        <label class="form-label-sm">Descripción técnica del requerimiento</label>
        <textarea class="form-control form-control-sm" id="ns-descripcion" rows="4"
          placeholder="Detalle el problema o servicio requerido: qué ocurrió, qué se necesita, materiales estimados, urgencia operacional..."></textarea>
      </div>
    </div>

    <div class="form-section-title">Ubicación del Servicio</div>
    <div class="row mb-3">
      <div class="col-12 mb-2">
        <label class="form-label-sm">Sucursal / Instalación</label>
        <input class="form-control form-control-sm" id="ns-sucursal" placeholder="Ej: Subestación Norte, Planta Sur, Local Cerrillos..."/>
      </div>
      <div class="col-12 mb-2">
        <label class="form-label-sm"><i class="fas fa-map-marker-alt mr-1 text-danger"></i>Dirección exacta</label>
        <input class="form-control form-control-sm" id="ns-direccion" placeholder="Av. Ejemplo 1234, Comuna, Ciudad"/>
      </div>
      <div class="col-6 mb-2">
        <label class="form-label-sm">Latitud (opcional)</label>
        <input class="form-control form-control-sm" id="ns-lat" placeholder="-33.4567"/>
      </div>
      <div class="col-6 mb-2">
        <label class="form-label-sm">Longitud (opcional)</label>
        <input class="form-control form-control-sm" id="ns-lon" placeholder="-70.6543"/>
      </div>
      <div class="col-12 mb-2">
        <label class="form-label-sm">Referencia de acceso / contacto en terreno</label>
        <input class="form-control form-control-sm" id="ns-referencia" placeholder="Portería principal, preguntar por..."/>
      </div>
    </div>

    <div class="form-section-title">Contacto Responsable</div>
    <div class="row mb-3">
      <div class="col-6 mb-2">
        <label class="form-label-sm">Nombre</label>
        <input class="form-control form-control-sm" id="ns-contacto" value="${CLIENTE.contacto}"/>
      </div>
      <div class="col-6 mb-2">
        <label class="form-label-sm">Email</label>
        <input class="form-control form-control-sm" id="ns-email" value="${CLIENTE.email}"/>
      </div>
    </div>

    <div class="form-section-title">Adjuntos</div>
    <div class="border rounded p-3 text-center mb-4" style="border-style:dashed!important;background:#f8f9fa;cursor:pointer">
      <i class="fas fa-cloud-upload-alt fa-2x text-muted d-block mb-1"></i>
      <small class="text-muted">Arrastra o haz clic para subir planos, fotos, especificaciones</small><br/>
      <small style="font-size:.72rem;color:#9ca3af">(PDF, JPG, PNG, DWG)</small>
    </div>

    <button class="btn btn-accent btn-sm w-100" onclick="guardarNuevoServicio()">
      <i class="fas fa-paper-plane mr-2"></i>Enviar Solicitud de Servicio
    </button>
  `;
  openPanel('<i class="fas fa-plus-circle mr-2"></i>Solicitar Nuevo Servicio', html);
}

function guardarNuevoServicio() {
  const tipo      = $('#ns-tipo').val();
  const asunto    = $('#ns-asunto').val().trim();
  const desc      = $('#ns-descripcion').val().trim();
  const sucursal  = $('#ns-sucursal').val().trim();
  const direccion = $('#ns-direccion').val().trim();

  if (!tipo)      { _portalToast('Selecciona el tipo de servicio', 'warning'); return; }
  if (!asunto)    { _portalToast('Ingresa un título para la solicitud', 'warning'); return; }
  if (!sucursal)  { _portalToast('Ingresa la sucursal o instalación', 'warning'); return; }
  if (!direccion) { _portalToast('Ingresa la dirección del servicio', 'warning'); return; }

  const newId = `OT-2025-00${SERVICIOS.length + 3}`;
  const hoy   = new Date().toLocaleDateString('es-CL', { day:'2-digit', month:'2-digit', year:'numeric' });

  SERVICIOS.unshift({
    id:             newId,
    tipo,
    asunto:         asunto || `${tipo} — ${sucursal}`,
    descripcion:    desc || 'Sin descripción adicional.',
    direccion,
    sucursal,
    prioridad:      $('#ns-prioridad').val(),
    estado:         'Recibido',
    fechaSolicitud: hoy,
    progreso:       5,
    profesional:    null,
    timeline: [
      { fecha: hoy + ' (ahora)', evento: 'Solicitud recibida', desc: `Solicitud enviada por ${$('#ns-contacto').val()} — ${CLIENTE.nombre}.`, icon: 'paper-plane', color: '#6c757d', done: true },
      { fecha: 'En curso',       evento: 'Revisión técnica',   desc: 'El equipo de coordinación revisará los antecedentes y asignará un técnico.', icon: 'search', color: '#0d6efd', done: false, active: true },
      { fecha: 'Próximamente',   evento: 'Asignación técnico', desc: 'Se asignará el profesional adecuado según disponibilidad y habilitaciones.', icon: 'user-check', color: '#6c757d', done: false },
      { fecha: 'Próximamente',   evento: 'Ejecución',          desc: 'Trabajos en terreno.', icon: 'tools', color: '#6c757d', done: false },
      { fecha: 'Próximamente',   evento: 'Cierre y entrega',   desc: 'Informe técnico y hoja de recepción firmada.', icon: 'check-circle', color: '#6c757d', done: false },
    ],
    fotos: [],
    docs:  [],
  });

  closePanel();
  _portalToast(`Solicitud <strong>${newId}</strong> enviada correctamente. Le notificaremos por email.`, 'success');
  renderPortalDashboard();
  renderPortalServicios();
  $('#badge-servicios').text(SERVICIOS.length);
}

// ══════════════════════════════════════════════════════
//  PANEL PROFESIONAL
// ══════════════════════════════════════════════════════
function verProfesionalPortal(initials) {
  const p = PROF_DOCS[initials];
  if (!p) return;

  // Group docs by tipo
  const byTipo = {};
  p.docs.forEach(d => { (byTipo[d.tipo] = byTipo[d.tipo] || []).push(d); });

  const gruposHtml = Object.entries(byTipo).map(([tipo, docs]) => {
    const items = docs.map(d => {
      const sinVencimiento = !d.vence;
      const venceStr = sinVencimiento
        ? '<span style="font-size:.7rem;color:#94a3b8">Sin vencimiento</span>'
        : `<span class="prof-doc-vence"><i class="fas fa-calendar-check mr-1"></i>Vigente hasta ${d.vence}</span>`;
      return `<div class="prof-doc-item">
        <div class="prof-doc-ico"><i class="fas fa-${d.icon}"></i></div>
        <div class="prof-doc-info">
          <div class="prof-doc-nombre">${d.nombre}</div>
          ${venceStr}
        </div>
        <div class="prof-doc-actions">
          <span class="prof-doc-ok"><i class="fas fa-check-circle mr-1"></i>Vigente</span>
          <button class="btn btn-xs btn-outline-primary ml-2" title="Descargar"><i class="fas fa-download"></i></button>
        </div>
      </div>`;
    }).join('');
    return `<div class="prof-doc-grupo">
      <div class="prof-doc-grupo-header">${tipo}</div>
      ${items}
    </div>`;
  }).join('');

  const especialBadges = p.especialidades.map(e =>
    `<span class="badge badge-light border mr-1" style="font-size:.72rem">${e}</span>`).join('');

  const html = `
    <div class="prof-panel-hero">
      <div class="prof-panel-avatar">${p.initials || initials}</div>
      <div class="prof-panel-info">
        <div class="prof-panel-nombre">${p.nombre}</div>
        <div class="prof-panel-cargo">${p.cargo} · ${p.empresa}</div>
        <div class="prof-panel-rut">RUT ${p.rut}</div>
        <div class="mt-2">${especialBadges}</div>
      </div>
    </div>
    <div class="prof-panel-contacto">
      <span><i class="fas fa-phone mr-1 text-primary"></i>${p.telefono}</span>
      <span class="ml-3"><i class="fas fa-envelope mr-1 text-primary"></i>${p.email}</span>
    </div>
    <div class="prof-validado-banner">
      <i class="fas fa-shield-check mr-2"></i>
      <div>
        <div style="font-weight:700;font-size:.83rem">Profesional habilitado y verificado</div>
        <div style="font-size:.75rem;opacity:.85">Toda la documentación fue revisada y validada por el coordinador del servicio antes de la asignación.</div>
      </div>
    </div>
    <div class="px-3 pb-3">
      <div style="font-family:'Barlow Condensed',sans-serif;font-size:1rem;font-weight:700;color:var(--navy);letter-spacing:.3px;border-bottom:2px solid var(--accent);padding-bottom:.3rem;margin-bottom:.9rem">
        <i class="fas fa-folder-open mr-2" style="color:var(--accent)"></i>Documentación Habilitante
      </div>
      ${gruposHtml}
    </div>`;

  $('#profPanelContent').html(html);
  $('#profPanel').addClass('open');
  $('body').addClass('panel-open');
}

function closeProfPanel() {
  $('#profPanel').removeClass('open');
  // Only remove panel-open if main panel is also closed
  if (!$('#slidePanel').hasClass('open')) {
    $('body').removeClass('panel-open');
  }
}

function _portalToast(msg, type = 'success') {
  const icons = { success:'check-circle', danger:'times-circle', warning:'exclamation-triangle', info:'info-circle' };
  const t = $(`<div class="alert alert-${type} alert-dismissible shadow" style="position:fixed;top:65px;right:18px;z-index:99999;min-width:300px;border-radius:.5rem;animation:fadeInR .3s ease">
    <button type="button" class="close" data-dismiss="alert">&times;</button>
    <i class="fas fa-${icons[type]} mr-2"></i>${msg}</div>`);
  $('body').append(t);
  setTimeout(() => t.alert('close'), 5000);
}

const _s = document.createElement('style');
_s.textContent = '@keyframes fadeInR{from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}}';
document.head.appendChild(_s);

// ── INIT ──
$(document).ready(function () {
  renderPortalDashboard();
});

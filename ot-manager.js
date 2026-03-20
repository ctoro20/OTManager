// ══════════════════════════════════════════════════════
//  DATOS DE MUESTRA
// ══════════════════════════════════════════════════════
const TICKETS = [
  { id:'OT-2025-001', asunto:'Instalación punto de red - Subestación Norte', tipo:'Instalación', prioridad:'Alta', estado:'En Revisión', fecha:'2025-03-18', direccion:'Av. Libertador 4320, Santiago', solicitante:'CGE - Juan Pérez', descripcion:'Se requiere instalación de 3 puntos de red en sala de control de subestación norte. Incluye cableado estructurado cat6, patch panel y certificación.', origen:'email', asignado:'' },
  { id:'OT-2025-002', asunto:'Mantención red fibra óptica - Local Cerrillos', tipo:'Mantención', prioridad:'Media', estado:'Disponible', fecha:'2025-03-17', direccion:'Ruta 68 km 8, Cerrillos', solicitante:'CGE - Ana Torres', descripcion:'Revisión y reparación de empalme de fibra óptica dañado por trabajos civiles. Tramo de 120m afectado.', origen:'telefono', asignado:'' },
  { id:'OT-2025-003', asunto:'Emergencia - Corte de fibra Planta Sur', tipo:'Emergencia', prioridad:'Alta', estado:'Asignado', fecha:'2025-03-16', direccion:'Av. Central 8900, Maipú', solicitante:'CGE - Luis Rojas', descripcion:'Corte de fibra principal que afecta comunicaciones críticas planta sur. Requiere intervención inmediata.', origen:'telefono', asignado:'Pedro Fuentes' },
  { id:'OT-2025-004', asunto:'Instalación CCTV + red - Bodega Central', tipo:'Instalación', prioridad:'Media', estado:'Recibido', fecha:'2025-03-15', direccion:'Panamericana Norte 15200, Quilicura', solicitante:'CGE - María Soto', descripcion:'Instalación de 8 cámaras CCTV con red dedicada y grabador NVR. Incluye puntos de red para control de acceso.', origen:'email', asignado:'' },
  { id:'OT-2025-005', asunto:'Certificación puntos red - Oficinas Administrativas', tipo:'Mantención', prioridad:'Baja', estado:'En Ejecución', fecha:'2025-03-14', direccion:'Miraflores 222 piso 8, Santiago', solicitante:'CGE - Carlos Vega', descripcion:'Certificación de 45 puntos de red existentes con fluke. Actualización de documentación de red.', origen:'email', asignado:'Rodrigo Álvarez' },
  { id:'OT-2025-006', asunto:'Tendido fibra óptica - Torre Generación', tipo:'Instalación', prioridad:'Alta', estado:'Recibido', fecha:'2025-03-13', direccion:'Av. Vicuña Mackenna 4860, La Florida', solicitante:'CGE - Felipe Mora', descripcion:'Tendido de 850m de fibra óptica monomodo de 24 hilos entre torre de generación y sala de control.', origen:'email', asignado:'' },
];

const PROFESIONALES = [
  { id:'PRO-001', nombre:'Pedro Fuentes Vidal', rut:'14.328.541-7', cargo:'Técnico en Telecomunicaciones',
    especialidades:['Fibra Óptica','Cableado Estructurado','CCTV'], telefono:'+56 9 8765 4321', email:'p.fuentes@empresa.cl',
    habilitado: true, motivoBloqueo: '',
    docs:{
      licencia:       { vence:'2027-06-15', fechaCarga:'2024-06-10', archivo:'Licencia_B_PFuentes_2024.pdf'             },
      antecedentes:   { vence:'2026-07-01', fechaCarga:'2026-01-05', archivo:'Antecedentes_PFuentes_2026.pdf'           },
      médico:         { vence:'2026-05-20', fechaCarga:'2025-05-22', archivo:'ExamenMedico_PFuentes_2025.pdf'           },
      psicotécnico:   { vence:'2026-06-30', fechaCarga:'2025-07-02', archivo:'Psicotecnico_PFuentes_2025.pdf'           },
      prevención:     { vence:'2026-04-10', fechaCarga:'2025-04-12', archivo:'PrevencionRiesgos_PFuentes_2025.pdf'      },
      altura:         { vence:'2026-12-01', fechaCarga:'2025-12-03', archivo:'TrabajoAltura_PFuentes_2025.pdf'          },
      cse:            { vence:'2027-01-15', fechaCarga:'2025-01-18', archivo:'CSE_PFuentes_2025.pdf'                    },
      mutual:         { vence: null,        fechaCarga:'2023-03-01', archivo:'AfilMutual_PFuentes.pdf'                  },
      perfil_altura:  { vence:'2026-09-01', fechaCarga:'2025-09-04', archivo:'PerfilAlturaSEC_PFuentes_2025.pdf'        },
      induccion:      { vence:'2026-12-31', fechaCarga:'2026-01-08', archivo:'InduccionFaena_PFuentes_2026.pdf'         },
    },
  },
  { id:'PRO-002', nombre:'Rodrigo Álvarez Pinto', rut:'12.875.336-K', cargo:'Instalador de Redes Eléctricas',
    especialidades:['Electricidad BT','Redes LAN','Certificación Fluke'], telefono:'+56 9 7654 3210', email:'r.alvarez@empresa.cl',
    habilitado: false, motivoBloqueo: 'Documentos vencidos: Trabajo en Altura, Perfil Altura SEC. Inducción de faena pendiente.',
    docs:{
      licencia:       { vence:'2027-03-20', fechaCarga:'2025-03-22', archivo:'Licencia_B_RAlvarez_2025.pdf'             },
      antecedentes:   { vence:'2026-01-20', fechaCarga:'2025-01-22', archivo:'Antecedentes_RAlvarez_2025.pdf'           },
      médico:         { vence:'2026-04-05', fechaCarga:'2025-04-07', archivo:'ExamenMedico_RAlvarez_2025.pdf'           },
      psicotécnico:   { vence:'2026-08-14', fechaCarga:'2025-08-16', archivo:'Psicotecnico_RAlvarez_2025.pdf'           },
      prevención:     { vence:'2026-02-10', fechaCarga:'2025-02-12', archivo:'PrevencionRiesgos_RAlvarez_2025.pdf'      },
      altura:         { vence:'2025-03-01', fechaCarga:'2024-03-05', archivo:'TrabajoAltura_RAlvarez_2024.pdf'          },
      cse:            { vence:'2026-06-30', fechaCarga:'2025-07-02', archivo:'CSE_RAlvarez_2025.pdf'                    },
      mutual:         { vence: null,        fechaCarga:'2023-05-10', archivo:'AfilMutual_RAlvarez.pdf'                  },
      perfil_altura:  { vence:'2025-03-01', fechaCarga:'2024-03-05', archivo:'PerfilAlturaSEC_RAlvarez_2024.pdf'        },
      induccion:      { vence: null,        fechaCarga: null,        archivo: null                                      },
    },
  },
  { id:'PRO-003', nombre:'Gloria Ramírez Torres', rut:'16.941.028-3', cargo:'Ingeniera en Telecomunicaciones',
    especialidades:['Fibra Óptica','Diseño Redes','Inspección Técnica','Certificación Fluke'], telefono:'+56 9 6543 2109', email:'g.ramirez@empresa.cl',
    habilitado: true, motivoBloqueo: '',
    docs:{
      licencia:       { vence:'2028-01-10', fechaCarga:'2024-01-15', archivo:'Licencia_B_GRamirez_2024.pdf'             },
      antecedentes:   { vence:'2027-03-15', fechaCarga:'2026-03-17', archivo:'Antecedentes_GRamirez_2026.pdf'           },
      médico:         { vence:'2027-08-22', fechaCarga:'2026-08-24', archivo:'ExamenMedico_GRamirez_2026.pdf'           },
      psicotécnico:   { vence:'2027-09-30', fechaCarga:'2026-10-01', archivo:'Psicotecnico_GRamirez_2026.pdf'           },
      prevención:     { vence:'2027-05-20', fechaCarga:'2026-05-22', archivo:'PrevencionRiesgos_GRamirez_2026.pdf'      },
      altura:         { vence:'2027-07-15', fechaCarga:'2026-07-17', archivo:'TrabajoAltura_GRamirez_2026.pdf'          },
      cse:            { vence:'2028-01-05', fechaCarga:'2026-01-07', archivo:'CSE_GRamirez_2026.pdf'                    },
      mutual:         { vence: null,        fechaCarga:'2023-02-15', archivo:'AfilMutual_GRamirez.pdf'                  },
      perfil_altura:  { vence:'2027-11-30', fechaCarga:'2026-12-01', archivo:'PerfilAlturaSEC_GRamirez_2026.pdf'        },
      induccion:      { vence:'2027-12-31', fechaCarga:'2026-12-15', archivo:'InduccionFaena_GRamirez_2026.pdf'         },
    },
  },
];

const EMAILS_MOCK = [
  { id:1, de:'juan.perez@cge.cl', asunto:'Solicitud instalación red - Subestación Norte', preview:'Estimados, necesitamos instalar 3 puntos de red en sala de control...', fecha:'Hoy 09:15', leido:false, body:'Estimados,\n\nNecesitamos instalar 3 puntos de red en la sala de control de la Subestación Norte ubicada en Av. Libertador 4320, Santiago.\n\nEspecificaciones:\n- Cableado estructurado Cat6\n- 3 puntos dobles (6 tomas)\n- Patch panel 24 puertos\n- Certificación fluke\n\nPrioridad: ALTA - operación depende de esta conexión\n\nQuedo a disposición.\nJuan Pérez - CGE Operaciones' },
  { id:2, de:'ana.torres@cge.cl', asunto:'Mantención urgente fibra óptica Cerrillos', preview:'Se detectó daño en empalme de fibra óptica por trabajos...', fecha:'Hoy 08:42', leido:false, body:'Buenos días,\n\nSe detectó daño en empalme de fibra óptica en Ruta 68 km 8, Cerrillos, producto de trabajos de excavación realizados por contratista civil.\n\nTramo afectado: ~120m, 24 hilos\nImpacto: comunicaciones entre subestación y centro de control\n\nNecesitamos intervención esta semana.\n\nAna Torres - CGE Mantenimiento' },
  { id:3, de:'carlos.vega@cge.cl', asunto:'Certificación anual puntos de red - Miraflores', preview:'Conforme a programa anual de mantención se requiere certificar...', fecha:'Ayer 16:30', leido:true, body:'Estimado equipo,\n\nConforme al programa anual de mantención se requiere certificar 45 puntos de red en oficinas administrativas piso 8, Miraflores 222.\n\nDocumentación adjunta: planos de red existente, informe certificación anterior 2024.\n\nSin urgencia, coordinar para próximas 2 semanas.\n\nCarlos Vega - CGE TI' },
  { id:4, de:'felipe.mora@cge.cl', asunto:'Tendido fibra nueva - Torre Generación', preview:'Proyecto nuevo de tendido fibra óptica 850 metros...', fecha:'Ayer 11:20', leido:true, body:'Hola,\n\nNecesitamos cotizar y ejecutar tendido de fibra óptica monomodo 24 hilos en Torre Generación, La Florida.\n\nTrecho aproximado: 850 metros\nEntre: Torre de Generación ↔ Sala de Control\nIncluir: empalmes, bandejas portacables y pruebas OTDR\n\nAdjunto planos de ruta tentativa.\n\nFelipe Mora - CGE Generación' },
];

const CHECKLIST_VALIDACION = [
  'Dirección exacta del servicio verificada',
  'Coordenadas GPS registradas',
  'Nombre y contacto del solicitante confirmado',
  'Tipo de servicio claramente definido',
  'Descripción técnica completa',
  'Planos o croquis adjuntos',
  'Fotografías del punto (mínimo 2)',
  'Materiales requeridos identificados',
  'Acceso al lugar confirmado',
  'Permisos de acceso gestionados',
  'Especificaciones técnicas completas',
  'Plazo de ejecución definido',
];

const DOCS_INDUSTRIA = [
  { key:'licencia',      label:'Licencia Conducir Clase B',              grupo:'Habilitaciones', icon:'car',             obligatorio:true  },
  { key:'antecedentes',  label:'Certificado de Antecedentes',            grupo:'Administrativo', icon:'file-contract',   obligatorio:true  },
  { key:'médico',        label:'Examen Médico Ocupacional',              grupo:'Salud',          icon:'heartbeat',       obligatorio:true  },
  { key:'psicotécnico',  label:'Examen Psicotécnico',                    grupo:'Salud',          icon:'brain',           obligatorio:true  },
  { key:'prevención',    label:'Curso Prevención de Riesgos',            grupo:'Seguridad',      icon:'hard-hat',        obligatorio:true  },
  { key:'altura',        label:'Trabajo en Altura (ACHS/Mutual)',        grupo:'Seguridad',      icon:'mountain',        obligatorio:true  },
  { key:'mutual',        label:'Afiliación Mutual de Seguridad',         grupo:'Seguridad',      icon:'shield-alt',      obligatorio:true  },
  { key:'cse',           label:'Curso Seguridad Eléctrica (CSE)',        grupo:'Eléctrico',      icon:'bolt',            obligatorio:true  },
  { key:'perfil_altura', label:'Perfil Altura SEC',                      grupo:'Eléctrico',      icon:'plug',            obligatorio:false },
  { key:'induccion',     label:'Inducción de Faena / Contratista',       grupo:'Acceso',         icon:'clipboard-check', obligatorio:false },
];

// ══════════════════════════════════════════════════════
//  DOC HELPERS
// ══════════════════════════════════════════════════════
const HOY = new Date('2026-03-20');

function docStatus(doc) {
  if (!doc || !doc.archivo) return 'falta';
  if (!doc.vence)           return 'ok';       // sin vencimiento (mutual)
  const dias = Math.round((new Date(doc.vence) - HOY) / 86400000);
  if (dias < 0)   return 'vencido';
  if (dias <= 45) return 'alerta';
  return 'ok';
}

function diasRestantes(vence) {
  if (!vence) return null;
  return Math.round((new Date(vence) - HOY) / 86400000);
}

function fmtFecha(iso) {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

function getDocMeta(key, doc) {
  const config = DOCS_INDUSTRIA.find(item => item.key === key) || {};
  const status = docStatus(doc);
  return {
    ...doc,
    key,
    nombre: config.label || key,
    obligatorio: Boolean(config.obligatorio),
    grupo: config.grupo || 'General',
    status,
    falta: status === 'falta',
    alerta: status === 'alerta',
    vencido: status === 'vencido',
    sinVence: Boolean(doc?.archivo && !doc?.vence),
  };
}

function getEstadoProf(p) {
  const obligatorios = DOCS_INDUSTRIA.filter(d => d.obligatorio).map(d => d.key);
  let bloqueado = false, advertencia = false;
  for (const key of obligatorios) {
    const s = docStatus(p.docs[key]);
    if (s === 'vencido' || s === 'falta') { bloqueado = true; break; }
    if (s === 'alerta') advertencia = true;
  }
  if (!p.habilitado) return 'bloqueado';
  return bloqueado ? 'bloqueado' : advertencia ? 'advertencia' : 'habilitado';
}

function habBadge(estado) {
  if (estado === 'habilitado')  return `<span class="hab-badge hab-ok"><i class="fas fa-check-circle mr-1"></i>Habilitado</span>`;
  if (estado === 'advertencia') return `<span class="hab-badge hab-warn"><i class="fas fa-exclamation-triangle mr-1"></i>Advertencia</span>`;
  return `<span class="hab-badge hab-block"><i class="fas fa-ban mr-1"></i>Bloqueado</span>`;
}

function docStatusChip(st) {
  if (st === 'ok')      return `<span class="doc-chip doc-chip-ok"><i class="fas fa-check-circle mr-1"></i>Vigente</span>`;
  if (st === 'alerta')  return `<span class="doc-chip doc-chip-warn"><i class="fas fa-clock mr-1"></i>Por vencer</span>`;
  if (st === 'vencido') return `<span class="doc-chip doc-chip-venc"><i class="fas fa-times-circle mr-1"></i>Vencido</span>`;
  return `<span class="doc-chip doc-chip-falta"><i class="fas fa-minus-circle mr-1"></i>Faltante</span>`;
}

// ══════════════════════════════════════════════════════
//  UTILIDADES
// ══════════════════════════════════════════════════════
function statusBadge(s) {
  const map = { 'Recibido':'recibido','En Revisión':'revision','Disponible':'disponible','Asignado':'asignado','En Ejecución':'ejecucion','Cerrado':'cerrado','Rechazado':'rechazado' };
  return `<span class="badge badge-${map[s]||'secondary'} badge-pill-sm">${s}</span>`;
}

function prioIcon(p) {
  const map = { Alta:'text-danger fa-arrow-up', Media:'text-warning fa-minus', Baja:'text-success fa-arrow-down' };
  return `<span class="${p==='Alta'?'text-danger':p==='Media'?'text-warning':'text-success'}" style="font-size:.8rem;font-weight:700"><i class="fas ${map[p]||'fa-minus'} mr-1"></i>${p}</span>`;
}

function showToast(msg, type='success') {
  const icons = { success:'check-circle', danger:'times-circle', warning:'exclamation-triangle', info:'info-circle' };
  const t = $(`<div class="alert alert-${type} alert-dismissible shadow" style="position:fixed;top:65px;right:18px;z-index:99999;min-width:290px;border-radius:.5rem;animation:fadeInR .3s ease">
    <button type="button" class="close" data-dismiss="alert">&times;</button>
    <i class="fas fa-${icons[type]} mr-2"></i>${msg}</div>`);
  $('body').append(t);
  setTimeout(() => t.alert('close'), 4000);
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
  $('#panelOverlay').removeClass('show');
  $('body').removeClass('panel-open');
}

function showPage(name) {
  $('.section-page').removeClass('active');
  $(`#page-${name}`).addClass('active');
  $('.nav-sidebar .nav-link').removeClass('active');
  $(`.nav-link[onclick="showPage('${name}')"]`).addClass('active');
  if (name === 'kanban')        renderKanban();
  if (name === 'profesionales') renderProfesionales();
  if (name === 'tickets')       renderTicketsTable();
  if (name === 'inbox')         renderInbox();
  if (name === 'dashboard')     renderDashboard();
}

function docBadge(doc) {
  if (doc.falta)   return `<span class="doc-badge doc-falta"><i class="fas fa-times-circle mr-1"></i>${doc.nombre}</span>`;
  if (doc.vencido) return `<span class="doc-badge doc-vencido"><i class="fas fa-times-circle mr-1"></i>${doc.nombre}<small class="ml-1">${doc.vence}</small></span>`;
  if (doc.alerta)  return `<span class="doc-badge doc-vence"><i class="fas fa-exclamation-triangle mr-1"></i>${doc.nombre}<small class="ml-1">${doc.vence}</small></span>`;
  return `<span class="doc-badge doc-ok"><i class="fas fa-check-circle mr-1"></i>${doc.nombre}${doc.sinVence ? '' : ' <small>' + doc.vence + '</small>'}</span>`;
}

// ══════════════════════════════════════════════════════
//  DASHBOARD
// ══════════════════════════════════════════════════════
function renderDashboard() {
  // tickets recientes
  let rows = '';
  TICKETS.slice(0, 5).forEach(t => {
    const pc = t.prioridad === 'Alta' ? 'priority-alta' : t.prioridad === 'Media' ? 'priority-media' : 'priority-baja';
    rows += `<tr class="${pc}">
      <td><strong style="font-family:'Barlow Condensed',sans-serif;color:var(--blue)">${t.id}</strong></td>
      <td style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${t.asunto}</td>
      <td>${prioIcon(t.prioridad)}</td>
      <td>${statusBadge(t.estado)}</td>
      <td style="font-size:.78rem;color:#6c757d">${t.fecha}</td>
      <td><button class="btn btn-xs btn-outline-primary" onclick="verTicket('${t.id}')"><i class="fas fa-eye"></i></button></td>
    </tr>`;
  });
  $('#dashTicketsBody').html(rows);

  // alertas docs
  let alerts = '';
  PROFESIONALES.forEach(p => {
    DOCS_INDUSTRIA.forEach(({ key }) => {
      const d = getDocMeta(key, p.docs[key]);
      if (d.vencido || d.alerta || d.falta) {
        const cls = d.vencido ? 'danger' : d.alerta ? 'warning' : 'secondary';
        const ico = d.vencido ? 'times-circle' : d.alerta ? 'exclamation-triangle' : 'question-circle';
        alerts += `<div class="email-item">
          <div class="d-flex align-items-center gap-2">
            <i class="fas fa-${ico} text-${cls} mr-2"></i>
            <div>
              <div class="email-subject">${p.nombre}</div>
              <div class="email-from">${d.nombre} ${d.vence ? '— vence ' + d.vence : d.falta ? '— no registrado' : ''}</div>
            </div>
            <button class="btn btn-xs btn-outline-${cls} ml-auto" onclick="showPage('profesionales')">Ver</button>
          </div>
        </div>`;
      }
    });
  });
  $('#docAlertList').html(alerts || '<div class="p-3 text-success text-center"><i class="fas fa-check-circle mr-1"></i>Todos los documentos vigentes</div>');
}

// ══════════════════════════════════════════════════════
//  INBOX
// ══════════════════════════════════════════════════════
function renderInbox() {
  let html = '';
  EMAILS_MOCK.forEach(e => {
    html += `<div class="email-item ${e.leido ? '' : 'unread'}" onclick="viewEmail(${e.id})">
      <div class="d-flex justify-content-between">
        <span class="email-subject">${e.asunto}</span>
        <small style="color:#9ca3af;font-size:.72rem;white-space:nowrap ml-2">${e.fecha}</small>
      </div>
      <div class="email-from"><i class="fas fa-user mr-1"></i>${e.de}</div>
      <div class="email-preview">${e.preview}</div>
    </div>`;
  });
  $('#emailList').html(html);
}

function viewEmail(id) {
  const e = EMAILS_MOCK.find(x => x.id === id);
  if (!e) return;
  e.leido = true;
  renderInbox();
  $('#emailViewTitle').html(`<i class="fas fa-envelope-open mr-2"></i>${e.asunto}`);
  $('#emailViewBody').html(`
    <div class="mb-3" style="background:#f8f9fa;border-radius:.4rem;padding:.8rem;font-size:.83rem">
      <div><strong>De:</strong> ${e.de}</div>
      <div><strong>Fecha:</strong> ${e.fecha}</div>
    </div>
    <pre style="font-family:'Barlow',sans-serif;font-size:.85rem;white-space:pre-wrap;line-height:1.6">${e.body}</pre>
    <hr/>
    <div class="text-center">
      <button class="btn btn-accent btn-sm" onclick="convertirEmailATicket(${e.id})">
        <i class="fas fa-ticket-alt mr-2"></i>Convertir en Ticket OT
      </button>
    </div>
  `);
}

function convertirEmailATicket(id) {
  const e = EMAILS_MOCK.find(x => x.id === id);
  openNuevoTicket(e);
}

// ══════════════════════════════════════════════════════
//  TICKETS TABLE
// ══════════════════════════════════════════════════════
function renderTicketsTable() {
  let rows = '';
  TICKETS.forEach(t => {
    const pc = t.prioridad === 'Alta' ? 'priority-alta' : t.prioridad === 'Media' ? 'priority-media' : 'priority-baja';
    rows += `<tr class="${pc}">
      <td><strong style="font-family:'Barlow Condensed',sans-serif;color:var(--blue);font-size:.95rem">${t.id}</strong></td>
      <td style="max-width:220px"><div style="font-weight:600;font-size:.84rem">${t.asunto}</div><small class="text-muted">${t.tipo}</small></td>
      <td style="font-size:.78rem;max-width:140px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${t.direccion}</td>
      <td><span class="badge badge-light border" style="font-size:.72rem">${t.tipo}</span></td>
      <td>${prioIcon(t.prioridad)}</td>
      <td>${statusBadge(t.estado)}</td>
      <td style="font-size:.78rem">${t.asignado || '<span class="text-muted">Sin asignar</span>'}</td>
      <td style="font-size:.78rem;color:#6c757d">${t.fecha}</td>
      <td>
        <button class="btn btn-xs btn-info mr-1" onclick="verTicket('${t.id}')" title="Ver"><i class="fas fa-eye"></i></button>
        <button class="btn btn-xs btn-warning mr-1" title="Editar"><i class="fas fa-edit"></i></button>
        <button class="btn btn-xs btn-success" title="Validar checklist" onclick="abrirChecklist('${t.id}')"><i class="fas fa-clipboard-check"></i></button>
      </td>
    </tr>`;
  });
  $('#ticketsTableBody').html(rows);
  $('#ticketsCount').text(`Mostrando ${TICKETS.length} de ${TICKETS.length} tickets`);
}

// ══════════════════════════════════════════════════════
//  VER TICKET (SLIDE PANEL)
// ══════════════════════════════════════════════════════
function verTicket(id) {
  const t = TICKETS.find(x => x.id === id);
  if (!t) return;
  const html = `
    <div class="mb-3 d-flex justify-content-between align-items-start">
      <div>
        <h4 style="font-family:'Barlow Condensed',sans-serif;color:var(--navy);margin:0">${t.id}</h4>
        <div style="font-size:.82rem;color:#6c757d">${t.tipo} &mdash; ${t.fecha}</div>
      </div>
      <div>${statusBadge(t.estado)} ${prioIcon(t.prioridad)}</div>
    </div>
    <div class="mb-3">
      <div class="form-section-title">Información del Servicio</div>
      <div class="row">
        <div class="col-12 mb-2"><label class="form-label-sm">Asunto</label><div style="font-weight:600">${t.asunto}</div></div>
        <div class="col-12 mb-2"><label class="form-label-sm">Descripción</label><div style="font-size:.87rem;line-height:1.6">${t.descripcion}</div></div>
        <div class="col-12 mb-2"><label class="form-label-sm"><i class="fas fa-map-marker-alt mr-1 text-danger"></i>Dirección</label><div>${t.direccion}</div></div>
        <div class="col-6 mb-2"><label class="form-label-sm">Solicitante</label><div style="font-size:.87rem">${t.solicitante}</div></div>
        <div class="col-6 mb-2"><label class="form-label-sm">Origen</label><div><span class="badge badge-light border">${t.origen === 'email' ? '<i class=\'fas fa-envelope mr-1\'></i>Email' : '<i class=\'fas fa-phone mr-1\'></i>Teléfono'}</span></div></div>
      </div>
    </div>
    <div class="mb-3">
      <div class="form-section-title">Asignación</div>
      ${t.asignado
        ? `<div class="d-flex align-items-center gap-2"><div class="prof-avatar mr-2" style="width:36px;height:36px;font-size:1rem">${t.asignado.split(' ').map(x => x[0]).join('').substring(0, 2)}</div><strong>${t.asignado}</strong></div>`
        : `<div class="mb-2 text-muted" style="font-size:.85rem">Sin asignar</div>
           <select class="form-control form-control-sm mb-2"><option value="">-- Seleccionar profesional --</option>${PROFESIONALES.map(p => `<option>${p.nombre}</option>`).join('')}</select>
           <button class="btn btn-sm btn-accent"><i class="fas fa-user-check mr-1"></i>Asignar</button>`
      }
    </div>
    <div class="mb-3">
      <div class="form-section-title">Cambiar Estado</div>
      <div class="d-flex flex-wrap gap-1" style="gap:.4rem">
        ${['Recibido','En Revisión','Disponible','Asignado','En Ejecución','Cerrado','Rechazado'].map(s =>
          `<button class="btn btn-sm ${s === t.estado ? 'btn-primary' : 'btn-outline-secondary'}" onclick="cambiarEstado('${t.id}','${s}')">${s}</button>`
        ).join('')}
      </div>
    </div>
    <div class="mb-3">
      <div class="form-section-title">Checklist de Validación</div>
      <div style="font-size:.8rem;color:#6c757d" class="mb-1">Completa los antecedentes antes de publicar como "Disponible"</div>
      <button class="btn btn-sm btn-outline-primary w-100" onclick="abrirChecklist('${t.id}')"><i class="fas fa-clipboard-check mr-1"></i>Abrir Checklist</button>
    </div>
    <div>
      <div class="form-section-title">Historial</div>
      <div class="timeline-item"><div class="timeline-dot" style="background:#198754"></div><strong>Ticket creado</strong><div class="text-muted">Por Carlos Méndez &mdash; ${t.fecha}</div></div>
      <div class="timeline-item"><div class="timeline-dot" style="background:#0d6efd"></div><strong>Recibido por coordinador</strong><div class="text-muted">Verificación inicial &mdash; ${t.fecha}</div></div>
    </div>
  `;
  openPanel(`<i class="fas fa-ticket-alt mr-2"></i>${t.id}`, html);
}

function cambiarEstado(id, nuevoEstado) {
  const t = TICKETS.find(x => x.id === id);
  if (t) {
    t.estado = nuevoEstado;
    verTicket(id);
    renderTicketsTable();
    showToast(`Estado cambiado a <strong>${nuevoEstado}</strong>`, 'success');
  }
}

// ══════════════════════════════════════════════════════
//  CHECKLIST
// ══════════════════════════════════════════════════════
function abrirChecklist(id) {
  const t = TICKETS.find(x => x.id === id);
  let items = CHECKLIST_VALIDACION.map((item, i) => `
    <div class="checklist-item" id="ci_${i}">
      <input type="checkbox" id="chk_${i}" onchange="updateChecklist()"/>
      <label for="chk_${i}">${item}</label>
    </div>`).join('');
  const html = `
    <div class="mb-2"><strong>${t.id}</strong> — ${t.asunto}</div>
    <div class="mb-1 d-flex justify-content-between"><span style="font-size:.8rem;font-weight:600">Progreso</span><span style="font-size:.8rem" id="chkCount">0 / ${CHECKLIST_VALIDACION.length}</span></div>
    <div class="checklist-progress mb-3"><div class="checklist-fill" id="chkFill" style="width:0%"></div></div>
    <div id="checklistItems">${items}</div>
    <hr/>
    <button class="btn btn-accent btn-sm w-100" onclick="completarChecklist('${id}')"><i class="fas fa-check-double mr-2"></i>Validar y Cambiar a Disponible</button>
  `;
  openPanel(`<i class="fas fa-clipboard-check mr-2"></i>Checklist — ${id}`, html);
}

function updateChecklist() {
  const total = $('[id^=chk_]').length;
  const checked = $('[id^=chk_]:checked').length;
  $('#chkCount').text(`${checked} / ${total}`);
  $('#chkFill').css('width', `${(checked / total * 100).toFixed(0)}%`);
  $('[id^=chk_]').each(function(i) {
    $(`#ci_${i}`).toggleClass('checked', this.checked);
  });
}

function completarChecklist(id) {
  const total = $('[id^=chk_]').length;
  const checked = $('[id^=chk_]:checked').length;
  if (checked < total) { showToast('Debes completar todos los ítems del checklist', 'warning'); return; }
  cambiarEstado(id, 'Disponible');
  showToast(`✓ Ticket <strong>${id}</strong> validado y disponible para asignar`, 'success');
  closePanel();
}

// ══════════════════════════════════════════════════════
//  NUEVO TICKET
// ══════════════════════════════════════════════════════
function openNuevoTicket(emailData) {
  const asunto = emailData ? emailData.asunto : '';
  const body   = emailData ? emailData.body   : '';
  const de     = emailData ? emailData.de     : '';
  const html = `
    <div class="form-section-title">Datos del Solicitante</div>
    <div class="row mb-3">
      <div class="col-6">
        <label class="form-label-sm">Origen del requerimiento</label>
        <select class="form-control form-control-sm">
          <option ${emailData ? 'selected' : ''}>Email</option>
          <option ${!emailData ? 'selected' : ''}>Teléfono</option>
          <option>Directo</option><option>Sistema</option>
        </select>
      </div>
      <div class="col-6">
        <label class="form-label-sm">Solicitante (nombre)</label>
        <input class="form-control form-control-sm" value="${de || ''}" placeholder="Nombre del solicitante"/>
      </div>
    </div>
    <div class="form-section-title">Información del Servicio</div>
    <div class="row mb-2">
      <div class="col-12 mb-2">
        <label class="form-label-sm">Asunto / Título</label>
        <input class="form-control form-control-sm" value="${asunto}" placeholder="Breve descripción del servicio requerido"/>
      </div>
      <div class="col-6 mb-2">
        <label class="form-label-sm">Tipo de Servicio</label>
        <select class="form-control form-control-sm">
          <option>Instalación</option><option>Mantención</option><option>Emergencia</option><option>Certificación</option><option>Inspección</option>
        </select>
      </div>
      <div class="col-6 mb-2">
        <label class="form-label-sm">Prioridad</label>
        <select class="form-control form-control-sm">
          <option>Alta</option><option>Media</option><option>Baja</option>
        </select>
      </div>
      <div class="col-12 mb-2">
        <label class="form-label-sm">Descripción técnica del requerimiento</label>
        <textarea class="form-control form-control-sm" rows="4" placeholder="Especificaciones, materiales, alcance...">${body ? body.split('\n').slice(2).join('\n') : ''}</textarea>
      </div>
    </div>
    <div class="form-section-title">Ubicación</div>
    <div class="row mb-3">
      <div class="col-12 mb-2">
        <label class="form-label-sm"><i class="fas fa-map-marker-alt mr-1 text-danger"></i>Dirección exacta</label>
        <input class="form-control form-control-sm" placeholder="Av. Ejemplo 1234, Comuna, Ciudad"/>
      </div>
      <div class="col-6 mb-2">
        <label class="form-label-sm">Latitud</label>
        <input class="form-control form-control-sm" placeholder="-33.4567"/>
      </div>
      <div class="col-6 mb-2">
        <label class="form-label-sm">Longitud</label>
        <input class="form-control form-control-sm" placeholder="-70.6543"/>
      </div>
      <div class="col-12 mb-2">
        <label class="form-label-sm">Referencia de acceso / punto de contacto en terreno</label>
        <input class="form-control form-control-sm" placeholder="Portería norte, preguntar por..."/>
      </div>
    </div>
    <div class="form-section-title">Adjuntos</div>
    <div class="mb-3">
      <div class="border rounded p-3 text-center" style="border-style:dashed!important;background:#f8f9fa;cursor:pointer">
        <i class="fas fa-cloud-upload-alt fa-2x text-muted d-block mb-1"></i>
        <small class="text-muted">Arrastra o haz clic para subir planos, fotos, especificaciones</small><br/>
        <small style="font-size:.72rem;color:#9ca3af">(PDF, JPG, PNG, DWG)</small>
      </div>
    </div>
    <button class="btn btn-accent btn-sm w-100" onclick="guardarNuevoTicket()">
      <i class="fas fa-save mr-2"></i>Guardar Ticket
    </button>
  `;
  openPanel('<i class="fas fa-plus mr-2"></i>Nuevo Ticket OT', html);
}

function guardarNuevoTicket() {
  const newId = `OT-2025-00${TICKETS.length + 1}`;
  TICKETS.push({ id:newId, asunto:'Nuevo ticket registrado', tipo:'Instalación', prioridad:'Media', estado:'Recibido', fecha:new Date().toISOString().split('T')[0], direccion:'Por completar', solicitante:'', descripcion:'', origen:'manual', asignado:'' });
  closePanel();
  showToast(`Ticket <strong>${newId}</strong> creado correctamente`, 'success');
  renderTicketsTable();
  renderDashboard();
}

// ══════════════════════════════════════════════════════
//  KANBAN
// ══════════════════════════════════════════════════════
const KANBAN_COLS = [
  { key:'Recibido',     color:'#6c757d' },
  { key:'En Revisión',  color:'#0d6efd' },
  { key:'Disponible',   color:'#198754' },
  { key:'Asignado',     color:'#0dcaf0' },
  { key:'En Ejecución', color:'#fd7e14' },
  { key:'Cerrado',      color:'#6f42c1' },
];

function renderKanban() {
  let html = '';
  KANBAN_COLS.forEach(col => {
    const items = TICKETS.filter(t => t.estado === col.key);
    let cards = items.map(t => `
      <div class="kanban-card" onclick="verTicket('${t.id}')">
        <div class="ot-id">${t.id}</div>
        <div style="font-size:.8rem;font-weight:600;margin:.2rem 0;line-height:1.3">${t.asunto.substring(0, 55)}${t.asunto.length > 55 ? '...' : ''}</div>
        <div class="d-flex justify-content-between align-items-center mt-2">
          ${prioIcon(t.prioridad)}
          <small style="color:#9ca3af;font-size:.72rem">${t.fecha}</small>
        </div>
        ${t.asignado ? `<div style="font-size:.72rem;color:#6c757d;margin-top:.3rem"><i class="fas fa-user mr-1"></i>${t.asignado}</div>` : ''}
      </div>`).join('') || `<div style="font-size:.78rem;color:#aaa;text-align:center;padding:.5rem">Sin tickets</div>`;
    html += `<div style="min-width:185px;flex:0 0 185px">
      <div class="kanban-col-header" style="background:${col.color}">${col.key} <span class="badge badge-light text-dark ml-1" style="font-size:.7rem">${items.length}</span></div>
      <div class="kanban-col">${cards}</div>
    </div>`;
  });
  $('#kanbanBoard').html(html);
}

// ══════════════════════════════════════════════════════
//  PROFESIONALES
// ══════════════════════════════════════════════════════
function renderProfesionales() {
  const ESPS = ['Electricista BT','Electricista AT','Instalador Redes','Fibra Óptica','CCTV',
                'Cableado Estructurado','Certificación Fluke','Trabajo en Altura','Diseño Redes','Inspección Técnica'];
  let html = '';
  PROFESIONALES.forEach(p => {
    const initials  = p.nombre.split(' ').map(x => x[0]).join('').substring(0, 2).toUpperCase();
    const estado    = getEstadoProf(p);
    const total     = DOCS_INDUSTRIA.length;
    const okCount   = DOCS_INDUSTRIA.filter(d => docStatus(p.docs[d.key]) === 'ok').length;
    const pct       = Math.round(okCount / total * 100);
    const alertas   = DOCS_INDUSTRIA
      .map(d => ({ label:d.label, ...p.docs[d.key], st:docStatus(p.docs[d.key]) }))
      .filter(d => d.st === 'alerta' || d.st === 'vencido')
      .sort((a, b) => (a.vence||'9999') > (b.vence||'9999') ? 1 : -1);
    const alertaBanner = alertas.slice(0, 2).map(a => {
      const dias = diasRestantes(a.vence);
      return a.st === 'vencido'
        ? `<div style="font-size:.72rem"><span class="text-danger"><i class="fas fa-times-circle mr-1"></i><strong>${a.label}</strong> — vencido hace ${Math.abs(dias)} días</span></div>`
        : `<div style="font-size:.72rem"><span class="text-warning"><i class="fas fa-clock mr-1"></i><strong>${a.label}</strong> — vence en ${dias} días</span></div>`;
    }).join('');
    const borderColor = estado === 'habilitado' ? '#16a34a' : estado === 'advertencia' ? '#ea580c' : '#dc2626';
    html += `<div class="col-lg-4 col-md-6 mb-3">
      <div class="card prof-card h-100" style="border-left:4px solid ${borderColor}">
        <div class="card-body pb-2">
          <div class="d-flex align-items-start mb-2">
            <div class="prof-avatar mr-3">${initials}</div>
            <div style="flex:1;min-width:0">
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:1.05rem;font-weight:700;color:var(--navy);line-height:1.2">${p.nombre}</div>
              <div style="font-size:.77rem;color:#6c757d">${p.cargo}</div>
              <div style="font-size:.72rem;color:#9ca3af">${p.rut}</div>
            </div>
            <div class="ml-2 flex-shrink-0">${habBadge(estado)}</div>
          </div>
          <div class="mb-2">${p.especialidades.map(e => `<span class="badge badge-light border mr-1 mb-1" style="font-size:.69rem">${e}</span>`).join('')}</div>
          <div style="font-size:.75rem;color:#6c757d" class="mb-2">
            <i class="fas fa-phone mr-1"></i>${p.telefono} &nbsp; <i class="fas fa-envelope mr-1"></i>${p.email}
          </div>
          <div class="mb-1" style="font-size:.69rem;font-weight:700;color:#94a3b8;letter-spacing:.5px">DOCUMENTACIÓN — ${okCount}/${total} vigentes</div>
          <div class="prof-doc-progress mb-2">
            <div class="prof-doc-progress-fill" style="width:${pct}%;background:${borderColor}"></div>
          </div>
          ${alertaBanner ? `<div class="prof-alerta-box">${alertaBanner}</div>` : ''}
          ${p.motivoBloqueo ? `<div class="prof-bloqueo-box"><i class="fas fa-lock mr-1"></i>${p.motivoBloqueo}</div>` : ''}
        </div>
        <div class="card-footer py-2 d-flex" style="gap:.35rem">
          <button class="btn btn-xs btn-primary flex-fill" onclick="gestionarDocsProfesional('${p.id}')">
            <i class="fas fa-folder-open mr-1"></i>Documentación
          </button>
          <button class="btn btn-xs btn-outline-warning" onclick="editarProfesional('${p.id}')" title="Editar datos"><i class="fas fa-edit"></i></button>
          <button class="btn btn-xs btn-outline-${estado === 'habilitado' ? 'danger' : 'success'}" onclick="toggleHabilitacion('${p.id}')" title="${estado === 'habilitado' ? 'Bloquear profesional' : 'Habilitar profesional'}">
            <i class="fas fa-${estado === 'habilitado' ? 'ban' : 'check'}"></i>
          </button>
        </div>
      </div>
    </div>`;
  });
  $('#profesionalesGrid').html(html);
}

function gestionarDocsProfesional(id) {
  const p = PROFESIONALES.find(x => x.id === id);
  if (!p) return;
  const initials  = p.nombre.split(' ').map(x => x[0]).join('').substring(0, 2).toUpperCase();
  const estado    = getEstadoProf(p);
  const total     = DOCS_INDUSTRIA.length;
  const okCount   = DOCS_INDUSTRIA.filter(d => docStatus(p.docs[d.key]) === 'ok').length;
  const vencCount = DOCS_INDUSTRIA.filter(d => ['vencido','falta'].includes(docStatus(p.docs[d.key]))).length;
  const warnCount = DOCS_INDUSTRIA.filter(d => docStatus(p.docs[d.key]) === 'alerta').length;
  const bannerCls = estado === 'habilitado' ? 'hab-banner-ok' : estado === 'advertencia' ? 'hab-banner-warn' : 'hab-banner-block';
  const bannerMsg = estado === 'habilitado'
    ? 'Todos los documentos obligatorios están vigentes. El profesional puede ser asignado a servicios.'
    : estado === 'advertencia'
    ? 'Hay documentos próximos a vencer. Gestiona la renovación antes de que el profesional quede bloqueado.'
    : `Profesional bloqueado — no puede ser asignado a nuevos servicios. ${p.motivoBloqueo || 'Revisar documentación.'}`;
  const grupos = {};
  DOCS_INDUSTRIA.forEach(d => { (grupos[d.grupo] = grupos[d.grupo] || []).push(d); });
  let docsHtml = '';
  Object.entries(grupos).forEach(([grupo, items]) => {
    const rows = items.map(di => {
      const doc = p.docs[di.key] || {};
      const st  = docStatus(doc);
      const dias = diasRestantes(doc.vence);
      const diasTxt = doc.vence
        ? (dias < 0 ? `Vencido hace ${Math.abs(dias)} días` : dias === 0 ? 'Vence hoy' : `Vence en ${dias} días`)
        : 'Sin vencimiento';
      const rowCls = st === 'vencido' ? 'doc-mgmt-row-venc' : st === 'alerta' ? 'doc-mgmt-row-warn' : st === 'falta' ? 'doc-mgmt-row-falta' : '';
      return `
      <div class="doc-mgmt-row ${rowCls}" id="row-${p.id}-${di.key}">
        <div class="doc-m-icon"><i class="fas fa-${di.icon}"></i></div>
        <div class="doc-m-body">
          <div class="doc-m-name">
            ${di.label}
            <span class="doc-${di.obligatorio ? 'obligatorio' : 'opcional'}">${di.obligatorio ? 'Obligatorio' : 'Opcional'}</span>
          </div>
          ${doc.archivo
            ? `<div class="doc-m-archivo"><i class="fas fa-paperclip mr-1"></i>${doc.archivo} <span class="doc-m-sep">·</span> <i class="fas fa-calendar-plus mr-1"></i>Cargado: ${fmtFecha(doc.fechaCarga)}</div>`
            : `<div class="doc-m-archivo sin-archivo"><i class="fas fa-exclamation-circle mr-1"></i>Sin archivo cargado</div>`}
          <div class="doc-m-vence ${st === 'vencido' ? 'text-danger' : st === 'alerta' ? 'text-warning' : 'text-muted'}">
            ${doc.vence ? `<i class="fas fa-calendar-check mr-1"></i>Vence: ${fmtFecha(doc.vence)} — ${diasTxt}` : `<i class="fas fa-infinity mr-1"></i>${diasTxt}`}
          </div>
        </div>
        <div class="doc-m-right">
          ${docStatusChip(st)}
          <div class="doc-m-actions mt-1">
            ${doc.archivo ? `<button class="btn btn-xs btn-outline-secondary" title="Descargar"><i class="fas fa-download"></i></button>` : ''}
            <button class="btn btn-xs btn-outline-primary ml-1" onclick="abrirUploadDoc('${p.id}','${di.key}')"><i class="fas fa-upload mr-1"></i>Subir</button>
          </div>
        </div>
      </div>
      <div class="doc-upload-form" id="upload-${p.id}-${di.key}" style="display:none">
        <div class="d-flex align-items-end flex-wrap" style="gap:.5rem">
          <div style="flex:1;min-width:180px">
            <label class="form-label-sm mb-1">Seleccionar archivo</label>
            <div class="doc-upload-zone"><i class="fas fa-cloud-upload-alt mr-2"></i>PDF, JPG — arrastra o haz clic</div>
          </div>
          <div style="min-width:145px">
            <label class="form-label-sm mb-1">${di.key === 'mutual' ? 'Vigencia (si aplica)' : 'Nueva fecha de vencimiento'}</label>
            <input type="date" class="form-control form-control-sm" id="vence-${p.id}-${di.key}" value="${doc.vence || ''}"/>
          </div>
          <div class="d-flex" style="gap:.3rem">
            <button class="btn btn-sm btn-accent" onclick="simularSubida('${p.id}','${di.key}')"><i class="fas fa-check mr-1"></i>Registrar</button>
            <button class="btn btn-sm btn-light" onclick="cerrarUploadDoc('${p.id}','${di.key}')">Cancelar</button>
          </div>
        </div>
      </div>`;
    }).join('');
    docsHtml += `<div class="doc-grupo-blk">
      <div class="doc-grupo-titulo"><i class="fas fa-layer-group mr-2"></i>${grupo}</div>
      ${rows}
    </div>`;
  });
  const html = `
    <div class="prof-doc-hero">
      <div class="prof-avatar mr-3" style="width:60px;height:60px;font-size:1.3rem">${initials}</div>
      <div style="flex:1">
        <div style="font-family:'Barlow Condensed',sans-serif;font-size:1.15rem;font-weight:700;color:var(--navy)">${p.nombre}</div>
        <div style="font-size:.78rem;color:#6c757d">${p.cargo} — RUT ${p.rut}</div>
        <div class="mt-1">${p.especialidades.map(e=>`<span class="badge badge-light border mr-1" style="font-size:.68rem">${e}</span>`).join('')}</div>
      </div>
      <div class="text-right flex-shrink-0">
        ${habBadge(estado)}
        <div class="mt-1" style="font-size:.7rem;color:#94a3b8">${okCount}/${total} ok · ${vencCount} bloq. · ${warnCount} alerta</div>
      </div>
    </div>
    <div class="hab-banner ${bannerCls}">
      <i class="fas fa-${estado === 'habilitado' ? 'check-circle' : estado === 'advertencia' ? 'exclamation-triangle' : 'ban'} mr-2" style="font-size:1.05rem;flex-shrink:0;margin-top:.1rem"></i>
      <div style="flex:1;font-size:.83rem">${bannerMsg}</div>
      <button class="btn btn-sm btn-${estado === 'habilitado' ? 'danger' : 'success'} ml-2 flex-shrink-0" onclick="toggleHabilitacion('${p.id}');gestionarDocsProfesional('${p.id}')">
        <i class="fas fa-${estado === 'habilitado' ? 'ban' : 'check'} mr-1"></i>${estado === 'habilitado' ? 'Bloquear' : 'Habilitar'}
      </button>
    </div>
    <div class="px-3 pb-3">${docsHtml}</div>`;
  openPanel(`<i class="fas fa-folder-open mr-2"></i>Documentación — ${p.nombre}`, html);
}

function abrirUploadDoc(profId, docKey) {
  $(`#upload-${profId}-${docKey}`).slideDown(180);
  $(`#row-${profId}-${docKey}`).addClass('doc-mgmt-row-uploading');
}

function cerrarUploadDoc(profId, docKey) {
  $(`#upload-${profId}-${docKey}`).slideUp(180);
  $(`#row-${profId}-${docKey}`).removeClass('doc-mgmt-row-uploading');
}

function simularSubida(profId, docKey) {
  const p = PROFESIONALES.find(x => x.id === profId);
  if (!p) return;
  const nVence = $(`#vence-${profId}-${docKey}`).val();
  p.docs[docKey] = { vence: nVence || null, fechaCarga: '2026-03-20', archivo: `${docKey}_${profId}_2026.pdf` };
  showToast('Documento registrado correctamente', 'success');
  gestionarDocsProfesional(profId);
  renderProfesionales();
}

function toggleHabilitacion(id) {
  const p = PROFESIONALES.find(x => x.id === id);
  if (!p) return;
  p.habilitado = !p.habilitado;
  p.motivoBloqueo = p.habilitado ? '' : 'Bloqueado manualmente por el coordinador.';
  showToast(p.habilitado ? `${p.nombre} habilitado` : `${p.nombre} bloqueado`, p.habilitado ? 'success' : 'warning');
  renderProfesionales();
}

function editarProfesional(id) {
  const p = PROFESIONALES.find(x => x.id === id);
  if (!p) return;
  const ESPS = ['Electricista BT','Electricista AT','Instalador Redes','Fibra Óptica','CCTV',
                'Cableado Estructurado','Certificación Fluke','Trabajo en Altura','Diseño Redes','Inspección Técnica'];
  const html = `
    <div class="form-section-title">Datos Personales</div>
    <div class="row mb-3">
      <div class="col-8 mb-2"><label class="form-label-sm">Nombre completo</label><input class="form-control form-control-sm" value="${p.nombre}"/></div>
      <div class="col-4 mb-2"><label class="form-label-sm">RUT</label><input class="form-control form-control-sm" value="${p.rut}"/></div>
      <div class="col-8 mb-2"><label class="form-label-sm">Cargo / Función</label><input class="form-control form-control-sm" value="${p.cargo}"/></div>
      <div class="col-4 mb-2"><label class="form-label-sm">Habilitación</label>
        <select class="form-control form-control-sm">
          <option ${p.habilitado ? 'selected' : ''}>Habilitado</option>
          <option ${!p.habilitado ? 'selected' : ''}>Bloqueado</option>
        </select>
      </div>
      <div class="col-6 mb-2"><label class="form-label-sm">Teléfono</label><input class="form-control form-control-sm" value="${p.telefono}"/></div>
      <div class="col-6 mb-2"><label class="form-label-sm">Email</label><input class="form-control form-control-sm" value="${p.email}"/></div>
      <div class="col-12 mb-2"><label class="form-label-sm">Motivo de bloqueo (si aplica)</label>
        <input class="form-control form-control-sm" value="${p.motivoBloqueo||''}" placeholder="Dejar vacío si está habilitado"/>
      </div>
    </div>
    <div class="form-section-title">Especialidades</div>
    <div class="mb-3">
      ${ESPS.map(esp => `
        <div class="form-check form-check-inline" style="font-size:.82rem;margin-bottom:.3rem">
          <input class="form-check-input" type="checkbox" ${p.especialidades.includes(esp) ? 'checked' : ''}/>
          <label class="form-check-label">${esp}</label>
        </div>`).join('')}
    </div>
    <div class="d-flex" style="gap:.5rem">
      <button class="btn btn-accent btn-sm flex-fill" onclick="guardarProfesional('${p.id}')"><i class="fas fa-save mr-2"></i>Guardar</button>
      <button class="btn btn-outline-primary btn-sm" onclick="gestionarDocsProfesional('${p.id}')"><i class="fas fa-folder-open mr-1"></i>Documentación</button>
    </div>`;
  openPanel(`<i class="fas fa-edit mr-2"></i>Editar — ${p.nombre}`, html);
}

function openNuevoProfesional() {
  const ESPS = ['Electricista BT','Electricista AT','Instalador Redes','Fibra Óptica','CCTV',
                'Cableado Estructurado','Certificación Fluke','Trabajo en Altura','Diseño Redes','Inspección Técnica'];
  const html = `
    <div class="form-section-title">Datos Personales</div>
    <div class="row mb-3">
      <div class="col-8 mb-2"><label class="form-label-sm">Nombre completo</label><input class="form-control form-control-sm" placeholder="Nombre Apellido"/></div>
      <div class="col-4 mb-2"><label class="form-label-sm">RUT</label><input class="form-control form-control-sm" placeholder="12.345.678-9"/></div>
      <div class="col-8 mb-2"><label class="form-label-sm">Cargo / Función</label><input class="form-control form-control-sm" placeholder="Ej: Técnico en Telecomunicaciones"/></div>
      <div class="col-4 mb-2"><label class="form-label-sm">Estado inicial</label>
        <select class="form-control form-control-sm"><option>Bloqueado</option><option>Habilitado</option></select>
      </div>
      <div class="col-6 mb-2"><label class="form-label-sm">Teléfono</label><input class="form-control form-control-sm" placeholder="+56 9 XXXX XXXX"/></div>
      <div class="col-6 mb-2"><label class="form-label-sm">Email</label><input class="form-control form-control-sm" placeholder="nombre@empresa.cl"/></div>
    </div>
    <div class="form-section-title">Especialidades</div>
    <div class="mb-3">
      ${ESPS.map(esp => `
        <div class="form-check form-check-inline" style="font-size:.82rem;margin-bottom:.3rem">
          <input class="form-check-input" type="checkbox"/>
          <label class="form-check-label">${esp}</label>
        </div>`).join('')}
    </div>
    <div class="alert alert-info py-2 mb-3" style="font-size:.82rem">
      <i class="fas fa-info-circle mr-1"></i>
      Luego de crear el profesional, ve a <strong>Documentación</strong> para cargar y registrar cada habilitación.
    </div>
    <button class="btn btn-accent btn-sm w-100" onclick="showToast('Profesional registrado. Carga ahora su documentación.','success');closePanel();renderProfesionales()">
      <i class="fas fa-user-plus mr-2"></i>Registrar Profesional
    </button>`;
  openPanel('<i class="fas fa-user-plus mr-2"></i>Nuevo Profesional', html);
}

function guardarProfesional(id) {
  showToast('Datos del profesional guardados correctamente', 'success');
  closePanel();
  renderProfesionales();
}

// ── INIT ──
$(document).ready(function() {
  renderDashboard();
  renderInbox();
});

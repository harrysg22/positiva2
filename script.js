// ── DATA ──────────────────────────────────────────────────────────────────────

const BPA_DATA = [
  {
    layer: 'ESTRATÉGICO',
    color: '#005A2D',
    items: ['Direccionamiento Estratégico', 'Gestión de la Información', 'Gestión de Riesgos', 'Gestión Jurídica', 'Gestión de las TICs', 'Gestión de Activos']
  },
  {
    layer: 'MISIONAL',
    color: '#00A550',
    items: ['Gestión Comercial', 'Gestión del Cliente', 'Gestión Integral del Portafolio', 'Gestión de Reservas y Reaseguros']
  },
  {
    layer: 'APOYO',
    color: '#4DC68A',
    items: ['Gestión Financiera', 'Gestión Humana', 'Gestión de Abastecimiento']
  },
  {
    layer: 'EVALUACIÓN Y CONTROL',
    color: '#F5A623',
    items: ['Gestión de Evaluación y Control']
  }
];

const PROCESSES_DATA = [
  // ── MISIONALES ──
  {
    id: 'PM-01', name: 'Afiliación de Empresas', category: 'PM',
    description: 'Gestiona el proceso de vinculación formal de empresas empleadoras al sistema de riesgos laborales, clasificando correctamente su actividad económica y centros de trabajo según la normatividad vigente.',
    trigger: 'Solicitud de afiliación enviada por una empresa empleadora',
    triggerType: 'Externo',
    end: 'Empresa afiliada y habilitada en el sistema ARL',
    actors: ['Empresa Afiliada', 'Gestor ARL', 'Área Financiera'],
    subprocesses: 4
  },
  {
    id: 'PM-02', name: 'Vinculación de Trabajadores', category: 'PM',
    description: 'Registra trabajadores dependientes e independientes en el sistema ARL, garantizando cobertura efectiva y completa en riesgos laborales conforme a la ley.',
    trigger: 'Reporte de trabajador nuevo enviado por la empresa',
    triggerType: 'Externo',
    end: 'Trabajador con cobertura ARL activa',
    actors: ['Empresa Afiliada', 'Trabajador', 'Gestor ARL'],
    subprocesses: 3
  },
  {
    id: 'PM-03', name: 'Gestión de Novedades de Afiliación', category: 'PM',
    description: 'Administra cambios y actualizaciones en la afiliación para mantener información vigente, trazable y consistente dentro del sistema.',
    trigger: 'Novedad reportada por la empresa afiliada',
    triggerType: 'Externo',
    end: 'Datos de afiliación actualizados y trazados',
    actors: ['Empresa Afiliada', 'Gestor ARL'],
    subprocesses: 2
  },
  {
    id: 'PM-04', name: 'Prevención y Promoción en SST', category: 'PM',
    description: 'Diseña y ejecuta acciones de prevención orientadas a reducir accidentes y enfermedades laborales en las empresas afiliadas, promoviendo cultura de seguridad.',
    trigger: 'Inicio del período anual de prevención (Plan anual SST)',
    triggerType: 'Cíclico',
    end: 'Programa de prevención ejecutado e informado',
    actors: ['Empresa Afiliada', 'Trabajador', 'Área SST', 'Gestor ARL'],
    subprocesses: 5
  },
  {
    id: 'PM-05', name: 'Inspección y Evaluación de Riesgos', category: 'PM',
    description: 'Evalúa condiciones de trabajo y niveles de riesgo en los centros laborales para definir controles y planes de intervención preventiva.',
    trigger: 'Solicitud de visita de inspección o plan periódico',
    triggerType: 'Externo / Cíclico',
    end: 'Informe de evaluación de riesgos entregado a la empresa',
    actors: ['Área SST', 'Gestor ARL', 'Empresa Afiliada'],
    subprocesses: 3
  },
  {
    id: 'PM-06', name: 'Capacitación en SST', category: 'PM',
    description: 'Forma a empresas y trabajadores en prácticas seguras, normatividad vigente en Seguridad y Salud en el Trabajo, y prevención de riesgos laborales.',
    trigger: 'Solicitud de capacitación o programa anual de formación',
    triggerType: 'Externo / Cíclico',
    end: 'Capacitación ejecutada y certificada',
    actors: ['Empresa Afiliada', 'Trabajador', 'Área SST'],
    subprocesses: 2
  },
  {
    id: 'PM-07', name: 'Recepción del Reporte de AT/EL', category: 'PM',
    description: 'Recibe y registra de forma oportuna los accidentes de trabajo y enfermedades laborales reportados, garantizando trazabilidad desde el primer momento.',
    trigger: 'Reporte de accidente de trabajo o enfermedad laboral',
    triggerType: 'Externo',
    end: 'Caso registrado y en proceso de calificación',
    actors: ['Empresa Afiliada', 'Trabajador', 'Gestor ARL'],
    subprocesses: 3
  },
  {
    id: 'PM-08', name: 'Calificación de Origen (Profesionalidad)', category: 'PM',
    description: 'Determina si el evento reportado (accidente o enfermedad) tiene origen laboral conforme a la normatividad vigente, mediante valoración médica y técnica.',
    trigger: 'Recepción del caso con información clínica y laboral',
    triggerType: 'Interno',
    end: 'Dictamen de calificación de origen emitido',
    actors: ['Médico Laboral', 'Gestor ARL', 'Trabajador'],
    subprocesses: 4
  },
  {
    id: 'PM-09', name: 'Atención Médica del Accidente o Enfermedad Laboral', category: 'PM',
    description: 'Garantiza atención médica oportuna y adecuada en la red asistencial para el trabajador afectado por accidente o enfermedad de origen laboral.',
    trigger: 'Accidente de trabajo o enfermedad laboral calificada',
    triggerType: 'Interno',
    end: 'Trabajador atendido y en seguimiento clínico',
    actors: ['Red Asistencial', 'Médico Laboral', 'Trabajador'],
    subprocesses: 5
  },
  {
    id: 'PM-10', name: 'Rehabilitación Funcional', category: 'PM',
    description: 'Restablece la capacidad física y funcional del trabajador afectado mediante programas de rehabilitación médica y terapéutica especializados.',
    trigger: 'Alta médica parcial con necesidad de rehabilitación',
    triggerType: 'Interno',
    end: 'Capacidad funcional restituida o estabilizada',
    actors: ['Red Asistencial', 'Médico Laboral', 'Trabajador'],
    subprocesses: 4
  },
  {
    id: 'PM-11', name: 'Rehabilitación Ocupacional', category: 'PM',
    description: 'Prepara al trabajador para el retorno al trabajo o la adaptación a nuevas condiciones laborales mediante programas de rehabilitación ocupacional.',
    trigger: 'Finalización de la fase de rehabilitación funcional',
    triggerType: 'Interno',
    end: 'Plan ocupacional definido y en ejecución',
    actors: ['Red Asistencial', 'Médico Laboral', 'Gestor ARL', 'Trabajador'],
    subprocesses: 3
  },
  {
    id: 'PM-12', name: 'Reintegro y Reubicación Laboral', category: 'PM',
    description: 'Facilita el retorno seguro del trabajador a su puesto de trabajo o su reubicación en otro cargo, con los ajustes y adaptaciones necesarios.',
    trigger: 'Concepto de aptitud laboral emitido por médico laboral',
    triggerType: 'Interno',
    end: 'Trabajador reintegrado o reubicado con seguimiento',
    actors: ['Empresa Afiliada', 'Trabajador', 'Gestor ARL', 'Médico Laboral'],
    subprocesses: 3
  },
  {
    id: 'PM-13', name: 'Calificación de Pérdida de Capacidad Laboral (PCL)', category: 'PM',
    description: 'Evalúa y dictamina el porcentaje de pérdida de capacidad laboral del trabajador para efectos de reconocimiento de prestaciones e indemnizaciones.',
    trigger: 'Solicitud de calificación tras estabilización de lesión',
    triggerType: 'Interno / Externo',
    end: 'Porcentaje de PCL dictaminado y notificado',
    actors: ['Médico Laboral', 'Gestor ARL', 'Trabajador'],
    subprocesses: 4
  },
  {
    id: 'PM-14', name: 'Reconocimiento de Prestaciones Asistenciales', category: 'PM',
    description: 'Autoriza y cubre los servicios asistenciales (médicos, quirúrgicos, farmacéuticos) derivados del evento laboral conforme a la normativa.',
    trigger: 'Solicitud de autorización de servicios asistenciales',
    triggerType: 'Interno / Externo',
    end: 'Servicios asistenciales autorizados y cubiertos',
    actors: ['Red Asistencial', 'Área Financiera', 'Gestor ARL'],
    subprocesses: 3
  },
  {
    id: 'PM-15', name: 'Reconocimiento de Prestaciones Económicas', category: 'PM',
    description: 'Liquida y paga prestaciones económicas (incapacidades, indemnizaciones, pensiones de invalidez) conforme a la normativa laboral vigente.',
    trigger: 'Incapacidad temporal o dictamen de PCL aprobado',
    triggerType: 'Interno',
    end: 'Prestación económica liquidada y pagada al trabajador',
    actors: ['Área Financiera', 'Gestor ARL', 'Trabajador'],
    subprocesses: 4
  },
  {
    id: 'PM-16', name: 'Gestión de Casos Complejos', category: 'PM',
    description: 'Coordina integralmente eventos de alto impacto clínico, legal o financiero que requieren intervención multidisciplinaria y seguimiento especializado.',
    trigger: 'Identificación de caso de alto impacto o complejidad',
    triggerType: 'Interno',
    end: 'Caso resuelto con cierre integral documentado',
    actors: ['Gestor ARL', 'Médico Laboral', 'Área Financiera', 'Alta Dirección'],
    subprocesses: 5
  },
  // ── ESTRATÉGICOS ──
  {
    id: 'PE-01', name: 'Gestión Integral del Riesgo Laboral', category: 'PE',
    description: 'Define las políticas, apetito de riesgo y mecanismos de control del riesgo laboral de la compañía a nivel estratégico y corporativo.',
    trigger: 'Ciclo de planificación estratégica anual',
    triggerType: 'Cíclico',
    end: 'Marco de riesgo laboral aprobado y comunicado',
    actors: ['Alta Dirección', 'Gestor ARL'],
    subprocesses: 3
  },
  {
    id: 'PE-02', name: 'Planeación Estratégica ARL', category: 'PE',
    description: 'Establece los objetivos, planes y prioridades estratégicas del negocio ARL alineadas con la misión institucional y la normativa regulatoria.',
    trigger: 'Inicio del ciclo de planificación anual o ajuste estratégico',
    triggerType: 'Cíclico',
    end: 'Plan estratégico aprobado y socializado',
    actors: ['Alta Dirección'],
    subprocesses: 2
  },
  {
    id: 'PE-03', name: 'Gobierno Corporativo y Control Estratégico', category: 'PE',
    description: 'Asegura el direccionamiento, control y toma de decisiones estratégicas bajo principios de buen gobierno, transparencia y rendición de cuentas.',
    trigger: 'Sesión de junta directiva o comité de gobierno',
    triggerType: 'Cíclico',
    end: 'Decisiones estratégicas documentadas y ejecutadas',
    actors: ['Alta Dirección', 'Área Financiera'],
    subprocesses: 2
  },
  {
    id: 'PE-04', name: 'Gestión de la Sostenibilidad Técnica y Actuarial', category: 'PE',
    description: 'Garantiza la suficiencia de reservas técnicas, el equilibrio actuarial y la sostenibilidad financiera del negocio ARL a largo plazo.',
    trigger: 'Cierre contable periódico o evento de siniestralidad significativo',
    triggerType: 'Cíclico',
    end: 'Informe actuarial y de sostenibilidad aprobado',
    actors: ['Alta Dirección', 'Área Financiera'],
    subprocesses: 3
  },
  {
    id: 'PE-05', name: 'Gobierno de Datos y Analítica Estratégica', category: 'PE',
    description: 'Asegura el uso confiable, gobernado y seguro de los datos para análisis avanzado y toma de decisiones basadas en evidencia.',
    trigger: 'Iniciativa de analítica de datos o auditoría de calidad de datos',
    triggerType: 'Interno',
    end: 'Modelos analíticos implementados y datos gobernados',
    actors: ['Área TI', 'Alta Dirección'],
    subprocesses: 3
  },
  {
    id: 'PE-06', name: 'Gestión de la Experiencia del Cliente (CX)', category: 'PE',
    description: 'Diseña y mejora continuamente la experiencia de empresas afiliadas y trabajadores en todos los puntos de contacto con la ARL.',
    trigger: 'Resultados de encuestas de satisfacción o reporte de quejas',
    triggerType: 'Interno / Externo',
    end: 'Plan de mejora de CX implementado y medido',
    actors: ['Gestor ARL', 'Empresa Afiliada', 'Trabajador'],
    subprocesses: 2
  },
  {
    id: 'PE-07', name: 'Continuidad del Negocio y Resiliencia Operativa', category: 'PE',
    description: 'Garantiza la continuidad de los servicios críticos ante contingencias, desastres o eventos disruptivos que afecten la operación.',
    trigger: 'Activación del plan de continuidad o prueba periódica',
    triggerType: 'Interno / Cíclico',
    end: 'Servicios críticos restablecidos y plan actualizado',
    actors: ['Alta Dirección', 'Área TI'],
    subprocesses: 3
  },
  // ── SOPORTE ──
  {
    id: 'PS-01', name: 'Recaudo y Cotización ARL', category: 'PS',
    description: 'Administra el cálculo, facturación y recaudo de los aportes al sistema de riesgos laborales por parte de las empresas cotizantes.',
    trigger: 'Cierre del período de nómina de las empresas afiliadas',
    triggerType: 'Cíclico',
    end: 'Aportes recaudados y aplicados correctamente',
    actors: ['Área Financiera', 'Empresa Afiliada'],
    subprocesses: 3
  },
  {
    id: 'PS-02', name: 'Gestión de Cartera', category: 'PS',
    description: 'Gestiona las obligaciones pendientes, la morosidad y la recuperación de cartera vencida de las empresas afiliadas.',
    trigger: 'Vencimiento de obligación de pago o alerta de mora',
    triggerType: 'Interno',
    end: 'Cartera recuperada o acuerdo de pago formalizado',
    actors: ['Área Financiera'],
    subprocesses: 2
  },
  {
    id: 'PS-03', name: 'Gestión Financiera y Contable', category: 'PS',
    description: 'Administra los recursos financieros y contables de la ARL, incluyendo presupuesto, ejecución, estados financieros y reporte a entes reguladores.',
    trigger: 'Cierre contable mensual o requerimiento regulatorio',
    triggerType: 'Cíclico',
    end: 'Estados financieros aprobados y reportados',
    actors: ['Área Financiera'],
    subprocesses: 4
  },
  {
    id: 'PS-04', name: 'Gestión de Compras y Contratación de Proveedores', category: 'PS',
    description: 'Adquiere bienes y servicios necesarios para la operación bajo criterios de eficiencia, transparencia y alineación estratégica.',
    trigger: 'Necesidad de adquisición identificada o plan de compras activado',
    triggerType: 'Interno',
    end: 'Contrato formalizado y proveedor activo',
    actors: ['Área Financiera'],
    subprocesses: 3
  },
  {
    id: 'PS-05', name: 'Gestión del Talento Humano', category: 'PS',
    description: 'Gestiona el ciclo de vida completo del personal: selección, vinculación, desarrollo, evaluación y desvinculación bajo políticas organizacionales.',
    trigger: 'Vacante identificada, evaluación periódica o desvinculación',
    triggerType: 'Interno',
    end: 'Personal vinculado, evaluado o desvinculado según proceso',
    actors: ['Alta Dirección'],
    subprocesses: 5
  },
  {
    id: 'PS-06', name: 'Gestión del Conocimiento y Capacitación Interna', category: 'PS',
    description: 'Desarrolla y mantiene las capacidades técnicas y organizacionales del personal mediante programas de formación y gestión del conocimiento.',
    trigger: 'Plan de formación anual o necesidad de capacitación identificada',
    triggerType: 'Cíclico',
    end: 'Capacitación ejecutada y conocimiento documentado',
    actors: ['Alta Dirección'],
    subprocesses: 2
  },
  {
    id: 'PS-07', name: 'Gestión de Tecnologías de la Información', category: 'PS',
    description: 'Administra las plataformas tecnológicas, infraestructura TI y servicios digitales que soportan la operación del negocio ARL.',
    trigger: 'Requerimiento de soporte, mantenimiento o nueva implementación TI',
    triggerType: 'Interno',
    end: 'Servicio TI restaurado, implementado o mejorado',
    actors: ['Área TI'],
    subprocesses: 4
  },
  {
    id: 'PS-08', name: 'Gestión de Integraciones y Plataformas Digitales', category: 'PS',
    description: 'Asegura la interoperabilidad, integración y correcta operación de soluciones digitales con sistemas externos (SISPRO, RUAF, entidades reguladoras).',
    trigger: 'Requerimiento de integración o falla en plataforma digital',
    triggerType: 'Interno',
    end: 'Integración funcional y datos sincronizados',
    actors: ['Área TI'],
    subprocesses: 3
  },
  {
    id: 'PS-09', name: 'Gestión de Seguridad de la Información', category: 'PS',
    description: 'Protege la información sensible de la ARL garantizando confidencialidad, integridad y disponibilidad conforme a estándares de ciberseguridad.',
    trigger: 'Incidente de seguridad detectado o auditoría programada',
    triggerType: 'Interno / Cíclico',
    end: 'Riesgo mitigado y controles documentados',
    actors: ['Área TI', 'Alta Dirección'],
    subprocesses: 3
  },
  {
    id: 'PS-10', name: 'Gestión Documental y Archivo', category: 'PS',
    description: 'Administra documentos y archivos físicos y digitales de la ARL bajo tablas de retención documental y normativa de gestión documental.',
    trigger: 'Generación de documento oficial o solicitud de consulta',
    triggerType: 'Interno',
    end: 'Documento archivado, indexado y disponible',
    actors: ['Gestor ARL', 'Área TI'],
    subprocesses: 2
  },
  {
    id: 'PS-11', name: 'Gestión Jurídica y de Controversias', category: 'PS',
    description: 'Atiende procesos legales, reclamaciones, tutelas y litigios en los que la ARL sea parte, garantizando la defensa institucional.',
    trigger: 'Notificación legal, tutela o inicio de proceso administrativo',
    triggerType: 'Externo',
    end: 'Proceso legal atendido y resolución documentada',
    actors: ['Alta Dirección'],
    subprocesses: 3
  },
  {
    id: 'PS-12', name: 'Auditoría Interna y Control Interno', category: 'PS',
    description: 'Evalúa el cumplimiento de controles y procesos organizacionales, identificando oportunidades de mejora y riesgos de incumplimiento.',
    trigger: 'Plan de auditoría anual o solicitud de auditoría especial',
    triggerType: 'Cíclico',
    end: 'Informe de auditoría emitido y plan de mejora acordado',
    actors: ['Alta Dirección'],
    subprocesses: 3
  },
  {
    id: 'PS-13', name: 'Comunicación y Educación al Cliente', category: 'PS',
    description: 'Informa y educa a clientes (empresas y trabajadores) sobre servicios, obligaciones, derechos y novedades del sistema ARL.',
    trigger: 'Campaña de comunicación programada o requerimiento del cliente',
    triggerType: 'Interno / Externo',
    end: 'Comunicación entregada y comprensión validada',
    actors: ['Gestor ARL', 'Empresa Afiliada', 'Trabajador'],
    subprocesses: 2
  },
  {
    id: 'PS-14', name: 'Gestión de Intermediarios y Aliados', category: 'PS',
    description: 'Administra relaciones comerciales y operativas con intermediarios de seguros, aliados estratégicos y proveedores clave del negocio ARL.',
    trigger: 'Incorporación de nuevo intermediario o evaluación periódica',
    triggerType: 'Interno / Externo',
    end: 'Intermediario activo, evaluado y alineado a políticas',
    actors: ['Gestor ARL', 'Área Financiera'],
    subprocesses: 2
  }
];

const ACTORS_DATA = [
  {
    name: 'Empresa Afiliada',
    desc: 'Empleador cotizante afiliado al sistema ARL',
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm1 2v14h14V5H5zm3 2h2v2H8V7zm4 0h2v2h-2V7zm4 0h2v2h-2V7zM8 11h2v2H8v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2zM9 15h6v4H9v-4z" fill="#00A550"/></svg>`
  },
  {
    name: 'Trabajador',
    desc: 'Beneficiario directo del sistema de riesgos laborales',
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="7" r="4" fill="#00A550"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7H4z" fill="#00A550"/></svg>`
  },
  {
    name: 'Gestor ARL',
    desc: 'Operador interno de procesos ARL',
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="6" r="3.5" fill="#00A550"/><path d="M12 11c-4 0-7 2.5-7 5.5V19h14v-2.5C19 13.5 16 11 12 11z" fill="#00A550"/><rect x="9" y="13" width="6" height="1.5" rx="0.75" fill="#fff"/><rect x="10.5" y="13.5" width="3" height="3.5" rx="0.5" fill="#fff"/></svg>`
  },
  {
    name: 'Red Asistencial',
    desc: 'IPS y prestadores de servicios médicos',
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm-7 3a1 1 0 0 1 1 1v2h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2H9a1 1 0 0 1 0-2h2V7a1 1 0 0 1 1-1z" fill="#00A550"/></svg>`
  },
  {
    name: 'Médico Laboral',
    desc: 'Calificación y diagnóstico ocupacional',
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="6" r="3.5" fill="#00A550"/><path d="M6 20v-2a6 6 0 0 1 12 0v2" fill="none" stroke="#00A550" stroke-width="2"/><circle cx="17" cy="17" r="3" fill="#00A550"/><path d="M16 16v2h2" stroke="#fff" stroke-width="1.2" fill="none"/></svg>`
  },
  {
    name: 'Área Financiera',
    desc: 'Gestión de cotizaciones, reservas y pagos',
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" fill="none" stroke="#00A550" stroke-width="2"/><path d="M12 6v1.5M12 16.5V18M9 10.5c0-1.66 1.34-3 3-3s3 1.34 3 3c0 1.5-2.5 2-3 3.5" stroke="#00A550" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>`
  },
  {
    name: 'Área TI',
    desc: 'Plataformas digitales y soporte tecnológico',
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="4" width="20" height="13" rx="2" fill="none" stroke="#00A550" stroke-width="2"/><path d="M8 20h8M12 17v3" stroke="#00A550" stroke-width="2"/><path d="M7 9l2 2-2 2M11 13h4" stroke="#00A550" stroke-width="1.8" stroke-linecap="round"/></svg>`
  },
  {
    name: 'Área SST',
    desc: 'Seguridad y Salud en el Trabajo',
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L4 6v6c0 5.25 3.5 10.15 8 11.35C16.5 22.15 20 17.25 20 12V6l-8-4z" fill="#00A550"/><path d="M9 12l2 2 4-4" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  },
  {
    name: 'Alta Dirección',
    desc: 'Gobierno corporativo y decisiones estratégicas',
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><polygon points="12,2 15.1,8.3 22,9.3 17,14.1 18.2,21 12,17.8 5.8,21 7,14.1 2,9.3 8.9,8.3" fill="#00A550"/></svg>`
  }
];

const ENTITIES_DATA = [
  {
    id: 'ENT-01', name: 'ARL', fullName: 'Positiva — Administradora de Riesgos Laborales',
    role: 'Entidad central del ecosistema. Administra, previene y cubre riesgos laborales.', primary: true,
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  },
  {
    id: 'ENT-02', name: 'Empresa Afiliada', fullName: 'Empleador Cotizante',
    role: 'Organización empleadora afiliada que cotiza y reporta novedades al sistema ARL.', primary: false,
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M3 21h18M3 7h18M3 14h18M6 3v4M10 3v4M14 3v4M18 3v4M6 10v4M18 10v4M6 17v4M18 17v4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'ENT-03', name: 'Trabajador', fullName: 'Trabajador Afiliado',
    role: 'Beneficiario directo del sistema, receptor de atención médica y prestaciones económicas.', primary: false,
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="7" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'ENT-04', name: 'IPS / Red Asistencial', fullName: 'Red de Prestadores de Salud',
    role: 'Instituciones Prestadoras de Servicios de Salud que ejecutan la atención médica y rehabilitación.', primary: false,
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zM11 7h2v4h4v2h-4v4h-2v-4H7v-2h4V7z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`
  },
  {
    id: 'ENT-05', name: 'Intermediario de Seguros', fullName: 'Intermediario y Aliado Comercial',
    role: 'Agentes y corredores de seguros que facilitan la comercialización y vinculación de empresas.', primary: false,
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="9" cy="7" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'ENT-06', name: 'Entidad Reguladora', fullName: 'Ministerio de Trabajo / SuperFinanciera',
    role: 'Organismos gubernamentales de supervisión, control normativo y regulación del sistema de riesgos laborales.', primary: false,
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M3 21h18M3 10h18M3 10L12 3l9 7M5 10v11M8 10v11M11 10v11M13 10v11M16 10v11M19 10v11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  }
];

const STATS_DATA = {
  processes: 37,
  activities: 187,
  subprocesses: 76,
  actors: 10
};

const TECH_APPS = ['Portal ARL', 'CRM', 'ERP', 'SISPRO', 'RUAF', 'Portal Afiliados', 'Sistema de Calificación', 'Plataforma de Pagos'];

// ── UTILS ─────────────────────────────────────────────────────────────────────

function easeOutQuart(t) { return 1 - Math.pow(1 - t, 4); }

function animateCounter(el, target, duration) {
  const start = performance.now();
  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    el.textContent = Math.round(easeOutQuart(progress) * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}

function debounce(fn, ms) {
  let timer;
  return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), ms); };
}

// ── STATE ─────────────────────────────────────────────────────────────────────

let currentFilter = 'ALL';
let currentSearch = '';
let statsAnimated = false;

// ── NAV ───────────────────────────────────────────────────────────────────────

function initNav() {
  const nav = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a');
  let lastScrollY = window.scrollY;

  window.addEventListener('scroll', () => {
    const currentY = window.scrollY;
    if (currentY > lastScrollY && currentY > 100) nav.classList.add('hidden');
    else nav.classList.remove('hidden');
    lastScrollY = currentY;

    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    links.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }, { passive: true });
}

// ── HERO COUNTERS ─────────────────────────────────────────────────────────────

function initHeroCounters() {
  document.querySelectorAll('.stat-number[data-target]').forEach(el => {
    animateCounter(el, parseInt(el.dataset.target), 1600);
  });
}

// ── BPA MAP ───────────────────────────────────────────────────────────────────

function renderBPA() {
  const map = document.getElementById('bpa-map');
  if (!map) return;
  map.className = 'bpa-map';
  map.innerHTML = BPA_DATA.map((row, i) => `
    <div class="bpa-row" data-index="${i}">
      <div class="bpa-label" style="background:${row.color}">${row.layer}</div>
      <div class="bpa-capabilities">
        ${row.items.map(item => `<span class="bpa-chip">${item}</span>`).join('')}
      </div>
    </div>
  `).join('');

  let active = null;
  map.querySelectorAll('.bpa-row').forEach(row => {
    row.addEventListener('click', () => {
      const idx = row.dataset.index;
      if (active === idx) {
        map.querySelectorAll('.bpa-row').forEach(r => r.classList.remove('active', 'dimmed'));
        active = null;
      } else {
        active = idx;
        map.querySelectorAll('.bpa-row').forEach(r => {
          r.classList.toggle('active', r.dataset.index === idx);
          r.classList.toggle('dimmed', r.dataset.index !== idx);
        });
      }
    });
  });
}

// ── PROCESS EXPLORER ─────────────────────────────────────────────────────────

function getFilteredProcesses() {
  return PROCESSES_DATA.filter(p => {
    const matchCat = currentFilter === 'ALL' || p.category === currentFilter;
    const q = currentSearch.toLowerCase();
    const matchSearch = !q || p.id.toLowerCase().includes(q) || p.name.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });
}

function renderProcesses() {
  const grid = document.getElementById('process-grid');
  const countEl = document.getElementById('process-count');
  if (!grid) return;

  const filtered = getFilteredProcesses();
  countEl.textContent = `Mostrando ${filtered.length} de ${PROCESSES_DATA.length} procesos`;

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="no-results"><strong>Sin resultados</strong> — intenta con otro término o categoría.</div>`;
    return;
  }

  grid.innerHTML = filtered.map((p, i) => `
    <div class="process-card cat-${p.category}" style="--delay:${Math.min(i * 0.04, 0.6)}s" data-id="${p.id}">
      <div class="card-header">
        <span class="card-code">${p.id}</span>
        <span class="card-title">${p.name}</span>
        <span class="card-badge">${p.category === 'PM' ? 'Misional' : p.category === 'PE' ? 'Estratégico' : 'Soporte'}</span>
      </div>
      <p class="card-desc">${p.description}</p>
      <button class="card-expand-btn">
        Ver más <i class="arrow">▾</i>
      </button>
      <div class="card-details">
        <hr class="card-detail-sep">
        <div class="card-detail-row">
          <span class="detail-label">Disparador</span>
          <span class="detail-value">${p.trigger} <em style="color:var(--gray-400);font-size:0.75rem">(${p.triggerType})</em></span>
        </div>
        <div class="card-detail-row">
          <span class="detail-label">Resultado</span>
          <span class="detail-value">${p.end}</span>
        </div>
        <div class="card-detail-row">
          <span class="detail-label">Actores</span>
          <div class="actor-chips">
            ${p.actors.map(a => `<span class="actor-chip">${a}</span>`).join('')}
          </div>
        </div>
        <div class="card-detail-row">
          <span class="detail-label">Sub-procesos</span>
          <span class="detail-value">${p.subprocesses} sub-procesos identificados</span>
        </div>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.process-card').forEach(card => {
    card.addEventListener('click', () => {
      const isExpanded = card.classList.contains('expanded');
      grid.querySelectorAll('.process-card.expanded').forEach(c => c.classList.remove('expanded'));
      if (!isExpanded) card.classList.add('expanded');
    });
  });
}

function initProcessExplorer() {
  renderProcesses();

  document.querySelectorAll('.pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderProcesses();
    });
  });

  const searchInput = document.getElementById('process-search');
  if (searchInput) {
    searchInput.addEventListener('input', debounce(e => {
      currentSearch = e.target.value;
      renderProcesses();
    }, 200));
  }
}

// ── ACTORS ────────────────────────────────────────────────────────────────────

function renderActors() {
  const grid = document.getElementById('actors-grid');
  if (!grid) return;
  grid.className = 'actors-grid';
  grid.innerHTML = ACTORS_DATA.map((a, i) => `
    <div class="actor-card" style="--delay:${i * 0.06}s">
      <div class="actor-icon">${a.svg}</div>
      <p class="actor-name">${a.name}</p>
      <p class="actor-desc">${a.desc}</p>
    </div>
  `).join('');
}

// ── ENTITIES ──────────────────────────────────────────────────────────────────

function renderEntities() {
  const grid = document.getElementById('entities-grid');
  if (!grid) return;
  grid.className = 'entities-grid';

  const primary = ENTITIES_DATA.filter(e => e.primary);
  const secondary = ENTITIES_DATA.filter(e => !e.primary);

  const renderCard = (e, i) => `
    <div class="entity-card${e.primary ? ' primary' : ''}" style="--delay:${i * 0.07}s">
      <div class="entity-icon">${e.svg}</div>
      <div>
        <p class="entity-id">${e.id}</p>
        <p class="entity-name">${e.name}</p>
        <p class="entity-fullname">${e.fullName}</p>
        <p class="entity-role">${e.role}</p>
      </div>
    </div>
  `;

  grid.innerHTML = primary.map((e, i) => renderCard(e, i)).join('') +
                   secondary.map((e, i) => renderCard(e, i + primary.length)).join('');
}

// ── STATISTICS ────────────────────────────────────────────────────────────────

function renderStats() {
  const countersEl = document.getElementById('stats-counters');
  const barsEl = document.getElementById('stats-bars');
  const techEl = document.getElementById('stats-tech');
  if (!countersEl) return;

  countersEl.className = 'stats-counters';
  countersEl.innerHTML = [
    { num: STATS_DATA.processes, label: 'Procesos Totales' },
    { num: STATS_DATA.activities, label: 'Actividades' },
    { num: STATS_DATA.subprocesses, label: 'Sub-procesos' },
    { num: STATS_DATA.actors, label: 'Tipos de Actor' }
  ].map(k => `
    <div class="kpi-card">
      <span class="kpi-number" data-kpi="${k.num}">0</span>
      <span class="kpi-label">${k.label}</span>
    </div>
  `).join('');

  const pmCount = PROCESSES_DATA.filter(p => p.category === 'PM').length;
  const peCount = PROCESSES_DATA.filter(p => p.category === 'PE').length;
  const psCount = PROCESSES_DATA.filter(p => p.category === 'PS').length;
  const total = PROCESSES_DATA.length;

  barsEl.className = 'stats-bars-section';
  barsEl.innerHTML = `
    <h3>Distribución por Categoría</h3>
    ${[
      { name: `Misionales (PM)`, count: pmCount, pct: (pmCount/total*100).toFixed(1), color: '#4DC68A' },
      { name: `Estratégicos (PE)`, count: peCount, pct: (peCount/total*100).toFixed(1), color: '#F5A623' },
      { name: `Soporte (PS)`, count: psCount, pct: (psCount/total*100).toFixed(1), color: '#9BC4AE' }
    ].map(b => `
      <div class="bar-row">
        <div class="bar-meta">
          <span class="bar-name">${b.name}</span>
          <span class="bar-count">${b.count} / ${total} (${b.pct}%)</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" data-pct="${b.pct}" style="background:${b.color}"></div>
        </div>
      </div>
    `).join('')}
  `;

  techEl.className = 'stats-tech';
  techEl.innerHTML = `
    <h3>Aplicaciones y Servicios — ENT-24</h3>
    <div class="tech-chips">
      ${TECH_APPS.map(t => `<span class="tech-chip">${t}</span>`).join('')}
    </div>
  `;
}

function initStatsObserver() {
  const section = document.getElementById('estadisticas');
  if (!section) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        statsAnimated = false;
        document.querySelectorAll('.kpi-number[data-kpi]').forEach(el => {
          animateCounter(el, parseInt(el.dataset.kpi), 1800);
        });
        setTimeout(() => {
          document.querySelectorAll('.bar-fill[data-pct]').forEach(el => {
            el.style.width = el.dataset.pct + '%';
          });
        }, 200);
      }
    });
  }, { threshold: 0.25 });

  observer.observe(section);
}

// ── SMOOTH SCROLL ─────────────────────────────────────────────────────────────

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ── INIT ──────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  renderBPA();
  initProcessExplorer();
  renderActors();
  renderEntities();
  renderStats();
  initNav();
  initHeroCounters();
  initStatsObserver();
  initSmoothScroll();
});

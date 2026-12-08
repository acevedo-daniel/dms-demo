import type { Dictionary } from "../types";

export const esDictionary: Dictionary = {
  common: {
    appName: "DMS",
    practiceName: "Atelier Dental",
    practiceSpecialty: "Odontología Integral y Estética",
    dentistRole: "Odontólogo principal",
    dentistName: "Dr. Julian Silva",
    actions: {
      confirm: "Confirmar",
      cancel: "Cancelar",
      save: "Guardar",
      saving: "Guardando...",
      delete: "Eliminar",
      close: "Cerrar",
      edit: "Editar",
      back: "Volver",
      search: "Buscar",
      clear: "Limpiar",
      loading: "Cargando...",
      viewAll: "Ver todos",
      discard: "Descartar cambios",
      keepEditing: "Continuar editando",
      continue: "Continuar",
      print: "Imprimir informe",
    },
    dialogs: {
      discardTitle: "¿Descartar cambios?",
      discardAppointmentDesc:
        "Se perderán las modificaciones no guardadas del turno.",
      discardPatientDesc:
        "Se perderán las modificaciones no guardadas en esta ficha.",
      discardNoteDesc:
        "Se perderán las modificaciones no guardadas en la nota.",
      unsavedChanges: "Cambios sin guardar",
    },
    statuses: {
      scheduled: "Programado",
      confirmed: "Confirmado",
      arrived: "En recepción",
      completed: "Completado",
      cancelled: "Cancelado",
    },
    operatories: {
      all: "Todos los sillones",
      operatory1: "Sillón 1",
      operatory2: "Sillón 2",
      assigned: "Asignado",
      chair1: "Sillón 1",
      chair2: "Sillón 2",
    },
    badges: {
      verified: "Verificada",
      readOnly: "Solo lectura",
      active: "Activo",
      archived: "Archivado",
    },
    alerts: {
      noClinicalAlert: "Sin alerta médica registrada",
      noTimingPreference: "Sin preferencia de horario registrada",
      prefersMorning: "Prefiere turno mañana",
      prefersAfternoon: "Prefiere turno tarde",
    },
  },
  nav: {
    today: "Hoy",
    schedule: "Agenda",
    patients: "Pacientes",
    treatments: "Tratamientos",
    notes: "Notas",
    workspaceNav: "Navegación del espacio",
    openNav: "Abrir navegación del espacio",
    closeNav: "Cerrar navegación del espacio",
    patientRecordTitle: (name: string) => `Ficha del paciente · ${name}`,
  },
  commandMenu: {
    placeholder:
      "Buscar paciente, turno o acción rápida... (ej. Alex, Higiene)",
    quickActions: "Acciones rápidas",
    scheduleAppointment: "Agendar nuevo turno",
    addPatient: "Nuevo paciente",
    newNote: "Nueva nota clínica",
    navigation: "Navegación",
    patients: "Pacientes",
    noResults: "No se encontraron resultados para",
    escHint: "para salir",
    selectHint: "para seleccionar",
    navigateHint: "para navegar",
    openHint: "Búsqueda rápida",
    actionLabels: {
      today: "Hoy",
      schedule: "Agenda",
      patients: "Pacientes",
      treatments: "Tratamientos",
      notes: "Notas",
    },
  },
  controls: {
    userRole: "Odontólogo principal · Atelier Dental",
    resetTitle: "¿Restablecer datos de prueba?",
    resetDesc:
      "Esto restaura el estado inicial curado de Atelier Dental y elimina los cambios realizados en esta sesión de demostración.",
    resetNotice:
      "Cualquier turno nuevo, paciente agregado o nota clínica creada durante esta sesión volverá a la base original de la clínica.",
    resetButton: "Restablecer datos de prueba",
    resetting: "Restableciendo...",
    keepData: "Conservar datos actuales",
    resetSuccess: "Datos de prueba restablecidos.",
    resetError: "No se pudieron restablecer los datos de prueba. Reintentá.",
    signOut: "Cerrar sesión",
    signingOut: "Cerrando sesión...",
    signOutError:
      "No se pudo cerrar la sesión en el espacio de trabajo. Reintentá.",
    darkMode: "Modo oscuro",
    lightMode: "Modo claro",
    switchDark: "Activar modo oscuro",
    switchLight: "Activar modo claro",
    toggleLanguage: "Cambiar idioma (ES/EN)",
  },
  landing: {
    metaTitle: "DMS: Gestión operativa odontológica",
    metaDescription:
      "Espacio de trabajo unificado para clínicas odontológicas: turnos, fichas de pacientes, catálogo de tratamientos y notas clínicas.",
    navWorkflow: "Flujo de trabajo",
    navArchitecture: "Arquitectura",
    navPhilosophy: "Filosofía",
    enterDemo: "Entrar a la demo",
    badge: "Espacio operativo para odontología",
    heroTitle: "Una forma más clara de llevar el día en la clínica.",
    heroSubtitle:
      "DMS reúne turnos, historias de pacientes, catálogo de tratamientos y notas operativas en un solo espacio diseñado para la atención odontológica.",
    openDemoCta: "Abrir espacio de demostración",
    reviewArchitectureCta: "Ver arquitectura técnica",
    previewBadge: "Demostración interactiva",
    previewTitle: "Atelier Dental · Vista operativa de la semana",
    previewDesc:
      "Navegación sincronizada entre sillones clínicos, estados de llegada en tiempo real y fichas con antecedentes médicos.",
    stats: {
      stat1Label: "Sillones sincronizados",
      stat1Value: "2 gabinetes",
      stat2Label: "Turnos coordinados",
      stat2Value: "Tiempo real",
      stat3Label: "Fichas clínicas",
      stat3Value: "100% integradas",
    },
    featuresHeading: "Diseñado para la realidad diaria de la clínica",
    featuresSubheading:
      "Cada módulo responde a una necesidad concreta del equipo odontológico: desde la llegada del paciente hasta el pase de guardia al finalizar el día.",
    features: {
      scheduleTitle: "Agenda sincronizada por sillón",
      scheduleDesc:
        "Visualización clara de tiempos clínicos, duraciones reales y prevención automática de solapamientos en sillones.",
      integrityTitle: "Integridad clínica relacional",
      integrityDesc:
        "Historias clínicas, turnos y notas enlazados sin duplicación ni riesgo de desincronización de datos.",
      accessibleTitle: "Accesibilidad de grado profesional",
      accessibleDesc:
        "Navegación completa por teclado, contraste verificado WCAG AA y soporte riguroso para lectores de pantalla.",
      protectedTitle: "Privacidad y resguardo total",
      protectedDesc:
        "Entorno demostrativo con datos ficticios curados, sesión aislada y restauración a estado inicial en un clic.",
    },
    architectureLabel: "Señales de ingeniería",
    architectureDescription:
      "Garantías arquitectónicas y rigor de ingeniería respaldando cada interacción clínica.",
    professionalStandards: "Estándares clínicos de nivel profesional",
    manifestoLabel: "Manifiesto de práctica",
    philosophyLabel: "Filosofía clínica",
    manifestoTitle:
      "Software diseñado para pasar a segundo plano frente al cuidado del paciente.",
    manifestoDescription:
      "Una plataforma de gestión clínica no debería demandar mayor carga mental que el instrumental sobre la bandeja operatoria.",
    demoLabel: "Espacio de trabajo en vivo",
    demoTitle: "Explora una jornada clínica completa y ordenada.",
    demoDescription:
      "Inicia una sesión de muestra al instante con datos ficticios cuidadosamente organizados. Sin creación de cuentas, contraseñas ni solicitud de información personal.",
    huddleTitle: "Reunión clínica diaria en un solo vistazo",
    huddleDesc:
      "Informe imprimible para la puesta en común del equipo al inicio de cada jornada: pacientes del día, sillón asignado y alertas médicas críticas.",
    huddlePoints: [
      "Identificación inmediata de alertas de salud (ej. alergias a antibióticos o vasoconstrictores)",
      "Balance de carga matutina y vespertina por profesional",
      "Control de pacientes en sala de espera y confirmaciones pendientes",
    ],
    archHeading: "Ingeniería sobria, predecible y moderna",
    archSubheading:
      "Construido sobre Next.js 16 con App Router, React 19, TypeScript estricto, Tailwind CSS v4 y PostgreSQL respaldado por Drizzle ORM.",
    archStack: [
      {
        label: "Frontend & Runtime",
        tech: "Next.js 16 + React 19",
        role: "Server Components y streaming reactivo",
      },
      {
        label: "Tipado y Lenguaje",
        tech: "TypeScript Estricto",
        role: "Contratos de dominio y validación con Zod",
      },
      {
        label: "Persistencia Relacional",
        tech: "PostgreSQL + Drizzle ORM",
        role: "Consultas SQL seguras y migraciones declarativas",
      },
      {
        label: "Autenticación de Sesión",
        tech: "Better Auth",
        role: "Sesiones aisladas y rutas de demostración protegidas",
      },
    ],
    footerRights: "DMS Atelier Dental · Todos los derechos reservados.",
    footerFictional:
      "Espacio de demostración con datos y pacientes estrictamente ficticios.",
    header: {
      sectionsNavLabel: "Secciones de la página",
      spaceLabel: "Espacio clínico",
      environmentLabel: "Entorno Atelier",
    },
    hero: {
      operatoryLabel: "Operatoria clínica",
      weekRange: "Semana del 11 al 15 de mayo de 2026",
      accessNote: "Acceso inmediato · Sin contraseñas requeridas",
      scheduleLabel: "Agenda semanal",
      scheduleMeta: "Atención en sillones · Vista de 5 días",
      screenshotAlt:
        "Agenda de DMS con la semana de trabajo de Atelier Dental y turnos distribuidos en cinco días",
      screenshotCaption: "Agenda · 11 al 15 de mayo de 2026",
      workspaceLabel: "Espacio de trabajo Atelier Dental",
      continuityLabel: "Continuidad operativa en clínica",
      appointmentSample: "Examen integral · 09:30 · Sillón 1",
      handoverNoteLabel: "Nota de pase de guardia",
      handoverNoteTime: "Hoy · 09:45",
      handoverNoteBody:
        "Dra. Jane Smith: Control de profilaxis de rutina confirmado",
    },
    metrics: {
      blocksLabel: "Bloques de agenda precisos",
      blocksDesc: "Alineados con el ritmo clínico habitual",
      conflictsLabel: "Conflictos o solapamientos de sillón",
      conflictsDesc: "Prevención garantizada de dobles reservas",
      contextLabel: "Contexto clínico preservado",
      contextDesc: "Historial y alertas vinculados de forma permanente",
      rhythmValue: "Continuo",
      rhythmLabel: "Ritmo de trabajo clínico",
      rhythmDesc: "Transición fluida entre recepción y gabinetes",
    },
    workflow: {
      scheduleStep: "Agenda",
      scheduleOperatory: "Sillón 1 · Turno mañana",
      scheduleDate: "Martes, 12 de mayo",
      scheduleAppointment: "Sofia Rossi · Examen integral",
      scheduleDuration: "Sillón 1 · 45 min de duración base",
      scheduleCoordination: "Coordinación de sillones de atención",
      scheduleResolution: "Resolución de grilla en 30 min",
      patientsStep: "Pacientes",
      patientsRecord: "PT-0081 · 3 visitas registradas",
      patientsAllergy: "Alergia a la penicilina",
      patientsPreference: "Prefiere turnos por la mañana",
      patientsTimeline: "Línea de tiempo clínica directa",
      patientsHistory: "Historial preservado",
      protocolsStep: "Protocolos",
      protocolsName: "Examen integral y limpieza",
      protocolsCategory: "Atención preventiva · Protocolo clínico",
      protocolsPreload: "Precarga la duración del turno automáticamente",
      protocolsStandard: "Protocolos estándar de Atelier",
      handoverStep: "Guardia",
      handoverPatient: "Sofia Rossi · Pase en sillón",
      handoverTime: "Hoy · 09:45",
      handoverBody:
        "La paciente prefiere turnos por la mañana. Se agendó control semestral de profilaxis para noviembre. Se verificó el odontograma de restauraciones.",
      handoverAuthor: "Registrado por Dra. Jane Smith",
      handoverVerified: "Entrada de sesión verificada",
    },
    journey: {
      title: "Recorrido clínico coordinado · Una mañana habitual en Atelier",
      summary: "4 etapas operativas · Sin registros fragmentados",
      receptionTitle: "Recepción e identificación",
      receptionDesc:
        "La paciente llega a recepción. Se confirma su identidad y se visualiza de inmediato la alerta por alergia a la penicilina.",
      operatoryTitle: "Asignación de sillón",
      operatoryDesc:
        "Se asigna el Sillón 1 a las 09:30. Bloque de 45 minutos reservado en la agenda semanal sin riesgo de superposición.",
      protocolTitle: "Guía por protocolo",
      protocolDesc:
        "El protocolo de examen integral precarga los tiempos y parámetros habituales del procedimiento.",
      handoverTitle: "Pase de guardia y próximo turno",
      handoverDesc:
        "Se asienta la nota clínica al pie del sillón. El turno de control a los 6 meses queda agendado antes de que la paciente deje recepción.",
    },
    engineering: {
      serverComponents: "Server Components por diseño",
      designTokens: "Tokens sin sobrecarga en runtime",
      typescriptLabel: "TypeScript estricto",
      schemaValidation: "Validación de esquemas de punta a punta",
      responsiveCoverage: "Cobertura responsive multidispositivo",
    },
    manifesto: {
      quote:
        "“En un consultorio de ritmo ágil, la claridad no es un capricho estético: es un principio de seguridad para el paciente. DMS elimina el ruido visual y los elementos superfluos para que el equipo clínico dedique toda su atención a lo verdaderamente importante: las personas.”",
      authorName: "Dra. Jane Smith",
      authorRole: "Directora de Operaciones Clínicas · Atelier Dental",
      standard:
        "Estándar Operativo Atelier Dental · Arquitectura clínica a medida",
      ergonomicsLabel: "Ergonomía serena",
      ergonomicsTitle: "Interfaces calmas",
      ergonomicsDesc:
        "Los gabinetes de atención demandan concentración y serenidad. Sin ventanas emergentes, sin elementos publicitarios ni menús innecesarios.",
      rhythmLabel: "Ritmo temporal",
      rhythmTitle: "Cadencia estructurada",
      rhythmDesc:
        "Diseñado en torno a intervalos realistas de 30 minutos que contemplan tiempos de esterilización, preparación de sillón y consulta con el paciente.",
      reliabilityLabel: "Confiabilidad rigurosa",
      reliabilityTitle: "Sincronización transaccional",
      reliabilityDesc:
        "Persistencia inmediata respaldada por integridad relacional, manteniendo a recepción y a los odontólogos en continua sincronía.",
    },
    demo: {
      scheduleItem:
        "Agenda de cinco días y múltiples sillones con turnos en vivo",
      patientsItem:
        "Dieciséis fichas de pacientes con alertas médicas e historial de visitas",
      treatmentsItem:
        "Catálogo clínico de tratamientos con duraciones de referencia",
      notesItem:
        "Notas cronológicas de pase de guardia con autoría profesional",
      sessionSummary:
        "Sesión instantánea preconfigurada · Entorno seguro de muestra · Datos reajustables",
      passTitle: "Pase de acreditación clínica",
      passVerified: "Sesión verificada",
      passRoleLabel: "Rol en clínica",
      passRoleValue: "Directora de Operaciones Clínicas",
      passIdentityLabel: "Identidad de sesión",
      passIdentityValue: "Dra. Jane Smith · Directora Médica",
      passDateLabel: "Fecha del espacio",
      passDateValue: "Martes, 12 de mayo de 2026",
      passPrivacyLabel: "Resguardo de privacidad",
      passPrivacyValue: "Entorno clínico aislado",
      passFootnote: "Acceso directo sin claves · Entorno de práctica aislado",
    },
    footer: {
      description:
        "Un espacio de gestión clínica enfocado, concebido para el ritmo semanal del consultorio. Turnos diarios, fichas de pacientes, catálogo de tratamientos y notas de pase de guardia unificados en un entorno sereno.",
      privacyNote: "Entorno clínico sintético con privacidad garantizada",
      viewsHeading: "Vistas del espacio",
      viewsSchedule: "Agenda · Vista semanal de 5 días",
      viewsToday: "Hoy · Agenda del día",
      viewsPatients: "Pacientes · Directorio e historial",
      viewsTreatments: "Tratamientos · Catálogo clínico",
      viewsNotes: "Notas · Pases de guardia y evoluciones",
      standardsHeading: "Sistemas y estándares",
      standardsServerRendered: "Interfaz ágil renderizada en servidor",
      standardsNoOverlap: "Agenda sin riesgo de solapamiento",
      standardsFeedback: "Respuesta inmediata en cada acción",
      standardsIsolatedSessions: "Sesiones de demostración aisladas",
      standardsAccessibility: "Accesibilidad completa WCAG AA",
      evaluationHeading: "Evaluación",
      evaluationNoSignUp: "Sin registro ni formularios",
      evaluationReset: "Restablecimiento de datos en un clic",
      evaluationNoRealData: "Sin datos reales de pacientes",
      copyright:
        "© 2026 Atelier Dental. Diseñado para la continuidad operativa en la práctica clínica.",
      engineeringLabel: "Ingeniería a medida",
      systemsDesignLabel: "Diseño de sistemas clínicos",
    },
    engineeringSignals: [
      {
        badge: "Sincronización clínica",
        description:
          "Un ritmo clínico semanal ordenado en bloques de 30 minutos. Evita superposiciones y desajustes de sillón con total claridad.",
        label: "Agenda sincronizada",
        spec: "16 pacientes · 8 tratamientos · ciclo de 5 días",
      },
      {
        badge: "Solidez del registro clínico",
        description:
          "Consistencia inmediata entre la recepción y los sillones de atención. Cada turno, cambio de estado y nota clínica queda preservado de forma segura.",
        label: "Integridad relacional",
        spec: "Registro unificado · Sincronización inmediata",
      },
      {
        badge: "Ergonomía de alto contraste",
        description:
          "Diseñado para el ritmo intenso de la práctica clínica. Navegación fluida, tipografía de alto contraste y control completo por teclado.",
        label: "Accesible por diseño",
        spec: "Legibilidad clínica y control ágil por teclado",
      },
      {
        badge: "Demostración clínica confidencial",
        description:
          "Exploración operativa completa con resguardo total de la privacidad. Datos de muestra aislados sin exposición de información real.",
        label: "Espacio protegido",
        spec: "Cohorte ficticia de Atelier · Sin datos personales reales",
      },
    ],
  },
  access: {
    metaTitle: "Acceso a la demostración",
    metaDescription:
      "Acceso inmediato al espacio de demostración de DMS para la clínica Atelier Dental.",
    backToHome: "Volver al inicio",
    badge: "Demostración de Atelier Dental",
    heading: "Acceder al espacio de trabajo",
    subheading:
      "Explora la gestión clínica cotidiana con una sesión preconfigurada en el servidor, sin necesidad de crear una cuenta.",
    cardTitle: "Sesión demostrativa preconfigurada",
    cardDesc:
      "Ingreso inmediato como Odontólogo Principal con pacientes, turnos semanales y notas clínicas listas para interactuar.",
    openWorkspace: "Entrar a la demo",
    opening: "Iniciando sesión...",
    features: {
      schedule: "Agenda semanal con 2 sillones operativos y estados en vivo",
      patients: "Fichas con antecedentes, alertas médicas y cronología",
      treatments: "Catálogo de 8 protocolos y prácticas estandarizadas",
      notes: "Pase de guardia con evoluciones y notas verificadas",
    },
    footerFictional:
      "Todos los datos de pacientes, turnos y profesionales son ficticios.",
    header: {
      backToDms: "Volver a DMS",
    },
    hero: {
      workspaceLabel: "Espacio de la clínica",
      weekLabel: "Semana 20",
      title: "Abrir el espacio de demostración de DMS",
      description:
        "No se requiere cuenta, contraseña ni datos personales. Ingresa a una jornada completa de una clínica ficticia y explora el espacio con total libertad.",
      accessSummary:
        "Acceso inmediato · Demostración restablecible · Sin registro",
    },
    pass: {
      title: "Resumen de la sesión demo",
      roleLabel: "Rol clínico",
      roleValue: "Dra. Jane Smith · Odontóloga principal",
      dateLabel: "Fecha de la clínica",
      dateValue: "Martes, 12 de mayo de 2026",
      viewsLabel: "Vistas del espacio",
      viewsValue: "Hoy, Agenda, Pacientes, Tratamientos y Notas.",
      resetLabel: "Restablecimiento",
      resetValue:
        "Los datos de muestra pueden volver al estado inicial con un solo clic.",
    },
    highlights: {
      schedule: "Agenda semanal de 5 días",
      patients: "16 Historias clínicas",
      treatments: "8 Protocolos de tratamiento",
    },
    preview: {
      todayLabel: "Agenda de hoy",
      liveLabel: "Espacio clínico activo",
      screenshotAlt:
        "DMS Vista de Hoy mostrando el próximo turno, agenda diaria, seguimientos y notas recientes para la clínica ficticia",
      dateCaption: "Hoy · Martes, 12 de mayo de 2026",
      surfaceLabel: "Atelier Dental · Espacio operativo",
      standardLabel: "Base estándar de la clínica",
      upNext: "Próximo: Alex Quinn",
      upNextDetail: "Higiene dental · Sillón 1",
    },
    button: {
      openError: "No se pudo abrir el espacio de demostración. Reintentá.",
      opening: "Abriendo espacio…",
      open: "Abrir espacio de demostración",
    },
  },
  guide: {
    badge: "Guía de la clínica",
    stepsCount: "4 pasos",
    title: "Explorar DMS",
    description:
      "Un recorrido guiado por las operaciones cotidianas de la clínica.",
    dismissAria: "Ocultar guía de inicio rápido",
    items: {
      scheduleTitle: "Revisar la agenda de hoy",
      scheduleDesc: "Visualiza la jornada de la clínica en orden cronológico.",
      patientTitle: "Abrir una ficha de paciente",
      patientDesc: "Accede al contexto completo e historial de un paciente.",
      rescheduleTitle: "Reprogramar un turno",
      rescheduleDesc: "Abre un turno activo para cambiar su horario o sillón.",
      noteTitle: "Añadir una nota",
      noteDesc: "Registra una evolución u observación clínica concisa.",
    },
  },
  dashboard: {
    metaTitle: "Hoy · Gestión clínica del día",
    metaDescription:
      "Visualización operativa del día en curso: agenda diaria, próximo turno, pacientes en recepción y pase de guardia.",
    heading: "Hoy",
    huddleAction: "Informe diario",
    huddleTitle: "Reunión clínica diaria",
    huddleSub: "Puesta en común matutina · Pacientes y alertas del día",
    huddleBadge: "Atelier Dental",
    huddlePrint: "Imprimir informe del día",
    huddleChair1: "Sillón 1 · Mañana y Tarde",
    huddleChair2: "Sillón 2 · Mañana y Tarde",
    nextAppointment: {
      badge: "En curso",
      heading: "Próximo turno",
      noneTitle: "Sin turnos inmediatos",
      noneDesc:
        "No hay turnos pendientes para la próxima hora en los sillones.",
      viewInSchedule: "Ver en la agenda",
      confirm: "Confirmar turno",
      confirmed: "Turno confirmado",
      arrive: "Registrar llegada",
      arrived: "En recepción",
    },
    todayAgenda: {
      badge: "Jornada del día",
      heading: "Agenda del día",
      count: (count: number) => `${count} ${count === 1 ? "turno" : "turnos"}`,
      emptyTitle: "No hay turnos programados para hoy.",
      emptyAction: "Nuevo turno",
      viewInSchedule: "Ver en la agenda",
      viewAppointmentAria: (patientName: string, time: string) =>
        `Ver turno de ${patientName} a las ${time} en la agenda`,
    },
    needsAttention: {
      badge: "Seguimiento",
      heading: "Requiere atención",
      description:
        "Turnos programados pendientes de confirmación antes de la consulta clínica.",
      viewInSchedule: "Ver en la agenda",
    },
    recentNotes: {
      badge: "Clínica",
      sub: "Pase de guardia",
      heading: "Notas recientes",
      viewLedger: "Ver libro de notas",
      emptyTitle: "Sin notas registradas hoy.",
      emptyDesc: "No se han emitido evoluciones clínicas en la jornada actual.",
      emptyAction: "Escribir nota",
    },
    loadingLabel: "Cargando la vista de hoy",
    loadError: {
      title: "No se pudieron cargar los datos del espacio.",
      description:
        "Los datos de muestra no están disponibles temporalmente. Reintente para recargar la agenda del día.",
      retry: "Reintentar",
    },
    header: {
      eyebrow: "Vista operativa diaria",
      practiceTimeLabel: "Hora de clínica",
      sessionLabel: "Sesión clínica activa",
      newAppointment: "Nuevo turno",
    },
    summary: {
      todayLabel: "Agenda del día",
      clinicalHours: "09:00 – 16:30 jornada clínica",
      frontDeskLabel: "Seguimiento de recepción",
      toConfirm: "por confirmar",
      awaitingConfirmation: "A la espera de confirmación",
      allConfirmed: "Todos los turnos confirmados",
      operatoryLabel: "Distribución de sillones",
      operatoriesActive: "Sillones 1 y 2 operativos",
      operatoryFlow: "Flujo continuo entre gabinetes",
      visitCount: (count: number) => (count === 1 ? "Consulta" : "Consultas"),
    },
    upNext: {
      immediateCare: "· Atención inmediata",
      operatoryAssigned: (operatory: number) =>
        `Sillón ${operatory} · Asignado`,
    },
    notes: {
      authorName: "Dra. Jane Smith",
    },
  },
  schedule: {
    metaTitle: "Agenda · Coordinación de turnos",
    metaDescription:
      "Planificación semanal de turnos odontológicos con control de sillones y prevención de solapamientos.",
    heading: "Agenda",
    weekScheduleAria: "Agenda semanal interactiva",
    weekScrollAria: "Agenda semanal desplazable",
    dayAgendaAria: "Agenda diaria",
    filterAll: "Todos los turnos",
    filterConfirmed: "Confirmados",
    filterScheduled: "Programados",
    filterArrived: "En recepción",
    filterOperatoryAll: "Todos los sillones",
    filterOperatory1: "Sillón 1",
    filterOperatory2: "Sillón 2",
    newAppointment: "Nuevo turno",
    createAppointment: "Crear turno",
    clearFilter: "Restablecer filtros",
    emptyFiltered:
      "No hay turnos que coincidan con los filtros de esta semana.",
    prevWeekAria: "Semana anterior",
    nextWeekAria: "Semana siguiente",
    prevDayAria: "Día anterior",
    nextDayAria: "Día siguiente",
    filterStatusAria: "Filtrar por estado del turno",
    filterOperatoryAria: "Filtrar por sillón",
    bookSlotAria: (day: string, time: string) =>
      `Agendar turno para ${day} a las ${time}`,
    openAppointmentAria: (status: string, details: string, time: string) =>
      `Abrir turno ${status.toLowerCase()} para ${details} a las ${time}`,
    draftAria: (time: string, minutes: number) =>
      `Turno en borrador a las ${time} por ${minutes} minutos`,
    draftLabel: "Turno en borrador",
    draftStatus: (minutes: number) => `Turno en borrador · ${minutes} min`,
    nowIndicator: "Ahora 08:30",
    todayBadge: "Hoy",
    contextTitleEdit: "Detalles del turno",
    contextTitleCreate: "Crear turno",
    contextDescEdit:
      "Actualiza los datos del turno o avanza al siguiente estado.",
    contextDescCreate: "Los nuevos turnos se crean con estado Programado.",
    form: {
      patient: "Paciente",
      selectPatient: "Seleccionar paciente...",
      treatment: "Tratamiento",
      selectTreatment: "Seleccionar tratamiento...",
      date: "Fecha",
      time: "Horario",
      operatory: "Sillón",
      durationMinutes: "Duración (minutos)",
      coordinationNote: "Nota de coordinación",
      coordinationNotePlaceholder: "Observaciones clínicas o de recepción...",
      coordinationNoteHint:
        "Visible para el equipo en la agenda y en la ficha del paciente.",
      submitCreate: "Crear turno",
      submitEdit: "Guardar cambios",
      creating: "Creando turno...",
      saving: "Guardando...",
      cancelAppointment: "Cancelar turno",
      confirmCancelTitle: "¿Cancelar este turno?",
      confirmCancelDesc:
        "El turno se marcará como Cancelado y el horario quedará liberado en la agenda.",
      confirmCancelAction: "Sí, cancelar turno",
      continueEditing: "Continuar editando",
      cancellationReasonPlaceholder:
        "Motivo de la cancelación (ej. aviso del paciente, reprogramación)...",
    },
    feedback: {
      created: "Turno creado.",
      updated: "Turno actualizado.",
      cancelled: "Turno cancelado.",
      completed: "Turno marcado como completado.",
      confirmed: "Turno confirmado.",
      arrived: "Llegada registrada en recepción.",
    },
    loadingLabel: "Cargando la agenda",
    loadError: {
      title: "No se pudo cargar la agenda.",
      description:
        "Los datos de muestra no están disponibles temporalmente. Reintente.",
      retry: "Reintentar",
    },
  },
  patients: {
    metaTitle: "Pacientes · Directorio de fichas",
    metaDescription:
      "Directorio de pacientes de Atelier Dental con historial clínico, preferencias y antecedentes.",
    heading: "Pacientes",
    addPatient: "Nuevo paciente",
    searchPlaceholder: "Buscar por nombre, documento o teléfono...",
    filterAll: "Todos los pacientes",
    filterScheduled: "Con turno programado",
    filterNoUpcoming: "Sin turno futuro",
    filterArchived: "Archivados",
    stats: {
      total: "Total registrados",
      withUpcoming: "Con turno futuro",
      noUpcoming: "Sin turno programado",
      archived: "Fichas archivadas",
    },
    emptySearch: "Ningún paciente coincide con esta búsqueda.",
    emptyFilter: "No hay pacientes en esta categoría.",
    emptyDesc: "Modifica los filtros o añade un nuevo paciente al directorio.",
    record: {
      backToDirectory: "Volver al directorio",
      vitalsTitle: "Antecedentes y preferencias",
      nextAppointmentCard: "Próxima atención",
      noneUpcoming: "Sin turno futuro coordinado",
      noneUpcomingDesc:
        "Este paciente no tiene turnos programados en la agenda.",
      scheduleNext: "Agendar turno",
      openUpcomingInSchedule: "Ver en la agenda",
      treatmentContext: "Tratamiento en curso",
      treatmentCategory: "Especialidad",
      treatmentDuration: "Duración estimada",
      latestNote: "Última evolución clínica",
      newNoteAction: "Nueva nota",
      archivePatient: "Archivar",
      archiveWarningActiveAppts:
        "Cancela o completa los turnos activos antes de archivar a este paciente.",
      archiveConfirmTitle: "¿Archivar esta ficha de paciente?",
      archiveConfirmDesc:
        "La ficha pasará a modo solo lectura y se ocultará de los filtros activos del directorio.",
      archiveConfirmAction: "Archivar paciente",
      archiving: "Archivando...",
      patientArchivedStatus:
        "Ficha archivada · Historial clínico preservado para consulta",
      activityTitle: "Cronología de atención",
      tabAll: "Todos",
      tabAppointments: "Turnos",
      tabNotes: "Notas",
      emptyActivity: "Sin actividad registrada para este paciente.",
      loadingLabel: "Cargando la ficha del paciente",
      notFoundTitle: "Paciente no encontrado",
      schedulingPref: {
        none: "Preferencia flexible",
        morning: "Prefiere turno mañana",
        afternoon: "Prefiere turno tarde",
        flexible: "Horario flexible",
      },
      alerts: {
        none: "Sin alerta médica registrada",
        penicillin: "Alergia a la penicilina",
        latex: "Sensibilidad al látex",
        hypertension: "Hipertensión controlada",
        anticoagulants: "Paciente bajo anticoagulantes",
      },
      eyebrow: "Ficha del paciente",
      loadError: {
        title: "No se pudo cargar la ficha del paciente.",
        description:
          "Los datos no están disponibles en este momento. Reintentá o volvé al directorio de pacientes.",
        backToPatients: "Volver a pacientes",
      },
      breadcrumbPatients: "Pacientes",
      archivedBadge: "Archivado",
      scheduleAppointment: "Crear turno",
      edit: "Editar",
      summaryLabel: "Resumen del paciente",
      alertLabel: "Alerta clínica",
      alertPrecautions:
        "Verificar precauciones clínicas antes de iniciar el tratamiento",
      alertStandard: "Aplica protocolo clínico estándar",
      visitsLabel: "Historial de atenciones",
      visitsDesc: "Consultas finalizadas en Atelier Dental",
      schedulingPrefLabel: "Preferencia de horario",
      schedulingPrefDesc: "Franja horaria preferida por el paciente",
      upcomingLabel: "Próximo turno y tratamiento vinculado",
      nextAppointmentLabel: "Próximo turno",
      viewInSchedule: "Ver en la agenda",
      linkedTreatmentLabel: "Tratamiento vinculado",
      viewTreatment: "Ver tratamiento",
      scheduledCareLabel: "Atención programada",
      noUpcomingTitle: "Sin turnos próximos agendados.",
      noUpcomingDesc:
        "Las próximas consultas programadas se reflejarán aquí y se mantienen diferenciadas de la cronología histórica.",
      bookAppointment: "Agendar turno",
      archivedNotice: (date: string) =>
        `Ficha archivada el ${date}. Este registro es de solo lectura y se conserva como referencia histórica.`,
      visitCount: (count: number) => (count === 1 ? "consulta" : "consultas"),
    },
    form: {
      titleNew: "Nuevo paciente",
      titleEdit: "Editar paciente",
      descNew:
        "Completa los datos de contacto y antecedentes para abrir la ficha.",
      descEdit: "Actualiza la información de contacto o antecedentes médicos.",
      fullName: "Nombre completo",
      phone: "Teléfono de contacto",
      email: "Correo electrónico",
      preferredTime: "Preferencia horaria",
      morning: "Turno mañana (08:00 a 13:00)",
      afternoon: "Turno tarde (14:00 a 19:00)",
      noPreference: "Sin preferencia horaria",
      clinicalAlerts: "Alertas médicas y antecedentes",
      clinicalAlertsHint:
        "Alergias, hipertensión, medicación habitual o condiciones que requieran precaución.",
      saveNew: "Agregar paciente",
      saveEdit: "Guardar cambios",
      saving: "Guardando...",
      feedbackCreated: "Paciente agregado al directorio.",
      feedbackUpdated: "Ficha del paciente actualizada.",
    },
    loadingLabel: "Cargando el directorio de pacientes",
  },
  treatments: {
    metaTitle: "Tratamientos · Catálogo clínico",
    metaDescription:
      "Catálogo de prácticas y procedimientos odontológicos estandarizados de Atelier Dental.",
    heading: "Tratamientos",
    subheading:
      "Protocolos y prácticas clínicas estandarizadas de Atelier Dental.",
    standardsTitle: "Estándares clínicos de Atelier Dental",
    standardsLedger: {
      specialties: "Especialidades activas",
      protocols: "Protocolos validados",
      standardDuration: "Tiempos estimados por tratamiento",
    },
    allCategories: "Todas las especialidades",
    searchPlaceholder: "Buscar tratamiento o protocolo...",
    scheduleAction: "Agendar",
    emptyTitle: "No se encontraron tratamientos.",
    emptyDesc:
      "Intenta con otro término de búsqueda o selecciona otra especialidad.",
    minutes: "min",
    loadingLabel: "Cargando el catálogo de tratamientos",
    loadError: {
      eyebrow: "Catálogo de tratamientos",
      title: "No se pudo cargar el catálogo de tratamientos.",
      description:
        "Los datos del catálogo no están disponibles en este momento. Por favor reintentá.",
      retry: "Reintentar",
    },
    header: {
      eyebrow: "Catálogo de tratamientos",
      protocolsLabel: "protocolos",
      specialtiesLabel: "especialidades",
    },
    summary: {
      formularyLabel: "Vademécum clínico",
      standardProtocols: "protocolos estándar",
      chairTimeLabel: "Tiempos de sillón",
      chairTimeDesc: "Duraciones de referencia para evitar superposiciones",
      schedulingLabel: "Coordinación de turnos",
      schedulingValue: "Agendamiento directo",
      schedulingDesc: "Carga automática de duración en la agenda semanal",
      specialtiesCount: (count: number) =>
        `En ${count} especialidades odontológicas`,
    },
  },
  notes: {
    metaTitle: "Notas · Pase de guardia clínico",
    metaDescription:
      "Registro cronológico de evoluciones y notas operativas del equipo odontológico.",
    heading: "Notas",
    subheading:
      "Registro cronológico de evoluciones clínicas y pase de guardia del equipo.",
    handoverLedger: "Libro de pase de guardia",
    newNote: "Nueva nota clínica",
    searchPlaceholder:
      "Buscar en el libro de notas por paciente o contenido...",
    filterAll: "Todas las notas",
    filterPatient: "Evoluciones de pacientes",
    filterShift: "Pase de guardia",
    filterFollowup: "Seguimiento",
    composer: {
      title: "Nueva nota clínica",
      description:
        "Registra una evolución u observación relevante para la atención del paciente.",
      patient: "Paciente asociado",
      selectPatient: "Seleccionar paciente...",
      category: "Tipo de nota",
      content: "Nota clínica",
      contentPlaceholder:
        "Describe la evolución clínica, indicaciones o acuerdos del pase de guardia...",
      submit: "Guardar nota",
      submitting: "Guardando nota...",
      feedbackSaved: "Nota de paciente guardada.",
    },
    emptyTitle: "No hay notas clínicas.",
    emptyDesc:
      "No se encontraron registros que coincidan con la búsqueda o el filtro seleccionado.",
    loadingLabel: "Cargando las notas de pacientes",
    loadError: {
      eyebrow: "Notas clínicas",
      title: "No se pudieron cargar las notas.",
      description:
        "Los datos de notas clínicas no están disponibles en este momento. Por favor reintentá.",
      retry: "Reintentar",
    },
  },
  notFound: {
    metaTitle: "Página no encontrada",
    metaDescription:
      "La ruta solicitada no está disponible en el espacio de trabajo de DMS.",
    heading: "Esta página no está disponible.",
    description:
      "No encontramos la ruta solicitada. Volvé al inicio de DMS o abrí el espacio de demostración para continuar.",
    openDemo: "Abrir espacio de demostración",
    backToDms: "Volver a DMS",
  },
};

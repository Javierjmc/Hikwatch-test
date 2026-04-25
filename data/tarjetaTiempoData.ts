import { TarjetaTiempo } from '@/types/employee';

// Datos extendidos de Tarjeta de Tiempo con 25+ registros diversos
export const tarjetaTiempoData: TarjetaTiempo[] = [
  // Tecnología - Desarrollo Frontend
  {
    employee: {
      id: "001",
      name: "Juan Pérez",
      organization: "Gerencia > Tecnología > Desarrollo > Frontend",
      department: "Desarrollo Frontend",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "002",
      name: "Ana Martínez",
      organization: "Gerencia > Tecnología > Desarrollo > Frontend",
      department: "Desarrollo Frontend",
      gerencia: "tecnologia"
    },
    estado: "Tarde",
    entrada: "08:15",
    salida: "17:30",
    horasTrabajadas: 8.25,
    registros: 2
  },
  {
    employee: {
      id: "003",
      name: "Laura Fernández",
      organization: "Gerencia > Tecnología > Desarrollo > Frontend",
      department: "Desarrollo Frontend",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "07:45",
    salida: "16:45",
    horasTrabajadas: 8.0,
    registros: 2
  },
  
  // Tecnología - Desarrollo Backend
  {
    employee: {
      id: "004",
      name: "Carlos Rodríguez",
      organization: "Gerencia > Tecnología > Desarrollo > Backend",
      department: "Desarrollo Backend",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "005",
      name: "Andrés Gómez",
      organization: "Gerencia > Tecnología > Desarrollo > Backend",
      department: "Desarrollo Backend",
      gerencia: "tecnologia"
    },
    estado: "Tarde",
    entrada: "08:10",
    salida: "17:10",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "006",
      name: "Miguel Ángel López",
      organization: "Gerencia > Tecnología > Desarrollo > Backend",
      department: "Desarrollo Backend",
      gerencia: "tecnologia"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },

  // Tecnología - Soporte Técnico
  {
    employee: {
      id: "007",
      name: "Patricia Díaz",
      organization: "Gerencia > Tecnología > Soporte Técnico",
      department: "Soporte Técnico",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "07:50",
    salida: "16:50",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "008",
      name: "Diego Herrera",
      organization: "Gerencia > Tecnología > Soporte Técnico",
      department: "Soporte Técnico",
      gerencia: "tecnologia"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },

  // RRHH - Reclutamiento
  {
    employee: {
      id: "009",
      name: "María García",
      organization: "Gerencia > RRHH > Reclutamiento",
      department: "Reclutamiento",
      gerencia: "rrhh"
    },
    estado: "Tarde",
    entrada: "08:15",
    salida: "17:30",
    horasTrabajadas: 8.25,
    registros: 2
  },
  {
    employee: {
      id: "010",
      name: "Sofía Ramírez",
      organization: "Gerencia > RRHH > Reclutamiento",
      department: "Reclutamiento",
      gerencia: "rrhh"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "011",
      name: "Carmen Torres",
      organization: "Gerencia > RRHH > Capacitación",
      department: "Capacitación",
      gerencia: "rrhh"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "012",
      name: "Roberto Silva",
      organization: "Gerencia > RRHH > Administración",
      department: "Administración",
      gerencia: "rrhh"
    },
    estado: "Normal",
    entrada: "07:55",
    salida: "16:55",
    horasTrabajadas: 8.0,
    registros: 2
  },

  // Operaciones - Logística
  {
    employee: {
      id: "013",
      name: "Luis Sánchez",
      organization: "Gerencia > Operaciones > Logística",
      department: "Logística",
      gerencia: "operaciones"
    },
    estado: "Tarde",
    entrada: "08:20",
    salida: "17:20",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "014",
      name: "Roberto Morales",
      organization: "Gerencia > Operaciones > Logística",
      department: "Logística",
      gerencia: "operaciones"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "015",
      name: "Monica Silva",
      organization: "Gerencia > Operaciones > Logística",
      department: "Logística",
      gerencia: "operaciones"
    },
    estado: "Normal",
    entrada: "07:55",
    salida: "16:55",
    horasTrabajadas: 8.0,
    registros: 2
  },

  // Operaciones - Producción
  {
    employee: {
      id: "016",
      name: "Fernando Castro",
      organization: "Gerencia > Operaciones > Producción",
      department: "Producción",
      gerencia: "operaciones"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "017",
      name: "José Luis Mendoza",
      organization: "Gerencia > Operaciones > Producción",
      department: "Producción",
      gerencia: "operaciones"
    },
    estado: "Tarde",
    entrada: "08:30",
    salida: "17:30",
    horasTrabajadas: 8.0,
    registros: 2
  },

  // Mantenimiento - Servicios Generales
  {
    employee: {
      id: "018",
      name: "Ricardo Vargas",
      organization: "Gerencia > Mantenimiento > Servicios Generales",
      department: "Servicios Generales",
      gerencia: "mantenimiento"
    },
    estado: "Normal",
    entrada: "07:45",
    salida: "16:45",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "019",
      name: "Elena Navarro",
      organization: "Gerencia > Mantenimiento > Servicios Generales",
      department: "Servicios Generales",
      gerencia: "mantenimiento"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },

  // Mantenimiento - Mantenimiento Preventivo
  {
    employee: {
      id: "020",
      name: "Antonio Ruiz",
      organization: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      department: "Mantenimiento Preventivo",
      gerencia: "mantenimiento"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "021",
      name: "Claudia Ortiz",
      organization: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      department: "Mantenimiento Preventivo",
      gerencia: "mantenimiento"
    },
    estado: "Tarde",
    entrada: "08:05",
    salida: "17:05",
    horasTrabajadas: 8.0,
    registros: 2
  },

  // Logística - Distribución
  {
    employee: {
      id: "022",
      name: "Gabriel Jiménez",
      organization: "Gerencia > Logística > Distribución",
      department: "Distribución",
      gerencia: "logistica"
    },
    estado: "Normal",
    entrada: "07:30",
    salida: "16:30",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "023",
      name: "Diana Flores",
      organization: "Gerencia > Logística > Distribución",
      department: "Distribución",
      gerencia: "logistica"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },

  // Logística - Transporte
  {
    employee: {
      id: "024",
      name: "Hugo Aguilar",
      organization: "Gerencia > Logística > Transporte",
      department: "Transporte",
      gerencia: "logistica"
    },
    estado: "Tarde",
    entrada: "08:25",
    salida: "17:25",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "025",
      name: "Patricia Rojas",
      organization: "Gerencia > Logística > Transporte",
      department: "Transporte",
      gerencia: "logistica"
    },
    estado: "Normal",
    entrada: "07:40",
    salida: "16:40",
    horasTrabajadas: 8.0,
    registros: 2
  },

  // Datos adicionales para superar 50 registros y mostrar paginación
  {
    employee: {
      id: "026",
      name: "Carlos Mendoza",
      organization: "Gerencia > Tecnología > Desarrollo > Frontend",
      department: "Desarrollo Frontend",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "027",
      name: "Ana Silva",
      organization: "Gerencia > Tecnología > Desarrollo > Backend",
      department: "Desarrollo Backend",
      gerencia: "tecnologia"
    },
    estado: "Tarde",
    entrada: "08:12",
    salida: "17:12",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "028",
      name: "Luis Fernández",
      organization: "Gerencia > Tecnología > Soporte Técnico",
      department: "Soporte Técnico",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "07:55",
    salida: "16:55",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "029",
      name: "María González",
      organization: "Gerencia > RRHH > Reclutamiento",
      department: "Reclutamiento",
      gerencia: "rrhh"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "030",
      name: "Roberto Díaz",
      organization: "Gerencia > RRHH > Capacitación",
      department: "Capacitación",
      gerencia: "rrhh"
    },
    estado: "Tarde",
    entrada: "08:18",
    salida: "17:18",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "031",
      name: "Patricia López",
      organization: "Gerencia > RRHH > Administración",
      department: "Administración",
      gerencia: "rrhh"
    },
    estado: "Normal",
    entrada: "07:50",
    salida: "16:50",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "032",
      name: "José Martínez",
      organization: "Gerencia > Operaciones > Logística",
      department: "Logística",
      gerencia: "operaciones"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "033",
      name: "Carmen Rodríguez",
      organization: "Gerencia > Operaciones > Producción",
      department: "Producción",
      gerencia: "operaciones"
    },
    estado: "Tarde",
    entrada: "08:22",
    salida: "17:22",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "034",
      name: "Miguel Ángel",
      organization: "Gerencia > Operaciones > Logística",
      department: "Logística",
      gerencia: "operaciones"
    },
    estado: "Normal",
    entrada: "07:45",
    salida: "16:45",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "035",
      name: "Sofía Herrera",
      organization: "Gerencia > Mantenimiento > Servicios Generales",
      department: "Servicios Generales",
      gerencia: "mantenimiento"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "036",
      name: "Diego Ramírez",
      organization: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      department: "Mantenimiento Preventivo",
      gerencia: "mantenimiento"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "037",
      name: "Laura Castro",
      organization: "Gerencia > Logística > Distribución",
      department: "Distribución",
      gerencia: "logistica"
    },
    estado: "Tarde",
    entrada: "08:08",
    salida: "17:08",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "038",
      name: "Fernando Jiménez",
      organization: "Gerencia > Logística > Transporte",
      department: "Transporte",
      gerencia: "logistica"
    },
    estado: "Normal",
    entrada: "07:35",
    salida: "16:35",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "039",
      name: "Claudia Flores",
      organization: "Gerencia > Tecnología > Desarrollo > Frontend",
      department: "Desarrollo Frontend",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "040",
      name: "Antonio Ortiz",
      organization: "Gerencia > Tecnología > Desarrollo > Backend",
      department: "Desarrollo Backend",
      gerencia: "tecnologia"
    },
    estado: "Tarde",
    entrada: "08:15",
    salida: "17:15",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "041",
      name: "Gabriel Aguilar",
      organization: "Gerencia > RRHH > Reclutamiento",
      department: "Reclutamiento",
      gerencia: "rrhh"
    },
    estado: "Normal",
    entrada: "07:52",
    salida: "16:52",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "042",
      name: "Diana Rojas",
      organization: "Gerencia > RRHH > Capacitación",
      department: "Capacitación",
      gerencia: "rrhh"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "043",
      name: "Hugo Vargas",
      organization: "Gerencia > Operaciones > Producción",
      department: "Producción",
      gerencia: "operaciones"
    },
    estado: "Tarde",
    entrada: "08:25",
    salida: "17:25",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "044",
      name: "Patricia Ruiz",
      organization: "Gerencia > Mantenimiento > Servicios Generales",
      department: "Servicios Generales",
      gerencia: "mantenimiento"
    },
    estado: "Normal",
    entrada: "07:48",
    salida: "16:48",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "045",
      name: "Ricardo Navarro",
      organization: "Gerencia > Logística > Distribución",
      department: "Distribución",
      gerencia: "logistica"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "046",
      name: "Elena Jiménez",
      organization: "Gerencia > Logística > Transporte",
      department: "Transporte",
      gerencia: "logistica"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "047",
      name: "José Luis Flores",
      organization: "Gerencia > Tecnología > Soporte Técnico",
      department: "Soporte Técnico",
      gerencia: "tecnologia"
    },
    estado: "Tarde",
    entrada: "08:10",
    salida: "17:10",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "048",
      name: "María Aguilar",
      organization: "Gerencia > Operaciones > Logística",
      department: "Logística",
      gerencia: "operaciones"
    },
    estado: "Normal",
    entrada: "07:58",
    salida: "16:58",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "049",
      name: "Carlos Ortiz",
      organization: "Gerencia > RRHH > Administración",
      department: "Administración",
      gerencia: "rrhh"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "050",
      name: "Ana Vargas",
      organization: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      department: "Mantenimiento Preventivo",
      gerencia: "mantenimiento"
    },
    estado: "Tarde",
    entrada: "08:05",
    salida: "17:05",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "051",
      name: "Luis Herrera",
      organization: "Gerencia > Tecnología > Desarrollo > Frontend",
      department: "Desarrollo Frontend",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "07:42",
    salida: "16:42",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "052",
      name: "Sofía Díaz",
      organization: "Gerencia > Operaciones > Producción",
      department: "Producción",
      gerencia: "operaciones"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "053",
      name: "Roberto Ramírez",
      organization: "Gerencia > Logística > Distribución",
      department: "Distribución",
      gerencia: "logistica"
    },
    estado: "Tarde",
    entrada: "08:12",
    salida: "17:12",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "054",
      name: "Patricia González",
      organization: "Gerencia > RRHH > Reclutamiento",
      department: "Reclutamiento",
      gerencia: "rrhh"
    },
    estado: "Normal",
    entrada: "07:55",
    salida: "16:55",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "055",
      name: "Miguel Castro",
      organization: "Gerencia > Mantenimiento > Servicios Generales",
      department: "Servicios Generales",
      gerencia: "mantenimiento"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },

  // Extensión de datos - 145 registros adicionales
  {
    employee: {
      id: "056",
      name: "Javier Morales",
      organization: "Gerencia > Tecnología > Desarrollo > Frontend",
      department: "Desarrollo Frontend",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "07:48",
    salida: "16:48",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "057",
      name: "Isabel Torres",
      organization: "Gerencia > RRHH > Administración",
      department: "Administración",
      gerencia: "rrhh"
    },
    estado: "Tarde",
    entrada: "08:25",
    salida: "17:25",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "058",
      name: "Ricardo Méndez",
      organization: "Gerencia > Operaciones > Producción",
      department: "Producción",
      gerencia: "operaciones"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "059",
      name: "Cecilia Vargas",
      organization: "Gerencia > Logística > Transporte",
      department: "Transporte",
      gerencia: "logistica"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "060",
      name: "Alberto Jiménez",
      organization: "Gerencia > Tecnología > Soporte Técnico",
      department: "Soporte Técnico",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "07:52",
    salida: "16:52",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "061",
      name: "Laura Castillo",
      organization: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      department: "Mantenimiento Preventivo",
      gerencia: "mantenimiento"
    },
    estado: "Tarde",
    entrada: "08:08",
    salida: "17:08",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "062",
      name: "Fernando Ortiz",
      organization: "Gerencia > Logística > Distribución",
      department: "Distribución",
      gerencia: "logistica"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "063",
      name: "Patricia Aguilar",
      organization: "Gerencia > RRHH > Capacitación",
      department: "Capacitación",
      gerencia: "rrhh"
    },
    estado: "Normal",
    entrada: "07:45",
    salida: "16:45",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "064",
      name: "Luis Fernando",
      organization: "Gerencia > Operaciones > Logística",
      department: "Logística",
      gerencia: "operaciones"
    },
    estado: "Tarde",
    entrada: "08:18",
    salida: "17:18",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "065",
      name: "Mónica Delgado",
      organization: "Gerencia > Tecnología > Desarrollo > Backend",
      department: "Desarrollo Backend",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "066",
      name: "Gabriel Rojas",
      organization: "Gerencia > Mantenimiento > Servicios Generales",
      department: "Servicios Generales",
      gerencia: "mantenimiento"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "067",
      name: "Diana Mendoza",
      organization: "Gerencia > RRHH > Reclutamiento",
      department: "Reclutamiento",
      gerencia: "rrhh"
    },
    estado: "Normal",
    entrada: "07:58",
    salida: "16:58",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "068",
      name: "Hugo Paredes",
      organization: "Gerencia > Logística > Transporte",
      department: "Transporte",
      gerencia: "logistica"
    },
    estado: "Tarde",
    entrada: "08:22",
    salida: "17:22",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "069",
      name: "Elena Salazar",
      organization: "Gerencia > Tecnología > Desarrollo > Frontend",
      department: "Desarrollo Frontend",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "070",
      name: "José Luis Ríos",
      organization: "Gerencia > Operaciones > Producción",
      department: "Producción",
      gerencia: "operaciones"
    },
    estado: "Normal",
    entrada: "07:55",
    salida: "16:55",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "071",
      name: "María Fernanda",
      organization: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      department: "Mantenimiento Preventivo",
      gerencia: "mantenimiento"
    },
    estado: "Tarde",
    entrada: "08:05",
    salida: "17:05",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "072",
      name: "Carlos Enrique",
      organization: "Gerencia > Tecnología > Soporte Técnico",
      department: "Soporte Técnico",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "07:50",
    salida: "16:50",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "073",
      name: "Ana Sofía",
      organization: "Gerencia > Logística > Distribución",
      department: "Distribución",
      gerencia: "logistica"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "074",
      name: "Roberto Carlos",
      organization: "Gerencia > RRHH > Administración",
      department: "Administración",
      gerencia: "rrhh"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "075",
      name: "Patricia Elena",
      organization: "Gerencia > Operaciones > Logística",
      department: "Logística",
      gerencia: "operaciones"
    },
    estado: "Tarde",
    entrada: "08:12",
    salida: "17:12",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "076",
      name: "Miguel Ángel",
      organization: "Gerencia > Tecnología > Desarrollo > Backend",
      department: "Desarrollo Backend",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "07:48",
    salida: "16:48",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "077",
      name: "Sofía Isabel",
      organization: "Gerencia > Mantenimiento > Servicios Generales",
      department: "Servicios Generales",
      gerencia: "mantenimiento"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "078",
      name: "Luis Alberto",
      organization: "Gerencia > RRHH > Capacitación",
      department: "Capacitación",
      gerencia: "rrhh"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "079",
      name: "Cecilia María",
      organization: "Gerencia > Logística > Transporte",
      department: "Transporte",
      gerencia: "logistica"
    },
    estado: "Tarde",
    entrada: "08:28",
    salida: "17:28",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "080",
      name: "Fernando José",
      organization: "Gerencia > Operaciones > Producción",
      department: "Producción",
      gerencia: "operaciones"
    },
    estado: "Normal",
    entrada: "07:52",
    salida: "16:52",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "081",
      name: "Gabriel Antonio",
      organization: "Gerencia > Tecnología > Desarrollo > Frontend",
      department: "Desarrollo Frontend",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "082",
      name: "Diana Patricia",
      organization: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      department: "Mantenimiento Preventivo",
      gerencia: "mantenimiento"
    },
    estado: "Tarde",
    entrada: "08:15",
    salida: "17:15",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "083",
      name: "Hugo Rafael",
      organization: "Gerencia > RRHH > Reclutamiento",
      department: "Reclutamiento",
      gerencia: "rrhh"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "084",
      name: "Elena Carmen",
      organization: "Gerencia > Tecnología > Soporte Técnico",
      department: "Soporte Técnico",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "07:45",
    salida: "16:45",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "085",
      name: "José Luis",
      organization: "Gerencia > Logística > Distribución",
      department: "Distribución",
      gerencia: "logistica"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "086",
      name: "María Isabel",
      organization: "Gerencia > Operaciones > Logística",
      department: "Logística",
      gerencia: "operaciones"
    },
    estado: "Tarde",
    entrada: "08:18",
    salida: "17:18",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "087",
      name: "Carlos Andrés",
      organization: "Gerencia > Mantenimiento > Servicios Generales",
      department: "Servicios Generales",
      gerencia: "mantenimiento"
    },
    estado: "Normal",
    entrada: "07:58",
    salida: "16:58",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "088",
      name: "Ana Cecilia",
      organization: "Gerencia > RRHH > Administración",
      department: "Administración",
      gerencia: "rrhh"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "089",
      name: "Roberto Miguel",
      organization: "Gerencia > Tecnología > Desarrollo > Backend",
      department: "Desarrollo Backend",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "090",
      name: "Patricia Sofía",
      organization: "Gerencia > Operaciones > Producción",
      department: "Producción",
      gerencia: "operaciones"
    },
    estado: "Tarde",
    entrada: "08:25",
    salida: "17:25",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "091",
      name: "Miguel Gabriel",
      organization: "Gerencia > Logística > Transporte",
      department: "Transporte",
      gerencia: "logistica"
    },
    estado: "Normal",
    entrada: "07:42",
    salida: "16:42",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "092",
      name: "Sofía Elena",
      organization: "Gerencia > RRHH > Capacitación",
      department: "Capacitación",
      gerencia: "rrhh"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "093",
      name: "Luis Fernando",
      organization: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      department: "Mantenimiento Preventivo",
      gerencia: "mantenimiento"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "094",
      name: "Cecilia María",
      organization: "Gerencia > Tecnología > Desarrollo > Frontend",
      department: "Desarrollo Frontend",
      gerencia: "tecnologia"
    },
    estado: "Tarde",
    entrada: "08:08",
    salida: "17:08",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "095",
      name: "Fernando José",
      organization: "Gerencia > RRHH > Reclutamiento",
      department: "Reclutamiento",
      gerencia: "rrhh"
    },
    estado: "Normal",
    entrada: "07:55",
    salida: "16:55",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "096",
      name: "Gabriel Luis",
      organization: "Gerencia > Operaciones > Logística",
      department: "Logística",
      gerencia: "operaciones"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "097",
      name: "Diana Carmen",
      organization: "Gerencia > Tecnología > Soporte Técnico",
      department: "Soporte Técnico",
      gerencia: "tecnologia"
    },
    estado: "Tarde",
    entrada: "08:12",
    salida: "17:12",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "098",
      name: "Hugo Roberto",
      organization: "Gerencia > Logística > Distribución",
      department: "Distribución",
      gerencia: "logistica"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "099",
      name: "Elena Patricia",
      organization: "Gerencia > Mantenimiento > Servicios Generales",
      department: "Servicios Generales",
      gerencia: "mantenimiento"
    },
    estado: "Normal",
    entrada: "07:48",
    salida: "16:48",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "100",
      name: "José Miguel",
      organization: "Gerencia > Operaciones > Producción",
      department: "Producción",
      gerencia: "operaciones"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "101",
      name: "María José",
      organization: "Gerencia > RRHH > Administración",
      department: "Administración",
      gerencia: "rrhh"
    },
    estado: "Tarde",
    entrada: "08:22",
    salida: "17:22",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "102",
      name: "Carlos Gabriel",
      organization: "Gerencia > Tecnología > Desarrollo > Backend",
      department: "Desarrollo Backend",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "07:52",
    salida: "16:52",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "103",
      name: "Ana Luisa",
      organization: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      department: "Mantenimiento Preventivo",
      gerencia: "mantenimiento"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "104",
      name: "Roberto Andrés",
      organization: "Gerencia > Logística > Transporte",
      department: "Transporte",
      gerencia: "logistica"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "105",
      name: "Patricia Isabel",
      organization: "Gerencia > RRHH > Capacitación",
      department: "Capacitación",
      gerencia: "rrhh"
    },
    estado: "Tarde",
    entrada: "08:18",
    salida: "17:18",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "106",
      name: "Miguel Fernando",
      organization: "Gerencia > Operaciones > Logística",
      department: "Logística",
      gerencia: "operaciones"
    },
    estado: "Normal",
    entrada: "07:45",
    salida: "16:45",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "107",
      name: "Sofía Carmen",
      organization: "Gerencia > Tecnología > Desarrollo > Frontend",
      department: "Desarrollo Frontend",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "108",
      name: "Luis Eduardo",
      organization: "Gerencia > RRHH > Reclutamiento",
      department: "Reclutamiento",
      gerencia: "rrhh"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "109",
      name: "Cecilia Patricia",
      organization: "Gerencia > Mantenimiento > Servicios Generales",
      department: "Servicios Generales",
      gerencia: "mantenimiento"
    },
    estado: "Tarde",
    entrada: "08:05",
    salida: "17:05",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "110",
      name: "Fernando Hugo",
      organization: "Gerencia > Tecnología > Soporte Técnico",
      department: "Soporte Técnico",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "07:58",
    salida: "16:58",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "111",
      name: "Gabriel Elena",
      organization: "Gerencia > Logística > Distribución",
      department: "Distribución",
      gerencia: "logistica"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "112",
      name: "Diana María",
      organization: "Gerencia > Operaciones > Producción",
      department: "Producción",
      gerencia: "operaciones"
    },
    estado: "Tarde",
    entrada: "08:28",
    salida: "17:28",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "113",
      name: "Hugo José",
      organization: "Gerencia > RRHH > Administración",
      department: "Administración",
      gerencia: "rrhh"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "114",
      name: "Elena Carlos",
      organization: "Gerencia > Tecnología > Desarrollo > Backend",
      department: "Desarrollo Backend",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "07:42",
    salida: "16:42",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "115",
      name: "José Roberto",
      organization: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      department: "Mantenimiento Preventivo",
      gerencia: "mantenimiento"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "116",
      name: "María Patricia",
      organization: "Gerencia > Logística > Transporte",
      department: "Transporte",
      gerencia: "logistica"
    },
    estado: "Tarde",
    entrada: "08:15",
    salida: "17:15",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "117",
      name: "Carlos Miguel",
      organization: "Gerencia > Operaciones > Logística",
      department: "Logística",
      gerencia: "operaciones"
    },
    estado: "Normal",
    entrada: "07:55",
    salida: "16:55",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "118",
      name: "Ana Sofía",
      organization: "Gerencia > RRHH > Capacitación",
      department: "Capacitación",
      gerencia: "rrhh"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "119",
      name: "Roberto Luis",
      organization: "Gerencia > Tecnología > Desarrollo > Frontend",
      department: "Desarrollo Frontend",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "120",
      name: "Patricia Cecilia",
      organization: "Gerencia > Mantenimiento > Servicios Generales",
      department: "Servicios Generales",
      gerencia: "mantenimiento"
    },
    estado: "Tarde",
    entrada: "08:08",
    salida: "17:08",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "121",
      name: "Miguel Fernando",
      organization: "Gerencia > RRHH > Reclutamiento",
      department: "Reclutamiento",
      gerencia: "rrhh"
    },
    estado: "Normal",
    entrada: "07:48",
    salida: "16:48",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "122",
      name: "Sofía Gabriela",
      organization: "Gerencia > Tecnología > Soporte Técnico",
      department: "Soporte Técnico",
      gerencia: "tecnologia"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "123",
      name: "Luis Diana",
      organization: "Gerencia > Logística > Distribución",
      department: "Distribución",
      gerencia: "logistica"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "124",
      name: "Cecilia Hugo",
      organization: "Gerencia > Operaciones > Producción",
      department: "Producción",
      gerencia: "operaciones"
    },
    estado: "Tarde",
    entrada: "08:22",
    salida: "17:22",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "125",
      name: "Fernando Elena",
      organization: "Gerencia > RRHH > Administración",
      department: "Administración",
      gerencia: "rrhh"
    },
    estado: "Normal",
    entrada: "07:52",
    salida: "16:52",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "126",
      name: "Gabriel José",
      organization: "Gerencia > Tecnología > Desarrollo > Backend",
      department: "Desarrollo Backend",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "127",
      name: "Diana María",
      organization: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      department: "Mantenimiento Preventivo",
      gerencia: "mantenimiento"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "128",
      name: "Hugo Carlos",
      organization: "Gerencia > Logística > Transporte",
      department: "Transporte",
      gerencia: "logistica"
    },
    estado: "Tarde",
    entrada: "08:18",
    salida: "17:18",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "129",
      name: "Elena Roberto",
      organization: "Gerencia > Operaciones > Logística",
      department: "Logística",
      gerencia: "operaciones"
    },
    estado: "Normal",
    entrada: "07:45",
    salida: "16:45",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "130",
      name: "José Patricia",
      organization: "Gerencia > RRHH > Capacitación",
      department: "Capacitación",
      gerencia: "rrhh"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "131",
      name: "María Miguel",
      organization: "Gerencia > Tecnología > Desarrollo > Frontend",
      department: "Desarrollo Frontend",
      gerencia: "tecnologia"
    },
    estado: "Tarde",
    entrada: "08:25",
    salida: "17:25",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "132",
      name: "Carlos Sofía",
      organization: "Gerencia > Mantenimiento > Servicios Generales",
      department: "Servicios Generales",
      gerencia: "mantenimiento"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "133",
      name: "Ana Luis",
      organization: "Gerencia > RRHH > Reclutamiento",
      department: "Reclutamiento",
      gerencia: "rrhh"
    },
    estado: "Normal",
    entrada: "07:58",
    salida: "16:58",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "134",
      name: "Roberto Cecilia",
      organization: "Gerencia > Tecnología > Soporte Técnico",
      department: "Soporte Técnico",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "135",
      name: "Patricia Fernando",
      organization: "Gerencia > Logística > Distribución",
      department: "Distribución",
      gerencia: "logistica"
    },
    estado: "Tarde",
    entrada: "08:12",
    salida: "17:12",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "136",
      name: "Miguel Gabriel",
      organization: "Gerencia > Operaciones > Producción",
      department: "Producción",
      gerencia: "operaciones"
    },
    estado: "Normal",
    entrada: "07:42",
    salida: "16:42",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "137",
      name: "Sofía Diana",
      organization: "Gerencia > RRHH > Administración",
      department: "Administración",
      gerencia: "rrhh"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "138",
      name: "Luis Hugo",
      organization: "Gerencia > Tecnología > Desarrollo > Backend",
      department: "Desarrollo Backend",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "139",
      name: "Cecilia Elena",
      organization: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      department: "Mantenimiento Preventivo",
      gerencia: "mantenimiento"
    },
    estado: "Tarde",
    entrada: "08:05",
    salida: "17:05",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "140",
      name: "Fernando José",
      organization: "Gerencia > Logística > Transporte",
      department: "Transporte",
      gerencia: "logistica"
    },
    estado: "Normal",
    entrada: "07:55",
    salida: "16:55",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "141",
      name: "Gabriel Carlos",
      organization: "Gerencia > Operaciones > Logística",
      department: "Logística",
      gerencia: "operaciones"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "142",
      name: "Diana Roberto",
      organization: "Gerencia > RRHH > Capacitación",
      department: "Capacitación",
      gerencia: "rrhh"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "143",
      name: "Hugo Patricia",
      organization: "Gerencia > Tecnología > Desarrollo > Frontend",
      department: "Desarrollo Frontend",
      gerencia: "tecnologia"
    },
    estado: "Tarde",
    entrada: "08:28",
    salida: "17:28",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "144",
      name: "Elena Miguel",
      organization: "Gerencia > Mantenimiento > Servicios Generales",
      department: "Servicios Generales",
      gerencia: "mantenimiento"
    },
    estado: "Normal",
    entrada: "07:48",
    salida: "16:48",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "145",
      name: "José Sofía",
      organization: "Gerencia > RRHH > Reclutamiento",
      department: "Reclutamiento",
      gerencia: "rrhh"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "146",
      name: "María Luis",
      organization: "Gerencia > Tecnología > Soporte Técnico",
      department: "Soporte Técnico",
      gerencia: "tecnologia"
    },
    estado: "Tarde",
    entrada: "08:15",
    salida: "17:15",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "147",
      name: "Carlos Ana",
      organization: "Gerencia > Logística > Distribución",
      department: "Distribución",
      gerencia: "logistica"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "148",
      name: "Roberto Cecilia",
      organization: "Gerencia > Operaciones > Producción",
      department: "Producción",
      gerencia: "operaciones"
    },
    estado: "Normal",
    entrada: "07:52",
    salida: "16:52",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "149",
      name: "Patricia Fernando",
      organization: "Gerencia > RRHH > Administración",
      department: "Administración",
      gerencia: "rrhh"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "150",
      name: "Miguel Gabriel",
      organization: "Gerencia > Tecnología > Desarrollo > Backend",
      department: "Desarrollo Backend",
      gerencia: "tecnologia"
    },
    estado: "Tarde",
    entrada: "08:22",
    salida: "17:22",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "151",
      name: "Sofía Diana",
      organization: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      department: "Mantenimiento Preventivo",
      gerencia: "mantenimiento"
    },
    estado: "Normal",
    entrada: "07:45",
    salida: "16:45",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "152",
      name: "Luis Hugo",
      organization: "Gerencia > Logística > Transporte",
      department: "Transporte",
      gerencia: "logistica"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "153",
      name: "Cecilia Elena",
      organization: "Gerencia > Operaciones > Logística",
      department: "Logística",
      gerencia: "operaciones"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "154",
      name: "Fernando José",
      organization: "Gerencia > RRHH > Capacitación",
      department: "Capacitación",
      gerencia: "rrhh"
    },
    estado: "Tarde",
    entrada: "08:08",
    salida: "17:08",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "155",
      name: "Gabriel Carlos",
      organization: "Gerencia > Tecnología > Desarrollo > Frontend",
      department: "Desarrollo Frontend",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "07:58",
    salida: "16:58",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "156",
      name: "Diana Roberto",
      organization: "Gerencia > Mantenimiento > Servicios Generales",
      department: "Servicios Generales",
      gerencia: "mantenimiento"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "157",
      name: "Hugo Patricia",
      organization: "Gerencia > RRHH > Reclutamiento",
      department: "Reclutamiento",
      gerencia: "rrhh"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "158",
      name: "Elena Miguel",
      organization: "Gerencia > Tecnología > Soporte Técnico",
      department: "Soporte Técnico",
      gerencia: "tecnologia"
    },
    estado: "Tarde",
    entrada: "08:18",
    salida: "17:18",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "159",
      name: "José Sofía",
      organization: "Gerencia > Logística > Distribución",
      department: "Distribución",
      gerencia: "logistica"
    },
    estado: "Normal",
    entrada: "07:42",
    salida: "16:42",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "160",
      name: "María Luis",
      organization: "Gerencia > Operaciones > Producción",
      department: "Producción",
      gerencia: "operaciones"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "161",
      name: "Carlos Ana",
      organization: "Gerencia > RRHH > Administración",
      department: "Administración",
      gerencia: "rrhh"
    },
    estado: "Tarde",
    entrada: "08:25",
    salida: "17:25",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "162",
      name: "Roberto Cecilia",
      organization: "Gerencia > Tecnología > Desarrollo > Backend",
      department: "Desarrollo Backend",
      gerencia: "tecnologia"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "163",
      name: "Patricia Fernando",
      organization: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      department: "Mantenimiento Preventivo",
      gerencia: "mantenimiento"
    },
    estado: "Normal",
    entrada: "07:55",
    salida: "16:55",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "164",
      name: "Miguel Gabriel",
      organization: "Gerencia > Logística > Transporte",
      department: "Transporte",
      gerencia: "logistica"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "165",
      name: "Sofía Diana",
      organization: "Gerencia > Operaciones > Logística",
      department: "Logística",
      gerencia: "operaciones"
    },
    estado: "Tarde",
    entrada: "08:12",
    salida: "17:12",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "166",
      name: "Luis Hugo",
      organization: "Gerencia > RRHH > Capacitación",
      department: "Capacitación",
      gerencia: "rrhh"
    },
    estado: "Normal",
    entrada: "07:48",
    salida: "16:48",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "167",
      name: "Cecilia Elena",
      organization: "Gerencia > Tecnología > Desarrollo > Frontend",
      department: "Desarrollo Frontend",
      gerencia: "tecnologia"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "168",
      name: "Fernando José",
      organization: "Gerencia > Mantenimiento > Servicios Generales",
      department: "Servicios Generales",
      gerencia: "mantenimiento"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "169",
      name: "Gabriel Carlos",
      organization: "Gerencia > RRHH > Reclutamiento",
      department: "Reclutamiento",
      gerencia: "rrhh"
    },
    estado: "Tarde",
    entrada: "08:08",
    salida: "17:08",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "170",
      name: "Diana Roberto",
      organization: "Gerencia > Tecnología > Soporte Técnico",
      department: "Soporte Técnico",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "07:52",
    salida: "16:52",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "171",
      name: "Hugo Patricia",
      organization: "Gerencia > Logística > Distribución",
      department: "Distribución",
      gerencia: "logistica"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "172",
      name: "Elena Miguel",
      organization: "Gerencia > Operaciones > Producción",
      department: "Producción",
      gerencia: "operaciones"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "173",
      name: "José Sofía",
      organization: "Gerencia > RRHH > Administración",
      department: "Administración",
      gerencia: "rrhh"
    },
    estado: "Tarde",
    entrada: "08:22",
    salida: "17:22",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "174",
      name: "María Luis",
      organization: "Gerencia > Tecnología > Desarrollo > Backend",
      department: "Desarrollo Backend",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "07:45",
    salida: "16:45",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "175",
      name: "Carlos Ana",
      organization: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      department: "Mantenimiento Preventivo",
      gerencia: "mantenimiento"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "176",
      name: "Roberto Cecilia",
      organization: "Gerencia > Logística > Transporte",
      department: "Transporte",
      gerencia: "logistica"
    },
    estado: "Tarde",
    entrada: "08:15",
    salida: "17:15",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "177",
      name: "Patricia Fernando",
      organization: "Gerencia > Operaciones > Logística",
      department: "Logística",
      gerencia: "operaciones"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "178",
      name: "Miguel Gabriel",
      organization: "Gerencia > RRHH > Capacitación",
      department: "Capacitación",
      gerencia: "rrhh"
    },
    estado: "Normal",
    entrada: "07:58",
    salida: "16:58",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "179",
      name: "Sofía Diana",
      organization: "Gerencia > Tecnología > Desarrollo > Frontend",
      department: "Desarrollo Frontend",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "180",
      name: "Luis Hugo",
      organization: "Gerencia > Mantenimiento > Servicios Generales",
      department: "Servicios Generales",
      gerencia: "mantenimiento"
    },
    estado: "Tarde",
    entrada: "08:28",
    salida: "17:28",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "181",
      name: "Cecilia Elena",
      organization: "Gerencia > RRHH > Reclutamiento",
      department: "Reclutamiento",
      gerencia: "rrhh"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "182",
      name: "Fernando José",
      organization: "Gerencia > Tecnología > Soporte Técnico",
      department: "Soporte Técnico",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "07:42",
    salida: "16:42",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "183",
      name: "Gabriel Carlos",
      organization: "Gerencia > Logística > Distribución",
      department: "Distribución",
      gerencia: "logistica"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "184",
      name: "Diana Roberto",
      organization: "Gerencia > Operaciones > Producción",
      department: "Producción",
      gerencia: "operaciones"
    },
    estado: "Tarde",
    entrada: "08:18",
    salida: "17:18",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "185",
      name: "Hugo Patricia",
      organization: "Gerencia > RRHH > Administración",
      department: "Administración",
      gerencia: "rrhh"
    },
    estado: "Normal",
    entrada: "07:55",
    salida: "16:55",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "186",
      name: "Elena Miguel",
      organization: "Gerencia > Tecnología > Desarrollo > Backend",
      department: "Desarrollo Backend",
      gerencia: "tecnologia"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "187",
      name: "José Sofía",
      organization: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      department: "Mantenimiento Preventivo",
      gerencia: "mantenimiento"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "188",
      name: "María Luis",
      organization: "Gerencia > Logística > Transporte",
      department: "Transporte",
      gerencia: "logistica"
    },
    estado: "Tarde",
    entrada: "08:05",
    salida: "17:05",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "189",
      name: "Carlos Ana",
      organization: "Gerencia > Operaciones > Logística",
      department: "Logística",
      gerencia: "operaciones"
    },
    estado: "Normal",
    entrada: "07:48",
    salida: "16:48",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "190",
      name: "Roberto Cecilia",
      organization: "Gerencia > RRHH > Capacitación",
      department: "Capacitación",
      gerencia: "rrhh"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "191",
      name: "Patricia Fernando",
      organization: "Gerencia > Tecnología > Desarrollo > Frontend",
      department: "Desarrollo Frontend",
      gerencia: "tecnologia"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "192",
      name: "Miguel Gabriel",
      organization: "Gerencia > Mantenimiento > Servicios Generales",
      department: "Servicios Generales",
      gerencia: "mantenimiento"
    },
    estado: "Tarde",
    entrada: "08:12",
    salida: "17:12",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "193",
      name: "Sofía Diana",
      organization: "Gerencia > RRHH > Reclutamiento",
      department: "Reclutamiento",
      gerencia: "rrhh"
    },
    estado: "Normal",
    entrada: "07:52",
    salida: "16:52",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "194",
      name: "Luis Hugo",
      organization: "Gerencia > Tecnología > Soporte Técnico",
      department: "Soporte Técnico",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "195",
      name: "Cecilia Elena",
      organization: "Gerencia > Logística > Distribución",
      department: "Distribución",
      gerencia: "logistica"
    },
    estado: "Tarde",
    entrada: "08:22",
    salida: "17:22",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "196",
      name: "Fernando José",
      organization: "Gerencia > Operaciones > Producción",
      department: "Producción",
      gerencia: "operaciones"
    },
    estado: "Ausente",
    entrada: "--:--",
    salida: "--:--",
    horasTrabajadas: 0,
    registros: 0
  },
  {
    employee: {
      id: "197",
      name: "Gabriel Carlos",
      organization: "Gerencia > RRHH > Administración",
      department: "Administración",
      gerencia: "rrhh"
    },
    estado: "Normal",
    entrada: "07:45",
    salida: "16:45",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "198",
      name: "Diana Roberto",
      organization: "Gerencia > Tecnología > Desarrollo > Backend",
      department: "Desarrollo Backend",
      gerencia: "tecnologia"
    },
    estado: "Normal",
    entrada: "08:00",
    salida: "17:00",
    horasTrabajadas: 8.5,
    registros: 2
  },
  {
    employee: {
      id: "199",
      name: "Hugo Patricia",
      organization: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      department: "Mantenimiento Preventivo",
      gerencia: "mantenimiento"
    },
    estado: "Tarde",
    entrada: "08:08",
    salida: "17:08",
    horasTrabajadas: 8.0,
    registros: 2
  },
  {
    employee: {
      id: "200",
      name: "Elena Miguel",
      organization: "Gerencia > Logística > Transporte",
      department: "Transporte",
      gerencia: "logistica"
    },
    estado: "Normal",
    entrada: "07:58",
    salida: "16:58",
    horasTrabajadas: 8.0,
    registros: 2
  }
];

// Función para obtener datos filtrados (usará filtros reales después)
export const getFilteredTarjetaTiempo = (filters?: any): TarjetaTiempo[] => {
  if (!filters || Object.keys(filters).length === 0) {
    return tarjetaTiempoData;
  }

  return tarjetaTiempoData.filter(item => {
    // Filtro por búsqueda
    if (filters.busqueda) {
      const searchTerm = filters.busqueda.toLowerCase();
      const matchesSearch = 
        item.employee.name.toLowerCase().includes(searchTerm) ||
        item.employee.id.toLowerCase().includes(searchTerm);
      if (!matchesSearch) return false;
    }

    // Filtro por gerencia
    if (filters.gerencia && item.employee.gerencia !== filters.gerencia) {
      return false;
    }

    // Filtro por departamento
    if (filters.departamento && item.employee.department !== filters.departamento) {
      return false;
    }

    // Filtro por estados (múltiple)
    if (filters.estados) {
      const estadosArray = filters.estados.split(',');
      if (!estadosArray.includes(item.estado)) {
        return false;
      }
    }

    return true;
  });
};

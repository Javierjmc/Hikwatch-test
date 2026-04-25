// Interfaces para datos de empleados y registros de tiempo

export interface Employee {
  id: string;
  name: string;
  organization: string;
  department?: string;
  gerencia?: string;
}

export interface TarjetaTiempo {
  employee: Employee;
  estado: 'Normal' | 'Tarde' | 'Ausente';
  entrada: string;
  salida: string;
  horasTrabajadas: number;
  registros: number;
}

export interface HorasTrabajadas {
  employee: Employee;
  totalHoras: number;
  entrada: string;
  salida: string;
  tardanza: number;
  horasAusente: number;
}

export interface LlegadaTardia {
  employee: Employee;
  turno: string;
  entradaReal: string;
  salidaReal: string;
  horaNormal: string;
  tardanza: string;
}

export interface Ausencia {
  employee: Employee;
  fecha: string;
  motivo?: string;
  justificada: boolean;
}

// Interfaces para filtros
export interface FiltrosTab {
  gerencia?: string;
  departamento?: string;
  fechaInicio?: string;
  fechaFin?: string;
  busqueda?: string;
  estados?: string; // Multiple estados separated by commas
}

// Interfaces para paginación
export interface Paginacion {
  pagina: number;
  pageSize: number;
  total: number;
}

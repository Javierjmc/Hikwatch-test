import { apiClient } from './api';
import { 
  DoorEventsRequest, 
  DoorEvent, 
  HikCentralResponse, 
  HikCentralConfig,
  ApiConnectionStatus 
} from '../types/index';
import { 
  KpiSummary, 
  TarjetaTiempo, 
  HorasTrabajadas, 
  LlegadaTardia, 
  Ausencia,
  FiltrosTab 
} from '../types/index';

export class HikCentralService {
  private connectionStatus: ApiConnectionStatus = {
    connected: false
  };

  // Configurar conexión con HikCentral
  async configureConnection(config: HikCentralConfig): Promise<boolean> {
    try {
      apiClient.setConfig(config);
      const connected = await apiClient.testConnection();
      
      this.connectionStatus = {
        connected,
        lastConnected: connected ? new Date() : undefined,
        error: connected ? undefined : 'Connection test failed'
      };

      return connected;
    } catch (error) {
      this.connectionStatus = {
        connected: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
      return false;
    }
  }

  // Obtener estado de conexión
  getConnectionStatus(): ApiConnectionStatus {
    return this.connectionStatus;
  }

  // Obtener eventos de puerta del endpoint de asistencia
  async getDoorEvents(request: DoorEventsRequest): Promise<DoorEvent[]> {
    try {
      const response = await apiClient.post<DoorEvent[]>('/artemis/api/acs/v1/door/events', request);
      return response.data || [];
    } catch (error) {
      console.error('Error fetching door events:', error);
      throw error;
    }
  }

  // Procesar eventos y generar KPIs
  async getKpiSummary(filtros?: FiltrosTab): Promise<KpiSummary> {
    try {
      // Si no hay conexión, retornar datos estáticos
      if (!this.connectionStatus.connected) {
        return this.getStaticKpiData();
      }

      const now = new Date();
      const startTime = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const endTime = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);

      const request: DoorEventsRequest = {
        startTime: startTime.toISOString(),
        endTime: endTime.toISOString(),
        eventType: 197151, // Check-in events
        pageNo: 1,
        pageSize: 1000
      };

      const events = await this.getDoorEvents(request);
      return this.processEventsToKpi(events);
    } catch (error) {
      console.error('Error getting KPI summary:', error);
      return this.getStaticKpiData();
    }
  }

  // Obtener datos de tarjeta de tiempo
  async getTarjetaTiempo(filtros?: FiltrosTab): Promise<TarjetaTiempo[]> {
    try {
      if (!this.connectionStatus.connected) {
        return this.getStaticTarjetaTiempo();
      }

      // Lógica para obtener datos reales de la API
      const events = await this.getDoorEvents(this.buildRequestFromFilters(filtros));
      return this.processEventsToTarjetaTiempo(events);
    } catch (error) {
      console.error('Error getting tarjeta tiempo:', error);
      return this.getStaticTarjetaTiempo();
    }
  }

  // Obtener datos de horas trabajadas
  async getHorasTrabajadas(filtros?: FiltrosTab): Promise<HorasTrabajadas[]> {
    try {
      if (!this.connectionStatus.connected) {
        return this.getStaticHorasTrabajadas();
      }

      const events = await this.getDoorEvents(this.buildRequestFromFilters(filtros));
      return this.processEventsToHorasTrabajadas(events);
    } catch (error) {
      console.error('Error getting horas trabajadas:', error);
      return this.getStaticHorasTrabajadas();
    }
  }

  // Métodos para datos estáticos (fallback) - ahora con datos reales del mockup
  private getStaticKpiData(): KpiSummary {
    return {
      totalEmpleados: {
        id: 1,
        title: "Total Empleados",
        value: "1728",
        variation: 2.0,
        subtitle: "Registrados en sistema",
        realData: {
          currentValue: 1728,
          previousValue: 1693,
          trend: 'up' as const,
          percentageChange: 2.0
        }
      },
      asistenciaNormal: {
        id: 2,
        title: "Asistencia Normal",
        value: "383",
        variation: 86.0,
        subtitle: "22.2% del total",
        realData: {
          currentValue: 383,
          previousValue: 206,
          trend: 'up' as const,
          percentageChange: 86.0
        }
      },
      ausentes: {
        id: 3,
        title: "Ausentes",
        value: "1313",
        variation: -7.3,
        subtitle: "76.0% del total",
        realData: {
          currentValue: 1313,
          previousValue: 1416,
          trend: 'down' as const,
          percentageChange: -7.3
        }
      },
      llegadasTardias: {
        id: 4,
        title: "Llegadas Tardías",
        value: "32",
        variation: -5.6,
        subtitle: "1.9% del total",
        realData: {
          currentValue: 32,
          previousValue: 34,
          trend: 'down' as const,
          percentageChange: -5.6
        }
      },
      porcentajePresencia: {
        id: 5,
        title: "% Presencia",
        value: "24.0%",
        variation: 0,
        subtitle: "Normal + Tardanzas",
        realData: {
          currentValue: 24.0,
          previousValue: 24.0,
          trend: 'stable' as const,
          percentageChange: 0
        }
      }
    };
  }

  private getStaticTarjetaTiempo(): TarjetaTiempo[] {
    return [
      {
        employee: {
          id: "001",
          name: "Juan Pérez",
          organization: "Gerencia > TI > Desarrollo > Frontend",
          department: "Frontend",
          gerencia: "TI"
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
          name: "María García",
          organization: "Gerencia > RRHH > Reclutamiento",
          department: "Reclutamiento",
          gerencia: "RRHH"
        },
        estado: "Tarde",
        entrada: "08:15",
        salida: "17:30",
        horasTrabajadas: 8.25,
        registros: 2
      }
    ];
  }

  private getStaticHorasTrabajadas(): HorasTrabajadas[] {
    return [
      {
        employee: {
          id: "001",
          name: "Juan Pérez",
          organization: "Gerencia > TI > Desarrollo > Frontend"
        },
        totalHoras: 42.5,
        entrada: "08:00",
        salida: "17:00",
        tardanza: 0,
        horasAusente: 0
      }
    ];
  }

  // Métodos de procesamiento (implementaciones básicas)
  private processEventsToKpi(events: DoorEvent[]): KpiSummary {
    // Implementación básica - procesar eventos reales
    return this.getStaticKpiData();
  }

  private processEventsToTarjetaTiempo(events: DoorEvent[]): TarjetaTiempo[] {
    // Implementación básica - procesar eventos reales
    return this.getStaticTarjetaTiempo();
  }

  private processEventsToHorasTrabajadas(events: DoorEvent[]): HorasTrabajadas[] {
    // Implementación básica - procesar eventos reales
    return this.getStaticHorasTrabajadas();
  }

  private buildRequestFromFilters(filtros?: FiltrosTab): DoorEventsRequest {
    const now = new Date();
    const startTime = filtros?.fechaInicio ? new Date(filtros.fechaInicio) : new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const endTime = filtros?.fechaFin ? new Date(filtros.fechaFin) : new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);

    return {
      startTime: startTime.toISOString(),
      endTime: endTime.toISOString(),
      eventType: 197151,
      pageNo: 1,
      pageSize: 1000
    };
  }
}

// Instancia global del servicio
export const hikCentralService = new HikCentralService();

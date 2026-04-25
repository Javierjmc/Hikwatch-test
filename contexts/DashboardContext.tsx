"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { tarjetaTiempoData, getFilteredTarjetaTiempo } from '@/data/tarjetaTiempoData';
import { TarjetaTiempo } from '@/types/employee';

// Interface para datos jerárquicos
interface HierarchicalData {
  empresas: Array<{
    id: string;
    name: string;
    gerencias: Array<{
      id: string;
      name: string;
      departamentos: Array<{
        id: string;
        name: string;
      }>;
    }>;
  }>;
}

// Datos jerárquicos de ejemplo
const mockHierarchicalData: HierarchicalData = {
  empresas: [
    {
      id: 'tecnologia',
      name: 'Tecnología',
      gerencias: [
        {
          id: 'desarrollo',
          name: 'Desarrollo',
          departamentos: [
            { id: 'frontend', name: 'Desarrollo Frontend' },
            { id: 'backend', name: 'Desarrollo Backend' },
            { id: 'soporte', name: 'Soporte Técnico' }
          ]
        }
      ]
    },
    {
      id: 'rrhh',
      name: 'Recursos Humanos',
      gerencias: [
        {
          id: 'reclutamiento',
          name: 'Reclutamiento',
          departamentos: [
            { id: 'reclutamiento', name: 'Reclutamiento' },
            { id: 'capacitacion', name: 'Capacitación' },
            { id: 'administracion', name: 'Administración' }
          ]
        }
      ]
    },
    {
      id: 'operaciones',
      name: 'Operaciones',
      gerencias: [
        {
          id: 'logistica',
          name: 'Logística',
          departamentos: [
            { id: 'logistica', name: 'Logística' },
            { id: 'produccion', name: 'Producción' }
          ]
        }
      ]
    },
    {
      id: 'mantenimiento',
      name: 'Mantenimiento',
      gerencias: [
        {
          id: 'servicios',
          name: 'Servicios Generales',
          departamentos: [
            { id: 'servicios', name: 'Servicios Generales' },
            { id: 'preventivo', name: 'Mantenimiento Preventivo' }
          ]
        }
      ]
    },
    {
      id: 'logistica',
      name: 'Logística',
      gerencias: [
        {
          id: 'distribucion',
          name: 'Distribución',
          departamentos: [
            { id: 'distribucion', name: 'Distribución' },
            { id: 'transporte', name: 'Transporte' }
          ]
        }
      ]
    }
  ]
};

// Interface para estadísticas
interface Statistics {
  total: number;
  normal: number;
  ausente: number;
  tardanza: number;
  avgHoras: string;
  normalPercentage: string;
  ausentePercentage: string;
  tardanzaPercentage: string;
}

interface DashboardContextType {
  data: TarjetaTiempo[];
  filteredData: TarjetaTiempo[];
  hierarchicalData: HierarchicalData;
  statistics: Statistics;
  setFilteredData: (data: TarjetaTiempo[]) => void;
  refreshData: () => void;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export const DashboardProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [data, setData] = useState<TarjetaTiempo[]>(tarjetaTiempoData);
  const [filteredData, setFilteredData] = useState<TarjetaTiempo[]>(tarjetaTiempoData);

  const calculateStatistics = (data: TarjetaTiempo[]): Statistics => {
    const total = data.length;
    const normal = data.filter(item => item.estado === 'Normal').length;
    const ausente = data.filter(item => item.estado === 'Ausente').length;
    const tardanza = data.filter(item => item.estado === 'Tarde').length;
    const avgHoras = data.reduce((sum, item) => sum + item.horasTrabajadas, 0) / total || 0;

    return {
      total,
      normal,
      ausente,
      tardanza,
      avgHoras: avgHoras.toFixed(1),
      normalPercentage: ((normal / total) * 100).toFixed(1),
      ausentePercentage: ((ausente / total) * 100).toFixed(1),
      tardanzaPercentage: ((tardanza / total) * 100).toFixed(1)
    };
  };

  const statistics = calculateStatistics(filteredData);

  const refreshData = () => {
    setData(tarjetaTiempoData);
    setFilteredData(tarjetaTiempoData);
  };

  return (
    <DashboardContext.Provider
      value={{
        data,
        filteredData,
        hierarchicalData: mockHierarchicalData,
        statistics,
        setFilteredData,
        refreshData
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (context === undefined) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};

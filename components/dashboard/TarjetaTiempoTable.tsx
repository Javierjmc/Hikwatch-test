"use client";

import React, { useState, useMemo } from 'react';
import { TarjetaTiempo } from '@/types/employee';

type SortField = 'name' | 'id' | 'estado' | 'horasTrabajadas';
type SortDirection = 'asc' | 'desc';

interface TarjetaTiempoTableProps {
  data: TarjetaTiempo[];
  loading?: boolean;
  onRowClick?: (record: TarjetaTiempo) => void;
}

export const TarjetaTiempoTable: React.FC<TarjetaTiempoTableProps> = ({ 
  data, 
  loading = false,
  onRowClick
}) => {
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  // Función para ordenar datos
  const sortedData = useMemo(() => {
    const sorted = [...data].sort((a, b) => {
      let comparison = 0;

      switch (sortField) {
        case 'name':
          comparison = a.employee.name.localeCompare(b.employee.name);
          break;
        case 'id':
          comparison = a.employee.id.localeCompare(b.employee.id);
          break;
        case 'estado':
          comparison = a.estado.localeCompare(b.estado);
          break;
        case 'horasTrabajadas':
          comparison = a.horasTrabajadas - b.horasTrabajadas;
          break;
        default:
          comparison = 0;
      }

      return sortDirection === 'asc' ? comparison : -comparison;
    });

    return sorted;
  }, [data, sortField, sortDirection]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      // Cambiar dirección si es el mismo campo
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      // Nuevo campo, dirección ascendente
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <span className="text-gray-500">↕</span>;
    }
    return sortDirection === 'asc' ? <span className="text-blue-400">↑</span> : <span className="text-blue-400">↓</span>;
  };

  const getEstadoBadge = (estado: string) => {
    const estadoConfig = {
      'Normal': {
        bg: 'from-emerald-500/10 via-emerald-500/5 to-transparent',
        border: 'border-emerald-500/30',
        text: 'text-emerald-300',
        icon: '✓',
        iconBg: 'bg-emerald-400',
        glow: 'shadow-emerald-500/20'
      },
      'Tarde': {
        bg: 'from-amber-500/10 via-amber-500/5 to-transparent',
        border: 'border-amber-500/30',
        text: 'text-amber-300',
        icon: '⏱',
        iconBg: 'bg-amber-400',
        glow: 'shadow-amber-500/20'
      },
      'Ausente': {
        bg: 'from-red-500/10 via-red-500/5 to-transparent',
        border: 'border-red-500/30',
        text: 'text-red-300',
        icon: '✕',
        iconBg: 'bg-red-400',
        glow: 'shadow-red-500/20'
      }
    };
    
    const config = estadoConfig[estado as keyof typeof estadoConfig] || estadoConfig['Ausente'];
    
    return (
      <div className="group relative">
        {/* Efecto de glow */}
        <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${config.bg} opacity-0 group-hover:opacity-100 transition-all duration-500 blur-xl`}></div>
        
        {/* Badge principal */}
        <div className={`relative inline-flex items-center gap-3 px-4 py-2.5 bg-gradient-to-r ${config.bg} border ${config.border} rounded-2xl backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-lg ${config.glow} cursor-pointer`}>
          {/* Icono animado */}
          <div className={`relative w-6 h-6 ${config.iconBg} rounded-full flex items-center justify-center shadow-sm`}>
            <span className="text-white text-xs font-bold">{config.icon}</span>
            {/* Efecto de pulso */}
            <div className={`absolute inset-0 ${config.iconBg} rounded-full animate-ping opacity-20`}></div>
          </div>
          
          {/* Texto del estado */}
          <div className="flex flex-col">
            <span className={`text-sm font-bold ${config.text} leading-tight`}>
              {estado === 'Normal' ? 'A Tiempo' : estado === 'Tarde' ? 'Tardanza' : 'Ausente'}
            </span>
            <span className={`text-xs ${config.text} opacity-70 font-medium`}>
              {estado === 'Normal' ? 'Presente' : estado === 'Tarde' ? 'Retrasado' : 'Falta'}
            </span>
          </div>
          
          {/* Indicador de estado */}
          <div className="flex items-center gap-1">
            <div className={`w-1.5 h-1.5 ${config.iconBg} rounded-full animate-pulse`}></div>
            <div className={`w-1.5 h-1.5 ${config.iconBg} rounded-full animate-pulse delay-75`}></div>
            <div className={`w-1.5 h-1.5 ${config.iconBg} rounded-full animate-pulse delay-150`}></div>
          </div>
        </div>
      </div>
    );
  };

  const getOrgTag = (organization: string) => {
    const parts = organization.split('>').map(part => part.trim());
    const gerencia = parts[1] || '';
    const departamento = parts[2] || '';
    
    return (
      <div className="max-w-xs">
        <div className="inline-flex items-center gap-1 px-2 py-1 bg-slate-700/30 border border-slate-600/40 rounded-lg">
          <span className="text-xs text-slate-300 font-medium">{gerencia}</span>
          <span className="text-slate-500 text-xs">•</span>
          <span className="text-xs text-slate-400">{departamento}</span>
        </div>
      </div>
    );
  };

  const formatHoras = (horas: number) => {
    if (horas === 0) return '0:00';
    const horasEnteras = Math.floor(horas);
    const minutos = Math.round((horas - horasEnteras) * 60);
    return `${horasEnteras}:${minutos.toString().padStart(2, '0')}`;
  };

  const getRegistrosPill = (registros: number) => {
    if (registros === 0) {
      return <span className="text-gray-500 text-xs font-medium">Sin registros</span>;
    }
    return (
      <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-500/20 rounded-full">
        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse"></span>
        <span className="text-xs font-semibold text-blue-300">
          {registros} {registros === 1 ? 'marcada' : 'marcadas'}
        </span>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-slate-700/50 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-sm">
        <div className="p-6 border-b border-slate-700/50 bg-gradient-to-r from-slate-700/20 to-slate-800/20">
          <div className="animate-pulse">
            <div className="h-4 bg-gradient-to-r from-slate-600 to-slate-700 rounded-lg w-80"></div>
          </div>
        </div>
        <div className="p-8">
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="h-12 bg-gradient-to-r from-slate-700/30 to-slate-800/30 rounded-xl border border-slate-700/20"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-slate-700/50 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-sm">
        <div className="p-6 border-b border-slate-700/50 bg-gradient-to-r from-slate-700/20 to-slate-800/20">
          <h3 className="font-mono text-xs font-bold tracking-wider uppercase text-slate-400 flex items-center gap-2">
            <span className="text-lg">🃏</span>
            TARJETA DE REGISTRO DE TIEMPO
          </h3>
        </div>
        <div className="p-20 text-center">
          <div className="w-16 h-16 bg-slate-700/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-slate-500">📋</span>
          </div>
          <div className="text-slate-400 text-sm font-medium mb-2">No se encontraron registros</div>
          <div className="text-slate-500 text-xs">Intenta ajustar los filtros para ver resultados</div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-slate-700/50 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-sm">
      {/* Header */}
      <div className="p-6 border-b border-slate-700/50 bg-gradient-to-r from-slate-700/20 to-slate-800/20 flex justify-between items-center">
        <h3 className="font-mono text-xs font-bold tracking-wider uppercase text-slate-400 flex items-center gap-2">
          <span className="text-lg">🃏</span>
          TARJETA DE REGISTRO DE TIEMPO
        </h3>
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-slate-500">
            {data.length} {data.length === 1 ? 'registro' : 'registros'}
          </span>
          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-slate-700/40 to-slate-800/40 sticky top-0 z-10 border-b border-slate-600/50">
              <th 
                onClick={() => handleSort('name')}
                className="px-6 py-3 text-left font-mono text-xs font-bold tracking-wider uppercase text-slate-300 cursor-pointer hover:text-white transition-all duration-200 hover:bg-slate-700/30"
              >
                <div className="flex items-center gap-2">
                  EMPLEADO
                  <span className="text-slate-400">{getSortIcon('name')}</span>
                </div>
              </th>
              <th 
                onClick={() => handleSort('id')}
                className="px-6 py-3 text-left font-mono text-xs font-bold tracking-wider uppercase text-slate-300 cursor-pointer hover:text-white transition-all duration-200 hover:bg-slate-700/30"
              >
                <div className="flex items-center gap-2">
                  ID
                  <span className="text-slate-400">{getSortIcon('id')}</span>
                </div>
              </th>
              <th className="px-6 py-3 text-left font-mono text-xs font-bold tracking-wider uppercase text-slate-300">
                ORGANIZACIÓN
              </th>
              <th 
                onClick={() => handleSort('estado')}
                className="px-6 py-3 text-left font-mono text-xs font-bold tracking-wider uppercase text-slate-300 cursor-pointer hover:text-white transition-all duration-200 hover:bg-slate-700/30"
              >
                <div className="flex items-center gap-2">
                  ESTADO
                  <span className="text-slate-400">{getSortIcon('estado')}</span>
                </div>
              </th>
              <th className="px-6 py-3 text-left font-mono text-xs font-bold tracking-wider uppercase text-slate-300">
                ENTRADA
              </th>
              <th className="px-6 py-3 text-left font-mono text-xs font-bold tracking-wider uppercase text-slate-300">
                SALIDA
              </th>
              <th 
                onClick={() => handleSort('horasTrabajadas')}
                className="px-6 py-3 text-left font-mono text-xs font-bold tracking-wider uppercase text-slate-300 cursor-pointer hover:text-white transition-all duration-200 hover:bg-slate-700/30"
              >
                <div className="flex items-center gap-2">
                  HORAS
                  <span className="text-slate-400">{getSortIcon('horasTrabajadas')}</span>
                </div>
              </th>
              <th className="px-6 py-3 text-left font-mono text-xs font-bold tracking-wider uppercase text-slate-300">
                REGISTROS
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedData.map((empleado, index) => (
              <tr 
                key={empleado.employee.id} 
                className={`border-b border-slate-700/20 hover:bg-gradient-to-r hover:from-slate-700/10 hover:to-slate-800/10 transition-all duration-200 group ${
                  onRowClick ? 'cursor-pointer' : ''
                }`}
                onClick={() => onRowClick && onRowClick(empleado)}
              >
                <td className="px-6 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center text-xs font-bold text-slate-300 group-hover:from-blue-600 group-hover:to-blue-700 transition-all duration-200">
                      {empleado.employee.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="text-sm font-semibold text-slate-200">
                      {empleado.employee.name}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-3">
                  <div className="inline-flex items-center px-2 py-1 bg-slate-700/30 border border-slate-600/40 rounded-lg">
                    <span className="text-sm font-mono text-slate-300">
                      {empleado.employee.id}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-3">
                  {getOrgTag(empleado.employee.organization)}
                </td>
                <td className="px-6 py-3">
                  {getEstadoBadge(empleado.estado)}
                </td>
                <td className="px-6 py-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
                    <span className="text-sm font-mono text-emerald-300 font-medium">
                      {empleado.entrada}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-red-500/10 border border-red-500/20 rounded-lg">
                    <span className="w-1.5 h-1.5 bg-red-400 rounded-full"></span>
                    <span className="text-sm font-mono text-red-300 font-medium">
                      {empleado.salida}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                    <span className="text-sm font-mono text-blue-300 font-semibold">
                      {formatHoras(empleado.horasTrabajadas)}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-3">
                  {getRegistrosPill(empleado.registros)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

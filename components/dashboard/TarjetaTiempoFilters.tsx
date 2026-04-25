"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { FiltrosTab } from '@/types/employee';

interface TarjetaTiempoFiltersProps {
  filters: FiltrosTab;
  onFiltersChange: (filters: FiltrosTab) => void;
  gerencias: string[];
  departamentos: string[];
}

export const TarjetaTiempoFilters: React.FC<TarjetaTiempoFiltersProps> = ({
  filters,
  onFiltersChange,
  gerencias,
  departamentos
}) => {
  const [localFilters, setLocalFilters] = useState<FiltrosTab>(filters);
  const [searchDebounce, setSearchDebounce] = useState<string>('');

  // Gerencias y departamentos disponibles
  const gerenciasOptions = [
    { value: 'tecnologia', label: 'Tecnología' },
    { value: 'operaciones', label: 'Operaciones' },
    { value: 'rrhh', label: 'Recursos Humanos' },
    { value: 'mantenimiento', label: 'Mantenimiento' },
    { value: 'logistica', label: 'Logística' }
  ];

  const departamentosPorGerencia: Record<string, string[]> = {
    tecnologia: ['Desarrollo Frontend', 'Desarrollo Backend', 'Soporte Técnico', 'Infraestructura', 'QA'],
    operaciones: ['Logística', 'Producción', 'Control de Calidad', 'Almacén'],
    rrhh: ['Reclutamiento', 'Capacitación', 'Administración', 'Nóminas'],
    mantenimiento: ['Servicios Generales', 'Mantenimiento Preventivo', 'Mantenimiento Correctivo'],
    logistica: ['Distribución', 'Transporte', 'Almacén', 'Inventarios']
  };

  // Estados disponibles
  const estadosOptions = [
    { value: 'Normal', label: 'Normal' },
    { value: 'Tarde', label: 'Tardanza' },
    { value: 'Ausente', label: 'Ausente' }
  ];

  const [estadosSeleccionados, setEstadosSeleccionados] = useState<string[]>([]);

  // Sincronizar filtros locales con props
  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  // Debounce para búsqueda
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchDebounce !== localFilters.busqueda) {
        handleFiltersChange({ ...localFilters, busqueda: searchDebounce });
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchDebounce]);

  const handleFiltersChange = useCallback((newFilters: FiltrosTab) => {
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  }, [onFiltersChange]);

  const handleGerenciaChange = (gerencia: string) => {
    const newFilters = {
      ...localFilters,
      gerencia: gerencia || undefined,
      departamento: undefined // Reset departamento cuando cambia gerencia
    };
    handleFiltersChange(newFilters);
  };

  const handleDepartamentoChange = (departamento: string) => {
    handleFiltersChange({
      ...localFilters,
      departamento: departamento || undefined
    });
  };

  const handleEstadoToggle = (estado: string) => {
    const nuevosEstados = estadosSeleccionados.includes(estado)
      ? estadosSeleccionados.filter(e => e !== estado)
      : [...estadosSeleccionados, estado];
    
    setEstadosSeleccionados(nuevosEstados);
    
    // Convertir a string para el filtro (separado por comas)
    const estadosFilter = nuevosEstados.length > 0 ? nuevosEstados.join(',') : undefined;
    
    handleFiltersChange({
      ...localFilters,
      // Usar un campo personalizado para estados múltiples
      ...(estadosFilter && { estados: estadosFilter })
    });
  };

  const handleDateChange = (campo: 'fechaInicio' | 'fechaFin', valor: string) => {
    handleFiltersChange({
      ...localFilters,
      [campo]: valor || undefined
    });
  };

  const clearAllFilters = () => {
    setEstadosSeleccionados([]);
    setSearchDebounce('');
    handleFiltersChange({});
  };

  const departamentosDisponibles = localFilters.gerencia 
    ? departamentosPorGerencia[localFilters.gerencia] || []
    : [];

  const hasActiveFilters = localFilters.gerencia || 
    localFilters.departamento || 
    estadosSeleccionados.length > 0 || 
    searchDebounce;

  return (
    <div className="group relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-slate-700/50 rounded-2xl overflow-hidden shadow-xl backdrop-blur-sm transition-all duration-300 hover:shadow-2xl hover:border-slate-600/50">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      <div className="relative p-6 border-b border-slate-700/50 bg-gradient-to-r from-slate-700/20 to-slate-800/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-indigo-600/20 flex items-center justify-center border border-blue-500/30">
              <span className="text-lg">🔍</span>
            </div>
            <div>
              <div className="font-mono text-xs font-bold tracking-wider uppercase text-slate-400">
                Filtros de búsqueda
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                Filtra por empleado, gerencia o estado
              </div>
            </div>
          </div>
          <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
        </div>
      </div>

      <div className="relative p-6">
        {/* Línea principal de filtros */}
        <div className="flex items-center gap-4 flex-wrap">
          {/* Búsqueda */}
          <div className="flex-1 min-w-[250px] max-w-lg">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="w-4 h-4 text-slate-400 group-focus-within:text-blue-400 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-7 7-7 7 0 11 7 7 7-11-7-7z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Buscar empleado por nombre o ID..."
                value={searchDebounce}
                onChange={(e) => setSearchDebounce(e.target.value)}
                className="w-full bg-slate-700/50 border border-slate-600/50 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-200 placeholder-slate-400 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 hover:bg-slate-700/60 hover:border-slate-500/50"
              />
              {searchDebounce && (
                <button
                  onClick={() => setSearchDebounce('')}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  <svg className="w-4 h-4 text-slate-400 hover:text-slate-300 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {/* Gerencia */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <select
              value={localFilters.gerencia || ''}
              onChange={(e) => handleGerenciaChange(e.target.value)}
              className="bg-slate-700/50 border border-slate-600/50 rounded-xl pl-10 pr-8 py-3 text-sm text-slate-200 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 hover:bg-slate-700/60 hover:border-slate-500/50 appearance-none cursor-pointer min-w-[140px]"
            >
              <option value="">Todas las gerencias</option>
              {gerenciasOptions.map(gerencia => (
                <option key={gerencia.value} value={gerencia.value}>
                  {gerencia.label}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Departamento */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <select
              value={localFilters.departamento || ''}
              onChange={(e) => handleDepartamentoChange(e.target.value)}
              disabled={!localFilters.gerencia}
              className="bg-slate-700/50 border border-slate-600/50 rounded-xl pl-10 pr-8 py-3 text-sm text-slate-200 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 hover:bg-slate-700/60 hover:border-slate-500/50 appearance-none cursor-pointer min-w-[140px] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-slate-700/50"
            >
              <option value="">Todos los departamentos</option>
              {departamentosDisponibles.map(departamento => (
                <option key={departamento} value={departamento}>
                  {departamento}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Estados */}
          <div className="flex gap-3">
            {estadosOptions.map(estado => {
              const isSelected = estadosSeleccionados.includes(estado.value);
              const estadoConfig = {
                'Normal': { 
                  bg: 'from-emerald-500/10 via-emerald-500/5 to-transparent', 
                  border: 'border-emerald-500/30', 
                  text: 'text-emerald-300', 
                  icon: '✓',
                  iconBg: 'bg-emerald-400',
                  hover: 'hover:from-emerald-500/20 hover:via-emerald-500/10 hover:to-transparent'
                },
                'Tarde': { 
                  bg: 'from-amber-500/10 via-amber-500/5 to-transparent', 
                  border: 'border-amber-500/30', 
                  text: 'text-amber-300', 
                  icon: '⏱',
                  iconBg: 'bg-amber-400',
                  hover: 'hover:from-amber-500/20 hover:via-amber-500/10 hover:to-transparent'
                },
                'Ausente': { 
                  bg: 'from-red-500/10 via-red-500/5 to-transparent', 
                  border: 'border-red-500/30', 
                  text: 'text-red-300', 
                  icon: '✕',
                  iconBg: 'bg-red-400',
                  hover: 'hover:from-red-500/20 hover:via-red-500/10 hover:to-transparent'
                }
              };
              const config = estadoConfig[estado.value as keyof typeof estadoConfig];
              
              return (
                <label key={estado.value} className="flex items-center gap-2 cursor-pointer group">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => handleEstadoToggle(estado.value)}
                      className="sr-only"
                    />
                    <div className={`relative w-7 h-7 rounded-xl border-2 flex items-center justify-center transition-all duration-300 ${
                      isSelected 
                        ? `bg-gradient-to-br ${config.bg} ${config.border} border-current shadow-lg`
                        : 'bg-slate-700/50 border-slate-600/50 group-hover:border-slate-500/50'
                    }`}>
                      {isSelected && (
                        <>
                          <div className={`w-4 h-4 ${config.iconBg} rounded-lg flex items-center justify-center shadow-sm`}>
                            <span className="text-white text-xs font-bold">{config.icon}</span>
                          </div>
                          <div className={`absolute inset-0 ${config.iconBg} rounded-xl animate-ping opacity-20`}></div>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <span className={`text-xs font-bold transition-all duration-300 ${
                      isSelected 
                        ? config.text
                        : 'text-slate-400 group-hover:text-slate-300'
                    }`}>
                      {estado.value === 'Normal' ? 'A Tiempo' : estado.value === 'Tarde' ? 'Tardanza' : 'Ausente'}
                    </span>
                    <span className={`text-xs transition-all duration-300 ${
                      isSelected 
                        ? `${config.text} opacity-70`
                        : 'text-slate-500 group-hover:text-slate-400'
                    }`}>
                      {estado.value === 'Normal' ? 'Presente' : estado.value === 'Tarde' ? 'Retrasado' : 'Falta'}
                    </span>
                  </div>
                </label>
              );
            })}
          </div>

          {/* Limpiar - solo mostrar si hay filtros activos */}
          {hasActiveFilters && (
            <button
              onClick={clearAllFilters}
              className="bg-gradient-to-r from-slate-700/50 to-slate-800/50 border border-slate-600/50 rounded-xl px-4 py-3 text-xs text-slate-400 hover:border-blue-500/50 hover:text-blue-300 hover:from-blue-500/10 hover:to-indigo-500/10 transition-all duration-300 font-mono font-bold tracking-wider uppercase group animate-fade-in"
            >
              <div className="flex items-center gap-2">
                <svg className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span>Limpiar</span>
              </div>
            </button>
          )}
        </div>

        {/* Indicadores de filtros activos */}
        {hasActiveFilters && (
          <div className="mt-6 pt-6 border-t border-slate-700/50">
            <div className="flex flex-wrap gap-2">
              {localFilters.gerencia && (
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 border border-blue-500/30 rounded-full">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                  <span className="text-xs font-semibold text-blue-300">
                    Gerencia: {gerenciasOptions.find(g => g.value === localFilters.gerencia)?.label}
                  </span>
                </div>
              )}
              {localFilters.departamento && (
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 border border-blue-500/30 rounded-full">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                  <span className="text-xs font-semibold text-blue-300">
                    Departamento: {localFilters.departamento}
                  </span>
                </div>
              )}
              {estadosSeleccionados.length > 0 && (
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 border border-blue-500/30 rounded-full">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                  <span className="text-xs font-semibold text-blue-300">
                    Estados: {estadosSeleccionados.join(', ')}
                  </span>
                </div>
              )}
              {searchDebounce && (
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 border border-blue-500/30 rounded-full">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                  <span className="text-xs font-semibold text-blue-300">
                    Búsqueda: "{searchDebounce}"
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

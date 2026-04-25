'use client'

import React, { useState, useCallback } from 'react'

interface AusenciasFiltersProps {
  onFilterChange: (filters: any) => void
}

// Estructura jerárquica común para toda la aplicación
const estructuraOrganizacional = {
  gerencias: [
    { value: '', label: 'Todas' },
    { value: 'Gerencia', label: 'Gerencia' },
    { value: 'TI', label: 'Tecnología e Innovación' },
    { value: 'RRHH', label: 'Recursos Humanos' },
    { value: 'Operaciones', label: 'Operaciones' },
    { value: 'Mantenimiento', label: 'Mantenimiento' }
  ],
  departamentosPorGerencia: {
    'Gerencia': [
      { value: '', label: 'Todos' },
      { value: 'Dirección', label: 'Dirección' },
      { value: 'Planificación', label: 'Planificación' }
    ],
    'TI': [
      { value: '', label: 'Todos' },
      { value: 'Desarrollo', label: 'Desarrollo' },
      { value: 'Frontend', label: 'Desarrollo Frontend' },
      { value: 'Backend', label: 'Desarrollo Backend' },
      { value: 'Soporte Técnico', label: 'Soporte Técnico' },
      { value: 'Infraestructura', label: 'Infraestructura' }
    ],
    'RRHH': [
      { value: '', label: 'Todos' },
      { value: 'Reclutamiento', label: 'Reclutamiento' },
      { value: 'Capacitación', label: 'Capacitación' },
      { value: 'Administración', label: 'Administración' },
      { value: 'Nóminas', label: 'Nóminas' }
    ],
    'Operaciones': [
      { value: '', label: 'Todos' },
      { value: 'Logística', label: 'Logística' },
      { value: 'Producción', label: 'Producción' },
      { value: 'Control de Calidad', label: 'Control de Calidad' },
      { value: 'Almacén', label: 'Almacén' }
    ],
    'Mantenimiento': [
      { value: '', label: 'Todos' },
      { value: 'Servicios Generales', label: 'Servicios Generales' },
      { value: 'Mantenimiento Preventivo', label: 'Mantenimiento Preventivo' },
      { value: 'Mantenimiento Correctivo', label: 'Mantenimiento Correctivo' }
    ]
  }
};

// Estados específicos para ausencias
const estadosAusencias = [
  { value: '', label: 'Todos' },
  { value: 'justificada', label: 'Justificada' },
  { value: 'nojustificada', label: 'Sin Justificar' }
];

// Datos de ejemplo para selectores - estructura jerárquica
const mockGerencias = estructuraOrganizacional.gerencias;
const mockDepartamentos = [{ value: '', label: 'Todos' }]; // Se actualizará dinámicamente
const mockEstados = estadosAusencias;

export const AusenciasFilters: React.FC<AusenciasFiltersProps> = ({
  onFilterChange
}) => {
  const [filters, setFilters] = useState({
    gerencia: '',
    departamento: '',
    fecha: '',
    estado: '',
    busqueda: ''
  })

  const handleFilterChange = useCallback((key: string, value: string) => {
    // Si cambia la gerencia, limpiar el departamento
    if (key === 'gerencia') {
      const newFilters = { ...filters, [key]: value, departamento: '' }
      setFilters(newFilters)
      onFilterChange(newFilters)
    } else {
      const newFilters = { ...filters, [key]: value }
      setFilters(newFilters)
      onFilterChange(newFilters)
    }
  }, [filters, onFilterChange])

  const clearAllFilters = useCallback(() => {
    const clearedFilters = {
      gerencia: '',
      departamento: '',
      fecha: '',
      estado: '',
      busqueda: ''
    }
    setFilters(clearedFilters)
    onFilterChange(clearedFilters)
  }, [onFilterChange])

  const hasActiveFilters = filters.gerencia || filters.departamento || filters.fecha || filters.estado || filters.busqueda

  // Obtener departamentos según la gerencia seleccionada
  const getDepartamentosDisponibles = () => {
    if (!filters.gerencia || filters.gerencia === '') {
      return [{ value: '', label: 'Todos' }]
    }
    return estructuraOrganizacional.departamentosPorGerencia[filters.gerencia as keyof typeof estructuraOrganizacional.departamentosPorGerencia] || [{ value: '', label: 'Todos' }]
  }

  const departamentosDisponibles = getDepartamentosDisponibles()

  return (
    <div className="group relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-slate-700/50 rounded-2xl overflow-hidden shadow-xl backdrop-blur-sm transition-all duration-300 hover:shadow-2xl hover:border-slate-600/50">
      <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      <div className="relative p-6 border-b border-slate-700/50 bg-gradient-to-r from-slate-700/20 to-slate-800/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500/20 to-rose-600/20 flex items-center justify-center border border-red-500/30">
              <span className="text-lg">🔍</span>
            </div>
            <div>
              <div className="font-mono text-xs font-bold tracking-wider uppercase text-slate-400">
                Filtros de Ausencias
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                Filtra por empleado, motivo o estado
              </div>
            </div>
          </div>
          <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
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
                value={filters.busqueda}
                onChange={(e) => handleFilterChange('busqueda', e.target.value)}
                className="w-full bg-slate-700/50 border border-slate-600/50 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-200 placeholder-slate-400 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 hover:bg-slate-700/60 hover:border-slate-500/50"
              />
              {filters.busqueda && (
                <button
                  onClick={() => handleFilterChange('busqueda', '')}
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
              value={filters.gerencia || ''}
              onChange={(e) => handleFilterChange('gerencia', e.target.value)}
              className="bg-slate-700/50 border border-slate-600/50 rounded-xl pl-10 pr-8 py-3 text-sm text-slate-200 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 hover:bg-slate-700/60 hover:border-slate-500/50 appearance-none cursor-pointer min-w-[140px]"
            >
              {mockGerencias.map(gerencia => (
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
              value={filters.departamento || ''}
              onChange={(e) => handleFilterChange('departamento', e.target.value)}
              disabled={!filters.gerencia || filters.gerencia === ''}
              className="bg-slate-700/50 border border-slate-600/50 rounded-xl pl-10 pr-8 py-3 text-sm text-slate-200 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 hover:bg-slate-700/60 hover:border-slate-500/50 appearance-none cursor-pointer min-w-[140px] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {departamentosDisponibles.map(departamento => (
                <option key={departamento.value} value={departamento.value}>
                  {departamento.label}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Estado */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <select
              value={filters.estado || ''}
              onChange={(e) => handleFilterChange('estado', e.target.value)}
              className="bg-slate-700/50 border border-slate-600/50 rounded-xl pl-10 pr-8 py-3 text-sm text-slate-200 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 hover:bg-slate-700/60 hover:border-slate-500/50 appearance-none cursor-pointer min-w-[140px]"
            >
              {mockEstados.map(estado => (
                <option key={estado.value} value={estado.value}>
                  {estado.label}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Fecha */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <input
              type="date"
              value={filters.fecha}
              onChange={(e) => handleFilterChange('fecha', e.target.value)}
              className="bg-slate-700/50 border border-slate-600/50 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 hover:bg-slate-700/60 hover:border-slate-500/50 appearance-none cursor-pointer min-w-[140px]"
            />
          </div>

          {/* Limpiar */}
          {hasActiveFilters && (
            <button
              onClick={clearAllFilters}
              className="bg-gradient-to-r from-slate-700/50 to-slate-800/50 border border-slate-600/50 rounded-xl px-4 py-3 text-xs text-slate-400 hover:border-blue-500/50 hover:text-blue-300 hover:from-blue-500/10 hover:to-indigo-500/10 transition-all duration-300 font-mono font-bold tracking-wider uppercase group"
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
              {filters.gerencia && (
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 border border-blue-500/30 rounded-full">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                  <span className="text-xs font-semibold text-blue-300">
                    Gerencia: {mockGerencias.find(g => g.value === filters.gerencia)?.label}
                  </span>
                </div>
              )}
              {filters.departamento && (
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 border border-blue-500/30 rounded-full">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                  <span className="text-xs font-semibold text-blue-300">
                    Departamento: {departamentosDisponibles.find(d => d.value === filters.departamento)?.label}
                  </span>
                </div>
              )}
              {filters.estado && (
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 border border-blue-500/30 rounded-full">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                  <span className="text-xs font-semibold text-blue-300">
                    Estado: {mockEstados.find(e => e.value === filters.estado)?.label}
                  </span>
                </div>
              )}
              {filters.fecha && (
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 border border-blue-500/30 rounded-full">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                  <span className="text-xs font-semibold text-blue-300">
                    Fecha: {filters.fecha}
                  </span>
                </div>
              )}
              {filters.busqueda && (
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 border border-blue-500/30 rounded-full">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                  <span className="text-xs font-semibold text-blue-300">
                    Búsqueda: "{filters.busqueda}"
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AusenciasFilters

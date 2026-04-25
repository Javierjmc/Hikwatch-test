"use client";

import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { TarjetaTiempoFilters } from '../TarjetaTiempoFilters';
import { TarjetaTiempoCharts } from '../TarjetaTiempoCharts';
import { TarjetaTiempoTable } from '../TarjetaTiempoTable';
import { TarjetaTiempoPagination } from '../TarjetaTiempoPagination';
import { UniversalPagination } from '../UniversalPagination';
import { RecordDetailModal } from '../RecordDetailModal';
import { tarjetaTiempoData, getFilteredTarjetaTiempo } from '@/data/tarjetaTiempoData';
import { FiltrosTab, TarjetaTiempo } from '@/types/employee';
import { hikCentralService } from '@/services/hikcentral';

export const TarjetaTiempoTab: React.FC = () => {
  const [filters, setFilters] = useState<FiltrosTab>({});
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [useRealData, setUseRealData] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Obtener datos del servicio real o datos estáticos
  const fetchTarjetaTiempoData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      let data;
      if (useRealData) {
        // Intentar obtener datos reales del servicio
        data = await hikCentralService.getTarjetaTiempo(filters);
      } else {
        // Usar datos estáticos como fallback
        data = getFilteredTarjetaTiempo(filters);
      }
      
      return data;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al cargar datos';
      setError(errorMessage);
      console.error('Error fetching tarjeta tiempo:', err);
      // Fallback a datos estáticos
      return getFilteredTarjetaTiempo(filters);
    } finally {
      setLoading(false);
    }
  }, [filters, useRealData]);

  // Obtener datos filtrados
  const [filteredData, setFilteredData] = useState<TarjetaTiempo[]>([]);

  useEffect(() => {
    fetchTarjetaTiempoData().then(setFilteredData);
  }, [fetchTarjetaTiempoData]);

  const handleRowClick = (record: any) => {
    setSelectedRecord(record);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedRecord(null);
  };

  // Calcular paginación
  const totalPages = Math.ceil(filteredData.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedData = useMemo(() => {
    return filteredData.slice(startIndex, startIndex + pageSize);
  }, [filteredData, startIndex, pageSize]);

  // Resetear página cuando cambian los filtros o el tamaño de página
  const handleFiltersChange = useCallback((newFilters: FiltrosTab) => {
    setFilters(newFilters);
    setCurrentPage(1);
  }, []);

  const handlePageSizeChange = useCallback((newPageSize: number) => {
    setPageSize(newPageSize);
    setCurrentPage(1);
  }, []);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  // Obtener lista de gerencias y departamentos únicos
  const gerencias = useMemo(() => {
    const uniqueGerencias = new Set(
      tarjetaTiempoData.map(item => item.employee.gerencia).filter((g): g is string => Boolean(g))
    );
    return Array.from(uniqueGerencias);
  }, []);

  const departamentos = useMemo(() => {
    const uniqueDepartamentos = new Set(
      tarjetaTiempoData.map(item => item.employee.department).filter((d): d is string => Boolean(d))
    );
    return Array.from(uniqueDepartamentos);
  }, []);

  return (
    <div className="space-y-6">
      {/* Error handling */}
      {error && (
        <div className="group relative bg-gradient-to-br from-red-900/20 to-rose-900/20 border border-red-500/30 rounded-2xl overflow-hidden shadow-xl backdrop-blur-sm transition-all duration-300 hover:shadow-2xl hover:border-red-500/40">
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="relative p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500/20 to-rose-600/20 flex items-center justify-center border border-red-500/30">
                  <span className="text-lg">⚠️</span>
                </div>
                <div>
                  <h4 className="text-red-400 font-semibold text-sm">Error al cargar datos</h4>
                  <p className="text-red-300 text-xs mt-1 opacity-80">{error}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => fetchTarjetaTiempoData().then(setFilteredData)}
                  className="px-4 py-2 bg-gradient-to-r from-red-600 to-rose-600 text-white text-xs rounded-xl hover:from-red-700 hover:to-rose-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  <div className="flex items-center gap-2">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    <span>Reintentar</span>
                  </div>
                </button>
                <button
                  onClick={() => setUseRealData(!useRealData)}
                  className="px-4 py-2 bg-gradient-to-r from-slate-600 to-slate-700 text-white text-xs rounded-xl hover:from-slate-700 hover:to-slate-800 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
                    <span>{useRealData ? 'Usar datos demo' : 'Usar datos reales'}</span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filtros Reactivos */}
      <TarjetaTiempoFilters
        filters={filters}
        onFiltersChange={handleFiltersChange}
        gerencias={gerencias}
        departamentos={departamentos}
      />

      {/* Gráficos */}
      <TarjetaTiempoCharts data={filteredData} />

      {/* Tabla con Paginación */}
      <div className="bg-gray-800/60 border border-gray-700 rounded-xl overflow-hidden">
        <TarjetaTiempoTable data={paginatedData} loading={loading} onRowClick={handleRowClick} />
        <UniversalPagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={filteredData.length}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          onPageSizeChange={setPageSize}
          loading={loading}
          showPageSizeSelector={true}
        />
      </div>

      {/* Modal de detalles */}
      <RecordDetailModal
        isOpen={isModalOpen}
        onClose={closeModal}
        record={selectedRecord}
        recordType="tarjetaTiempo"
      />

      {/* Data source indicator */}
      <div className="flex justify-center">
        <div className="group relative inline-flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-slate-800/60 to-slate-900/60 border border-slate-700/50 rounded-full backdrop-blur-sm transition-all duration-300 hover:border-slate-600/50 hover:shadow-lg">
          <div className="w-2 h-2 rounded-full animate-pulse transition-colors duration-300 group-hover:scale-125">
            <span className={`inline-block w-full h-full rounded-full ${
              useRealData ? 'bg-red-400' : 'bg-yellow-400'
            }`}></span>
          </div>
          <span className="text-xs text-slate-500 font-mono font-medium transition-colors duration-300 group-hover:text-slate-400">
            {useRealData ? '🔴 Usando datos reales' : '🟡 Usando datos de demostración'}
          </span>
        </div>
      </div>
    </div>
  );
};

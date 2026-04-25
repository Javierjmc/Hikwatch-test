"use client";

import { useState } from 'react';
import { Calendar, Printer, FileText, FileSpreadsheet, Code, Download, Settings } from 'lucide-react';
import { ApiConfigModal } from './ApiConfigModal';
import { HikCentralConfig } from '../types/api';
import { exportToPDF, exportToExcel } from '../utils/exportUtils';
import { useDashboard } from '../contexts/DashboardContext';
import jsPDF from 'jspdf';

export const RightTopBar = () => {
  const [isApiModalOpen, setIsApiModalOpen] = useState(false);
  const [apiConfig, setApiConfig] = useState<HikCentralConfig | undefined>();
  const [isExporting, setIsExporting] = useState(false);
  const { filteredData, hierarchicalData, statistics } = useDashboard();

  const handlePrint = () => {
    window.print();
  };

  const handlePDF = async () => {
    const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
    const filename = `dashboard-hikwatch-${timestamp}.pdf`;
    
    try {
      setIsExporting(true);
      
      console.log('Iniciando exportación PDF...');
      
      // Intentar exportar el dashboard completo
      const dashboardElement = document.getElementById('dashboard-content');
      console.log('Elemento dashboard-content encontrado:', !!dashboardElement);
      
      if (dashboardElement) {
        await exportToPDF('dashboard-content', filename);
      } else {
        console.log('Intentando exportar con elemento body...');
        // Si no se encuentra el elemento principal, exportar el body
        await exportToPDF('root', filename);
      }
      
      console.log('Exportación PDF completada');
    } catch (error) {
      console.error('Error detallado al exportar PDF:', error);
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
      
      // Fallback: try a simpler approach
      try {
        console.log('Intentando método alternativo de PDF...');
        const pdf = new jsPDF();
        
        // Add title
        pdf.setFontSize(20);
        pdf.text('Dashboard Hikwatch - Reporte', 20, 20);
        
        // Add timestamp
        pdf.setFontSize(12);
        pdf.text(`Fecha: ${new Date().toLocaleString()}`, 20, 30);
        
        // Add statistics
        pdf.setFontSize(14);
        pdf.text('Estadísticas:', 20, 50);
        pdf.setFontSize(10);
        pdf.text(`Total Empleados: ${statistics.total}`, 20, 60);
        pdf.text(`Normales: ${statistics.normal} (${statistics.normalPercentage}%)`, 20, 70);
        pdf.text(`Ausentes: ${statistics.ausente} (${statistics.ausentePercentage}%)`, 20, 80);
        pdf.text(`Tardanza: ${statistics.tardanza} (${statistics.tardanzaPercentage}%)`, 20, 90);
        pdf.text(`Promedio Horas: ${statistics.avgHoras}h`, 20, 100);
        
        // Add employee data
        pdf.setFontSize(14);
        pdf.text('Datos de Empleados:', 20, 120);
        pdf.setFontSize(8);
        
        let yPosition = 130;
        filteredData.slice(0, 20).forEach((employee, index) => {
          if (yPosition > 270) {
            pdf.addPage();
            yPosition = 20;
          }
          pdf.text(`${index + 1}. ${employee.employee.name} - ${employee.estado} - ${employee.horasTrabajadas}h`, 20, yPosition);
          yPosition += 8;
        });
        
        pdf.save(filename);
        console.log('PDF alternativo generado exitosamente');
      } catch (fallbackError) {
        console.error('Error en método alternativo:', fallbackError);
        alert(`Error al exportar a PDF: ${errorMessage}. Por favor, revise la consola para más detalles.`);
      }
    } finally {
      setIsExporting(false);
    }
  };

  const handleExcel = async () => {
    try {
      setIsExporting(true);
      const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
      const filename = `dashboard-hikwatch-${timestamp}.xlsx`;
      
      // Convertir datos al formato esperado por la función de exportación
      const employeesForExport = filteredData.map(item => ({
        id: item.employee.id,
        name: item.employee.name,
        empresa: item.employee.gerencia || 'Desconocida',
        gerencia: item.employee.gerencia || 'Desconocida',
        departamento: item.employee.department || 'Desconocido',
        estado: (item.estado === 'Tarde' ? 'Tardanza' : item.estado) as 'Normal' | 'Ausente' | 'Tardanza',
        horasTrabajadas: item.horasTrabajadas,
        nivelTardanza: (item.estado === 'Tarde' ? 'Leve' : null) as 'Leve' | 'Moderado' | 'Severo' | 'Crítico' | null
      }));

      await exportToExcel(employeesForExport, hierarchicalData, statistics, filename);
    } catch (error) {
      console.error('Error exporting to Excel:', error);
      alert('Error al exportar a Excel. Por favor, intente nuevamente.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleAPI = () => {
    setIsApiModalOpen(true);
  };

  const handleSaveApiConfig = (config: HikCentralConfig) => {
    setApiConfig(config);
    console.log('API Configuration saved:', config);
    // TODO: Save to localStorage or state management
  };

  return (
    <>
      <nav className="flex items-center gap-2">         
          {/* Botones de acción con glassmorphism */}
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 px-3 py-2 glass rounded-lg hover:bg-white/10 transition-all duration-300 group"
            title="Imprimir dashboard"
          >
              <Printer className="w-4 h-4 text-gray-300 group-hover:text-white transition-colors" />
              <span className="text-xs text-gray-300 group-hover:text-white transition-colors font-medium">Imprimir</span>
          </button>        
          <button 
            onClick={handlePDF}
            disabled={isExporting}
            className="flex items-center gap-2 px-3 py-2 glass rounded-lg hover:bg-red-500/20 transition-all duration-300 group border border-red-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
            title="Exportar a PDF"
          >
              <FileText className={`w-4 h-4 text-red-400 group-hover:text-red-300 transition-colors ${isExporting ? 'animate-pulse' : ''}`} />
              <span className="text-xs text-red-400 group-hover:text-red-300 transition-colors font-medium">
                {isExporting ? 'Exportando...' : 'PDF'}
              </span>
          </button>        
          <button 
            onClick={handleExcel}
            disabled={isExporting}
            className="flex items-center gap-2 px-3 py-2 glass rounded-lg hover:bg-emerald-500/20 transition-all duration-300 group border border-emerald-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
            title="Exportar a Excel"
          >
              <FileSpreadsheet className={`w-4 h-4 text-emerald-400 group-hover:text-emerald-300 transition-colors ${isExporting ? 'animate-pulse' : ''}`} />
              <span className="text-xs text-emerald-400 group-hover:text-emerald-300 transition-colors font-medium">
                {isExporting ? 'Exportando...' : 'Excel'}
              </span>
          </button>        
          <button 
            onClick={handleAPI}
            className="flex items-center gap-2 px-3 py-2 glass rounded-lg hover:bg-blue-500/20 transition-all duration-300 group border border-blue-500/30"
            title="Configuración API"
          >
              <Code className="w-4 h-4 text-blue-400 group-hover:text-blue-300 transition-colors" />
              <span className="text-xs text-blue-400 group-hover:text-blue-300 transition-colors font-medium">API</span>
          </button>

          {/* Separador */}
          <div className="h-6 w-px bg-gray-600 mx-1"></div>

          {/* Botón de configuración */}
          <button className="flex items-center gap-2 px-3 py-2 glass rounded-lg hover:bg-purple-500/20 transition-all duration-300 group border border-purple-500/30">
              <Settings className="w-4 h-4 text-purple-400 group-hover:text-purple-300 transition-colors" />
              <span className="text-xs text-purple-400 group-hover:text-purple-300 transition-colors font-medium">Config</span>
          </button>
      </nav>
      
      {/* API Configuration Modal */}
      <ApiConfigModal
        isOpen={isApiModalOpen}
        onClose={() => setIsApiModalOpen(false)}
        onSave={handleSaveApiConfig}
        initialConfig={apiConfig}
      />
    </>
  );
}

import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import * as XLSX from 'xlsx';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

// Interface para los datos de empleados
interface Employee {
  id: string;
  name: string;
  empresa: string;
  gerencia: string;
  departamento: string;
  estado: 'Normal' | 'Ausente' | 'Tardanza';
  horasTrabajadas: number;
  nivelTardanza: 'Leve' | 'Moderado' | 'Severo' | 'Crítico' | null;
}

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

/**
 * Exportar contenido HTML a PDF con diseño profesional mejorado
 */
export const exportToPDF = async (
  elementId: string,
  filename: string = 'dashboard-export.pdf'
): Promise<void> => {
  try {
    console.log(`Buscando elemento con ID: ${elementId}`);
    const element = document.getElementById(elementId);
    if (!element) {
      throw new Error(`Element with id "${elementId}" not found`);
    }

    console.log('Elemento encontrado, iniciando exportación PDF profesional...');

    // Crear PDF con configuración profesional
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4',
      compress: true
    });

    // Configurar fuentes y colores
    pdf.setFont('helvetica');
    
    // Agregar marca de agua y branding
    try {
      const gState = new (pdf as any).GState({ opacity: 0.1 });
      pdf.setGState(gState);
      pdf.setFontSize(80);
      pdf.setTextColor(200, 200, 200);
      pdf.text('HIKWATCH', 105, 100, { align: 'center', angle: 45 });
      
      const normalGState = new (pdf as any).GState({ opacity: 1.0 });
      pdf.setGState(normalGState);
    } catch (error) {
      // Si falla el GState, continuamos sin marca de agua
      console.log('GState no disponible, continuando sin marca de agua');
    }
    
    pdf.setTextColor(0, 0, 0);
    
    // Página 1: Portada profesional
    pdf.addPage();
    
    // Encabezado con diseño profesional
    pdf.setFillColor(33, 150, 243);
    pdf.rect(0, 0, 297, 40, 'F');
    
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(24);
    pdf.text('HIKWATCH DASHBOARD', 148.5, 20, { align: 'center' });
    pdf.setFontSize(14);
    pdf.text('Sistema de Control y Monitoreo de Asistencia', 148.5, 30, { align: 'center' });
    
    // Información del reporte
    pdf.setTextColor(0, 0, 0);
    pdf.setFontSize(12);
    const fecha = new Date().toLocaleString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
    pdf.text(`Fecha de Generación: ${fecha}`, 20, 60);
    pdf.text('ID del Reporte: ' + generateReportId(), 20, 70);
    pdf.text('Período: Reporte Diario', 20, 80);
    
    // Resumen ejecutivo con diseño
    pdf.setFillColor(245, 245, 245);
    pdf.rect(15, 95, 267, 80, 'F');
    pdf.setDrawColor(200, 200, 200);
    pdf.rect(15, 95, 267, 80, 'S');
    
    pdf.setTextColor(33, 150, 243);
    pdf.setFontSize(16);
    pdf.text('RESUMEN EJECUTIVO', 20, 110);
    
    pdf.setTextColor(0, 0, 0);
    pdf.setFontSize(11);
    
    // Obtener estadísticas del dashboard (simuladas para el ejemplo)
    const stats = {
      total: 150,
      normal: 120,
      ausente: 20,
      tardanza: 10,
      avgHoras: 8.5
    };
    
    const normalPercentage = ((stats.normal / stats.total) * 100).toFixed(1);
    const ausentePercentage = ((stats.ausente / stats.total) * 100).toFixed(1);
    const tardanzaPercentage = ((stats.tardanza / stats.total) * 100).toFixed(1);
    
    // Tabla de resumen
    const summaryData = [
      ['Métrica', 'Valor', 'Porcentaje', 'Estado'],
      ['Total Empleados', stats.total.toString(), '100%', '👥'],
      ['Empleados Normales', stats.normal.toString(), `${normalPercentage}%`, '✅'],
      ['Empleados Ausentes', stats.ausente.toString(), `${ausentePercentage}%`, '❌'],
      ['Empleados con Tardanza', stats.tardanza.toString(), `${tardanzaPercentage}%`, '⏰'],
      ['Promedio Horas', `${stats.avgHoras}h`, '-', '⏱️']
    ];
    
    let yPosition = 125;
    summaryData.forEach((row, index) => {
      if (index === 0) {
        pdf.setFillColor(66, 66, 66);
        pdf.setTextColor(255, 255, 255);
        pdf.setFontSize(10);
      } else {
        pdf.setFillColor(255, 255, 255);
        pdf.setTextColor(0, 0, 0);
        pdf.setFontSize(9);
      }
      
      const xPositions = [20, 80, 120, 160];
      row.forEach((cell, cellIndex) => {
        pdf.text(cell, xPositions[cellIndex], yPosition);
      });
      yPosition += 10;
    });
    
    // KPIs con indicadores visuales
    pdf.setFillColor(245, 245, 245);
    pdf.rect(15, 185, 267, 60, 'F');
    pdf.setDrawColor(200, 200, 200);
    pdf.rect(15, 185, 267, 60, 'S');
    
    pdf.setTextColor(33, 150, 243);
    pdf.setFontSize(14);
    pdf.text('INDICADORES CLAVE DE RENDIMIENTO', 20, 200);
    
    pdf.setTextColor(0, 0, 0);
    pdf.setFontSize(10);
    
    const kpis = [
      { name: 'Tasa de Asistencia', value: `${normalPercentage}%`, target: '>90%', status: parseFloat(normalPercentage) >= 90 ? '✅' : '⚠️' },
      { name: 'Tasa de Ausentismo', value: `${ausentePercentage}%`, target: '<5%', status: parseFloat(ausentePercentage) <= 5 ? '✅' : '⚠️' },
      { name: 'Tasa de Tardanza', value: `${tardanzaPercentage}%`, target: '<10%', status: parseFloat(tardanzaPercentage) <= 10 ? '✅' : '⚠️' }
    ];
    
    yPosition = 215;
    kpis.forEach(kpi => {
      pdf.text(`${kpi.name}:`, 20, yPosition);
      pdf.text(kpi.value, 100, yPosition);
      pdf.text(`Meta: ${kpi.target}`, 130, yPosition);
      pdf.text(kpi.status, 180, yPosition);
      yPosition += 10;
    });
    
    // Página 2: Gráficos y análisis
    pdf.addPage();
    
    // Encabezado de página
    pdf.setFillColor(33, 150, 243);
    pdf.rect(0, 0, 297, 30, 'F');
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(18);
    pdf.text('ANÁLISIS DETALLADO', 148.5, 20, { align: 'center' });
    
    pdf.setTextColor(0, 0, 0);
    pdf.setFontSize(12);
    pdf.text('Gráficos de Distribución y Tendencias', 20, 50);
    
    // Simular gráficos con texto y rectángulos
    pdf.setFillColor(240, 240, 240);
    pdf.rect(20, 60, 100, 60, 'F');
    pdf.setDrawColor(200, 200, 200);
    pdf.rect(20, 60, 100, 60, 'S');
    
    pdf.setFontSize(10);
    pdf.text('Distribución por Estado', 25, 75);
    
    // Barras simples
    const barWidth = 25;
    const barHeight = 30;
    const barY = 85;
    
    // Barra Normal
    pdf.setFillColor(76, 175, 80);
    pdf.rect(25, barY, barWidth * (parseFloat(normalPercentage) / 100), barHeight, 'F');
    pdf.text(`Normal: ${normalPercentage}%`, 25, barY + 35);
    
    // Barra Ausente
    pdf.setFillColor(244, 67, 54);
    pdf.rect(25, barY + 40, barWidth * (parseFloat(ausentePercentage) / 100), 15, 'F');
    pdf.text(`Ausente: ${ausentePercentage}%`, 25, barY + 60);
    
    // Barra Tardanza
    pdf.setFillColor(255, 152, 0);
    pdf.rect(25, barY + 65, barWidth * (parseFloat(tardanzaPercentage) / 100), 10, 'F');
    pdf.text(`Tardanza: ${tardanzaPercentage}%`, 25, barY + 80);
    
    // Segundo gráfico
    pdf.setFillColor(240, 240, 240);
    pdf.rect(130, 60, 100, 60, 'F');
    pdf.setDrawColor(200, 200, 200);
    pdf.rect(130, 60, 100, 60, 'S');
    
    pdf.text('Tendencia Semanal', 135, 75);
    pdf.setFontSize(8);
    pdf.text('Lun: 85% | Mar: 88% | Mié: 92% | Jue: 90% | Vie: 87%', 135, 90);
    pdf.text('Promedio: 88.4%', 135, 100);
    
    // Tabla de análisis por departamento
    pdf.setFillColor(245, 245, 245);
    pdf.rect(20, 140, 257, 80, 'F');
    pdf.setDrawColor(200, 200, 200);
    pdf.rect(20, 140, 257, 80, 'S');
    
    pdf.setTextColor(33, 150, 243);
    pdf.setFontSize(12);
    pdf.text('ANÁLISIS POR DEPARTAMENTO', 25, 155);
    
    pdf.setTextColor(0, 0, 0);
    pdf.setFontSize(9);
    
    const deptData = [
      ['Departamento', 'Total', 'Asistencia', 'Rendimiento'],
      ['Ventas', '45', '91%', 'Excelente ✅'],
      ['Tecnología', '38', '88%', 'Bueno 🟢'],
      ['Recursos Humanos', '25', '94%', 'Excelente ✅'],
      ['Operaciones', '42', '85%', 'Regular 🟡']
    ];
    
    yPosition = 170;
    deptData.forEach((row, index) => {
      if (index === 0) {
        pdf.setFillColor(66, 66, 66);
        pdf.setTextColor(255, 255, 255);
      } else {
        pdf.setFillColor(255, 255, 255);
        pdf.setTextColor(0, 0, 0);
      }
      
      const xPositions = [25, 80, 120, 160];
      row.forEach((cell, cellIndex) => {
        pdf.text(cell, xPositions[cellIndex], yPosition);
      });
      yPosition += 10;
    });
    
    // Página 3: Recomendaciones y conclusiones
    pdf.addPage();
    
    // Encabezado
    pdf.setFillColor(33, 150, 243);
    pdf.rect(0, 0, 297, 30, 'F');
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(18);
    pdf.text('RECOMENDACIONES Y ACCIONES', 148.5, 20, { align: 'center' });
    
    pdf.setTextColor(0, 0, 0);
    pdf.setFontSize(12);
    pdf.text('Análisis y Sugerencias Estratégicas', 20, 50);
    
    // Sección de recomendaciones
    pdf.setFillColor(245, 245, 245);
    pdf.rect(20, 60, 257, 100, 'F');
    pdf.setDrawColor(200, 200, 200);
    pdf.rect(20, 60, 257, 100, 'S');
    
    pdf.setTextColor(33, 150, 243);
    pdf.setFontSize(14);
    pdf.text('RECOMENDACIONES ESTRATÉGICAS', 25, 75);
    
    pdf.setTextColor(0, 0, 0);
    pdf.setFontSize(10);
    
    const recommendations = generatePDFRecommendations(parseFloat(normalPercentage), parseFloat(ausentePercentage), parseFloat(tardanzaPercentage), parseFloat(stats.avgHoras.toString()));
    
    yPosition = 90;
    recommendations.forEach((rec: string) => {
      if (rec.startsWith('✅') || rec.startsWith('⚠️') || rec.startsWith('❌') || rec.startsWith('📊')) {
        pdf.text(rec, 25, yPosition);
        yPosition += 12;
      } else {
        pdf.text(`   ${rec}`, 25, yPosition);
        yPosition += 8;
      }
    });
    
    // Pie de página
    pdf.setFillColor(33, 150, 243);
    pdf.rect(0, 190, 297, 20, 'F');
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(8);
    pdf.text('© 2024 Hikwatch - Sistema de Control de Asistencia', 148.5, 202, { align: 'center' });
    pdf.text('Reporte Generado Automáticamente | Confidencial', 148.5, 195, { align: 'center' });
    
    console.log('PDF profesional generado exitosamente');
    pdf.save(filename);
  } catch (error) {
    console.error('Error exporting to PDF:', error);
    throw error;
  }
};

/**
 * Exportar datos de empleados a Excel con diseño mejorado
 */
export const exportToExcel = (
  employees: Employee[],
  hierarchicalData: HierarchicalData,
  statistics: Statistics,
  filename: string = 'dashboard-export.xlsx'
): void => {
  try {
    // Crear workbook
    const wb = XLSX.utils.book_new();

    // Hoja 1: Portada y Resumen Ejecutivo
    const coverData = [
      ['HIKWATCH DASHBOARD'],
      ['REPORTE DE ASISTENCIA Y CONTROL HORARIO'],
      [],
      [`Fecha de Generación: ${format(new Date(), 'dd \de MMMM \de yyyy HH:mm', { locale: es })}`],
      [],
      ['RESUMEN EJECUTIVO'],
      [],
      ['Métrica', 'Valor', 'Porcentaje', 'Indicador'],
      ['Total Empleados', statistics.total.toString(), '100%', '👥'],
      ['Empleados Normales', statistics.normal.toString(), `${statistics.normalPercentage}%`, '✅'],
      ['Empleados Ausentes', statistics.ausente.toString(), `${statistics.ausentePercentage}%`, '❌'],
      ['Empleados con Tardanza', statistics.tardanza.toString(), `${statistics.tardanzaPercentage}%`, '⏰'],
      ['Promedio Horas Trabajadas', `${statistics.avgHoras}h`, '-', '⏱️'],
      [],
      ['KPIs CLAVE'],
      [],
      ['Tasa de Asistencia', `${statistics.normalPercentage}%`, 'Meta: >90%', parseFloat(statistics.normalPercentage) >= 90 ? '✅' : '⚠️'],
      ['Tasa de Ausentismo', `${statistics.ausentePercentage}%`, 'Meta: <5%', parseFloat(statistics.ausentePercentage) <= 5 ? '✅' : '⚠️'],
      ['Tasa de Tardanza', `${statistics.tardanzaPercentage}%`, 'Meta: <10%', parseFloat(statistics.tardanzaPercentage) <= 10 ? '✅' : '⚠️']
    ];
    
    const wsCover = XLSX.utils.aoa_to_sheet(coverData);
    
    // Aplicar estilos a la portada
    const wsCoverRange = XLSX.utils.decode_range(wsCover['!ref'] || 'A1:D1');
    for (let row = 0; row <= wsCoverRange.e.r; row++) {
      for (let col = 0; col <= wsCoverRange.e.c; col++) {
        const cellAddress = XLSX.utils.encode_cell({ r: row, c: col });
        const cell = wsCover[cellAddress];
        if (!cell) continue;
        
        // Títulos principales
        if (row === 0) {
          cell.s = {
            font: { sz: 24, bold: true, color: { rgb: 'FFFFFF' } },
            fill: { fgColor: { rgb: '2E7D32' } },
            alignment: { horizontal: 'center', vertical: 'center' }
          };
        } else if (row === 1) {
          cell.s = {
            font: { sz: 16, bold: true, color: { rgb: 'FFFFFF' } },
            fill: { fgColor: { rgb: '388E3C' } },
            alignment: { horizontal: 'center', vertical: 'center' }
          };
        } else if (row === 5 || row === 14) {
          // Secciones
          cell.s = {
            font: { sz: 14, bold: true, color: { rgb: 'FFFFFF' } },
            fill: { fgColor: { rgb: '1976D2' } },
            alignment: { horizontal: 'center', vertical: 'center' }
          };
        } else if (row === 7) {
          // Encabezados de tabla
          cell.s = {
            font: { sz: 12, bold: true, color: { rgb: 'FFFFFF' } },
            fill: { fgColor: { rgb: '424242' } },
            alignment: { horizontal: 'center', vertical: 'center' }
          };
        } else if (row >= 8 && row <= 12) {
          // Datos de estadísticas
          cell.s = {
            font: { sz: 11 },
            fill: { fgColor: { rgb: 'F5F5F5' } },
            alignment: { horizontal: 'left', vertical: 'center' },
            border: {
              top: { style: 'thin', color: { rgb: 'E0E0E0' } },
              bottom: { style: 'thin', color: { rgb: 'E0E0E0' } },
              left: { style: 'thin', color: { rgb: 'E0E0E0' } },
              right: { style: 'thin', color: { rgb: 'E0E0E0' } }
            }
          };
        } else if (row >= 16 && row <= 18) {
          // KPIs
          const isGood = cell.v && cell.v.includes('✅');
          cell.s = {
            font: { sz: 11, bold: true },
            fill: { fgColor: { rgb: isGood ? 'E8F5E9' : 'FFF3E0' } },
            alignment: { horizontal: 'left', vertical: 'center' },
            border: {
              top: { style: 'thin', color: { rgb: 'E0E0E0' } },
              bottom: { style: 'thin', color: { rgb: 'E0E0E0' } },
              left: { style: 'thin', color: { rgb: 'E0E0E0' } },
              right: { style: 'thin', color: { rgb: 'E0E0E0' } }
            }
          };
        }
      }
    }
    
    // Ajustar anchos de columna
    wsCover['!cols'] = [
      { wch: 25 }, { wch: 15 }, { wch: 12 }, { wch: 8 }
    ];
    
    XLSX.utils.book_append_sheet(wb, wsCover, 'Portada');

    // Hoja 2: Detalle de Empleados con formato mejorado
    const employeeData = [
      ['DETALLE DE EMPLEADOS'],
      [],
      ['ID', 'Nombre Completo', 'Empresa', 'Gerencia', 'Departamento', 'Estado', 'Horas Trabajadas', 'Nivel Tardanza', 'Indicador', 'Fecha Registro']
    ];

    employees.forEach((employee, index) => {
      const empresa = hierarchicalData.empresas.find(emp => emp.id === employee.empresa);
      const gerencia = empresa?.gerencias.find(g => g.id === employee.gerencia);
      const departamento = gerencia?.departamentos.find(d => d.id === employee.departamento);
      
      let indicador = '✅';
      if (employee.estado === 'Ausente') indicador = '❌';
      else if (employee.estado === 'Tardanza') {
        if (employee.nivelTardanza === 'Crítico') indicador = '🔴';
        else if (employee.nivelTardanza === 'Severo') indicador = '🟠';
        else if (employee.nivelTardanza === 'Moderado') indicador = '🟡';
        else indicador = '🟢';
      }

      employeeData.push([
        employee.id,
        employee.name,
        empresa?.name || 'Desconocida',
        gerencia?.name || 'Desconocida',
        departamento?.name || 'Desconocido',
        employee.estado,
        `${employee.horasTrabajadas}h`,
        employee.nivelTardanza || '-',
        indicador,
        format(new Date(), 'dd/MM/yyyy HH:mm')
      ]);
    });

    const wsEmployees = XLSX.utils.aoa_to_sheet(employeeData);
    
    // Aplicar estilos a la hoja de empleados
    const wsEmpRange = XLSX.utils.decode_range(wsEmployees['!ref'] || 'A1:J1');
    for (let row = 0; row <= wsEmpRange.e.r; row++) {
      for (let col = 0; col <= wsEmpRange.e.c; col++) {
        const cellAddress = XLSX.utils.encode_cell({ r: row, c: col });
        const cell = wsEmployees[cellAddress];
        if (!cell) continue;
        
        if (row === 0) {
          // Título principal
          cell.s = {
            font: { sz: 18, bold: true, color: { rgb: 'FFFFFF' } },
            fill: { fgColor: { rgb: '1565C0' } },
            alignment: { horizontal: 'center', vertical: 'center' }
          };
        } else if (row === 2) {
          // Encabezados
          cell.s = {
            font: { sz: 12, bold: true, color: { rgb: 'FFFFFF' } },
            fill: { fgColor: { rgb: '424242' } },
            alignment: { horizontal: 'center', vertical: 'center' },
            border: {
              top: { style: 'thin', color: { rgb: 'E0E0E0' } },
              bottom: { style: 'thin', color: { rgb: 'E0E0E0' } },
              left: { style: 'thin', color: { rgb: 'E0E0E0' } },
              right: { style: 'thin', color: { rgb: 'E0E0E0' } }
            }
          };
        } else if (row >= 3) {
          // Datos de empleados
          const estado = wsEmployees[XLSX.utils.encode_cell({ r: row, c: 5 })]?.v;
          let bgColor = 'FFFFFF';
          let fontColor = '000000';
          
          if (estado === 'Normal') {
            bgColor = 'E8F5E9';
            fontColor = '2E7D32';
          } else if (estado === 'Ausente') {
            bgColor = 'FFEBEE';
            fontColor = 'C62828';
          } else if (estado === 'Tardanza') {
            bgColor = 'FFF3E0';
            fontColor = 'F57C00';
          }
          
          cell.s = {
            font: { sz: 10, color: { rgb: fontColor } },
            fill: { fgColor: { rgb: bgColor } },
            alignment: { horizontal: 'left', vertical: 'center' },
            border: {
              top: { style: 'thin', color: { rgb: 'E0E0E0' } },
              bottom: { style: 'thin', color: { rgb: 'E0E0E0' } },
              left: { style: 'thin', color: { rgb: 'E0E0E0' } },
              right: { style: 'thin', color: { rgb: 'E0E0E0' } }
            }
          };
        }
      }
    }
    
    // Ajustar anchos de columna
    wsEmployees['!cols'] = [
      { wch: 8 }, { wch: 30 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, 
      { wch: 12 }, { wch: 15 }, { wch: 15 }, { wch: 10 }, { wch: 18 }
    ];
    
    XLSX.utils.book_append_sheet(wb, wsEmployees, 'Empleados');

    // Hoja 3: Análisis por Departamento con gráficos
    const deptoStats: { [key: string]: { count: number; totalHours: number; normal: number; ausente: number; tardanza: number; avgHours: number } } = {};
    
    employees.forEach(employee => {
      const empresa = hierarchicalData.empresas.find(emp => emp.id === employee.empresa);
      const gerencia = empresa?.gerencias.find(g => g.id === employee.gerencia);
      const deptoName = gerencia?.departamentos.find(d => d.id === employee.departamento)?.name || 'Desconocido';
      
      if (!deptoStats[deptoName]) {
        deptoStats[deptoName] = { count: 0, totalHours: 0, normal: 0, ausente: 0, tardanza: 0, avgHours: 0 };
      }
      
      deptoStats[deptoName].count++;
      deptoStats[deptoName].totalHours += employee.horasTrabajadas;
      deptoStats[deptoName].avgHours = deptoStats[deptoName].totalHours / deptoStats[deptoName].count;
      
      if (employee.estado === 'Normal') deptoStats[deptoName].normal++;
      else if (employee.estado === 'Ausente') deptoStats[deptoName].ausente++;
      else if (employee.estado === 'Tardanza') deptoStats[deptoName].tardanza++;
    });

    const deptoData = [
      ['ANÁLISIS POR DEPARTAMENTO'],
      [],
      ['Departamento', 'Total Empleados', 'Horas Totales', 'Promedio Horas', 'Normales', 'Ausentes', 'Tardanza', '% Asistencia', 'Rendimiento', 'Estado']
    ];

    Object.entries(deptoStats).forEach(([depto, stats]) => {
      const asistenciaPercentage = ((stats.normal / stats.count) * 100).toFixed(1);
      let rendimiento = 'Excelente';
      let estado = '✅';
      let estadoColor = '4CAF50';
      
      if (parseFloat(asistenciaPercentage) < 70) {
        rendimiento = 'Crítico';
        estado = '🔴';
        estadoColor = 'F44336';
      } else if (parseFloat(asistenciaPercentage) < 85) {
        rendimiento = 'Regular';
        estado = '🟡';
        estadoColor = 'FF9800';
      } else if (parseFloat(asistenciaPercentage) < 95) {
        rendimiento = 'Bueno';
        estado = '🟢';
        estadoColor = '8BC34A';
      }

      deptoData.push([
        depto,
        stats.count.toString(),
        `${stats.totalHours}h`,
        `${stats.avgHours.toFixed(1)}h`,
        stats.normal.toString(),
        stats.ausente.toString(),
        stats.tardanza.toString(),
        `${asistenciaPercentage}%`,
        rendimiento,
        estado
      ]);
    });

    const wsDepto = XLSX.utils.aoa_to_sheet(deptoData);
    
    // Aplicar estilos a la hoja de departamentos
    const wsDeptoRange = XLSX.utils.decode_range(wsDepto['!ref'] || 'A1:J1');
    for (let row = 0; row <= wsDeptoRange.e.r; row++) {
      for (let col = 0; col <= wsDeptoRange.e.c; col++) {
        const cellAddress = XLSX.utils.encode_cell({ r: row, c: col });
        const cell = wsDepto[cellAddress];
        if (!cell) continue;
        
        if (row === 0) {
          // Título principal
          cell.s = {
            font: { sz: 18, bold: true, color: { rgb: 'FFFFFF' } },
            fill: { fgColor: { rgb: '7B1FA2' } },
            alignment: { horizontal: 'center', vertical: 'center' }
          };
        } else if (row === 2) {
          // Encabezados
          cell.s = {
            font: { sz: 11, bold: true, color: { rgb: 'FFFFFF' } },
            fill: { fgColor: { rgb: '424242' } },
            alignment: { horizontal: 'center', vertical: 'center' },
            border: {
              top: { style: 'thin', color: { rgb: 'E0E0E0' } },
              bottom: { style: 'thin', color: { rgb: 'E0E0E0' } },
              left: { style: 'thin', color: { rgb: 'E0E0E0' } },
              right: { style: 'thin', color: { rgb: 'E0E0E0' } }
            }
          };
        } else if (row >= 3) {
          // Datos de departamentos
          const rendimiento = wsDepto[XLSX.utils.encode_cell({ r: row, c: 8 })]?.v;
          let bgColor = 'FFFFFF';
          let fontColor = '000000';
          
          if (rendimiento === 'Excelente') {
            bgColor = 'E8F5E9';
            fontColor = '2E7D32';
          } else if (rendimiento === 'Bueno') {
            bgColor = 'F1F8E9';
            fontColor = '558B2F';
          } else if (rendimiento === 'Regular') {
            bgColor = 'FFF8E1';
            fontColor = 'F57F17';
          } else if (rendimiento === 'Crítico') {
            bgColor = 'FFEBEE';
            fontColor = 'C62828';
          }
          
          cell.s = {
            font: { sz: 10, color: { rgb: fontColor } },
            fill: { fgColor: { rgb: bgColor } },
            alignment: { horizontal: 'left', vertical: 'center' },
            border: {
              top: { style: 'thin', color: { rgb: 'E0E0E0' } },
              bottom: { style: 'thin', color: { rgb: 'E0E0E0' } },
              left: { style: 'thin', color: { rgb: 'E0E0E0' } },
              right: { style: 'thin', color: { rgb: 'E0E0E0' } }
            }
          };
        }
      }
    }
    
    // Ajustar anchos de columna
    wsDepto['!cols'] = [
      { wch: 25 }, { wch: 15 }, { wch: 12 }, { wch: 15 }, { wch: 10 }, 
      { wch: 10 }, { wch: 10 }, { wch: 12 }, { wch: 12 }, { wch: 8 }
    ];
    
    XLSX.utils.book_append_sheet(wb, wsDepto, 'Análisis Departamento');
    
    // Hoja 4: Gráficos y Métricas Avanzadas
    const chartsData = [
      ['MÉTRICAS AVANZADAS Y GRÁFICOS'],
      [],
      ['DISTRIBUCIÓN POR ESTADO'],
      [],
      ['Estado', 'Cantidad', 'Porcentaje', 'Visualización'],
      ['Normal', statistics.normal.toString(), `${statistics.normalPercentage}%`, generateBarChart(statistics.normalPercentage, '4CAF50')],
      ['Ausente', statistics.ausente.toString(), `${statistics.ausentePercentage}%`, generateBarChart(statistics.ausentePercentage, 'F44336')],
      ['Tardanza', statistics.tardanza.toString(), `${statistics.tardanzaPercentage}%`, generateBarChart(statistics.tardanzaPercentage, 'FF9800')],
      [],
      ['INDICADORES DE RENDIMIENTO'],
      [],
      ['Métrica', 'Valor Actual', 'Meta', 'Estado', 'Tendencia'],
      ['Asistencia', `${statistics.normalPercentage}%`, '>90%', parseFloat(statistics.normalPercentage) >= 90 ? '✅' : '⚠️', '📈'],
      ['Productividad Horaria', `${statistics.avgHoras}h`, '>7.5h', parseFloat(statistics.avgHoras) >= 7.5 ? '✅' : '⚠️', '📊'],
      ['Control Ausentismo', `${statistics.ausentePercentage}%`, '<5%', parseFloat(statistics.ausentePercentage) <= 5 ? '✅' : '⚠️', '📉'],
      [],
      ['RECOMENDACIONES'],
      [],
      generateRecommendations(statistics)
    ];
    
    const wsCharts = XLSX.utils.aoa_to_sheet(chartsData);
    
    // Aplicar estilos a la hoja de gráficos
    const wsChartsRange = XLSX.utils.decode_range(wsCharts['!ref'] || 'A1:E1');
    for (let row = 0; row <= wsChartsRange.e.r; row++) {
      for (let col = 0; col <= wsChartsRange.e.c; col++) {
        const cellAddress = XLSX.utils.encode_cell({ r: row, c: col });
        const cell = wsCharts[cellAddress];
        if (!cell) continue;
        
        if (row === 0) {
          cell.s = {
            font: { sz: 20, bold: true, color: { rgb: 'FFFFFF' } },
            fill: { fgColor: { rgb: 'FF6F00' } },
            alignment: { horizontal: 'center', vertical: 'center' }
          };
        } else if (row === 2 || row === 10 || row === 17) {
          cell.s = {
            font: { sz: 14, bold: true, color: { rgb: 'FFFFFF' } },
            fill: { fgColor: { rgb: '455A64' } },
            alignment: { horizontal: 'center', vertical: 'center' }
          };
        } else if (row === 4 || row === 12) {
          cell.s = {
            font: { sz: 11, bold: true, color: { rgb: 'FFFFFF' } },
            fill: { fgColor: { rgb: '607D8B' } },
            alignment: { horizontal: 'center', vertical: 'center' }
          };
        }
      }
    }
    
    wsCharts['!cols'] = [
      { wch: 20 }, { wch: 12 }, { wch: 12 }, { wch: 30 }, { wch: 10 }
    ];
    
    XLSX.utils.book_append_sheet(wb, wsCharts, 'Métricas Avanzadas');

    // Guardar archivo Excel
    XLSX.writeFile(wb, filename);
  } catch (error) {
    console.error('Error exporting to Excel:', error);
    throw error;
  }
};

// Funciones auxiliares para el PDF mejorado
const generateReportId = (): string => {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8);
  return `RPT-${timestamp}-${random}`.toUpperCase();
};

const generatePDFRecommendations = (normalPercentage: number, ausentePercentage: number, tardanzaPercentage: number, avgHours: number): string[] => {
  const recommendations: string[] = [];
  
  if (normalPercentage < 90) {
    recommendations.push('⚠️ TASA DE ASISTENCIA POR DEBAJO DEL ÓPTIMO');
    recommendations.push('   - Implementar programas de incentivos por asistencia');
    recommendations.push('   - Revisar políticas de flexibilidad laboral');
    recommendations.push('   - Realizar encuestas de satisfacción');
  } else {
    recommendations.push('✅ TASA DE ASISTENCIA DENTRO DE RANGOS ÓPTIMOS');
    recommendations.push('   - Mantener políticas actuales');
  }
  
  if (ausentePercentage > 5) {
    recommendations.push('❌ AUSENTISMO ELEVADO DETECTADO');
    recommendations.push('   - Investigar causas raíz del ausentismo');
    recommendations.push('   - Implementar programa de bienestar');
    recommendations.push('   - Establecer seguimiento médico proactivo');
  }
  
  if (tardanzaPercentage > 10) {
    recommendations.push('⏰ TARDANZA REQUIERE ATENCIÓN INMEDIATA');
    recommendations.push('   - Optimizar horarios de entrada');
    recommendations.push('   - Revisar rutas de transporte');
    recommendations.push('   - Establecer políticas claras y consistentes');
  }
  
  if (avgHours < 7.5) {
    recommendations.push('📊 PRODUCTIVIDAD HORARIA POR DEBAJO DE META');
    recommendations.push('   - Identificar tareas no productivas');
    recommendations.push('   - Optimizar procesos de trabajo');
    recommendations.push('   - Implementar herramientas de automatización');
  }
  
  if (recommendations.length === 0) {
    recommendations.push('✅ TODOS LOS INDICADORES DENTRO DE RANGOS ÓPTIMOS');
    recommendations.push('   - Continuar monitoreando tendencias');
    recommendations.push('   - Mantener políticas actuales');
    recommendations.push('   - Preparar planes de mejora continua');
  }
  
  recommendations.push('');
  recommendations.push('PRÓXIMOS PASOS RECOMENDADOS:');
  recommendations.push('   - Reunión de seguimiento en 15 días');
  recommendations.push('   - Implementar dashboard en tiempo real');
  recommendations.push('   - Establecer metas trimestrales');
  
  return recommendations;
};

// Funciones auxiliares para el Excel mejorado
const generateBarChart = (percentage: string, color: string): string => {
  const value = parseFloat(percentage);
  const bars = Math.round(value / 10);
  const emptyBars = 10 - bars;
  return '█'.repeat(bars) + '░'.repeat(emptyBars);
};

const generateRecommendations = (statistics: Statistics): string[] => {
  const recommendations = [];
  
  if (parseFloat(statistics.normalPercentage) < 90) {
    recommendations.push('⚠️ La tasa de asistencia está por debajo del 90%');
    recommendations.push('   - Implementar programas de incentivos');
    recommendations.push('   - Revisar políticas de flexibilidad laboral');
  }
  
  if (parseFloat(statistics.ausentePercentage) > 5) {
    recommendations.push('❌ El ausentismo es elevado (>5%)');
    recommendations.push('   - Investigar causas de ausentismo');
    recommendations.push('   - Implementar seguimiento médico');
  }
  
  if (parseFloat(statistics.tardanzaPercentage) > 10) {
    recommendations.push('⏰ La tardanza requiere atención (>10%)');
    recommendations.push('   - Revisar horarios y rutas');
    recommendations.push('   - Establecer políticas claras');
  }
  
  if (parseFloat(statistics.avgHoras) < 7.5) {
    recommendations.push('📊 Productividad horaria baja (<7.5h)');
    recommendations.push('   - Optimizar procesos de trabajo');
    recommendations.push('   - Eliminar tareas no productivas');
  }
  
  if (recommendations.length === 0) {
    recommendations.push('✅ Todos los indicadores están dentro de los rangos óptimos');
    recommendations.push('   - Mantener las políticas actuales');
    recommendations.push('   - Continuar monitoreando tendencias');
  }
  
  return recommendations;
};

/**
 * Exportar gráficos a PDF (función alternativa)
 */
export const exportChartsToPDF = async (
  chartIds: string[],
  filename: string = 'charts-export.pdf'
): Promise<void> => {
  try {
    const pdf = new jsPDF('landscape', 'mm', 'a4');
    
    for (let i = 0; i < chartIds.length; i++) {
      const chartElement = document.getElementById(chartIds[i]);
      if (!chartElement) continue;

      const canvas = await html2canvas(chartElement, {
        scale: 2,
        backgroundColor: '#ffffff'
      });

      const imgData = canvas.toDataURL('image/png');
      const imgWidth = 280;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      if (i > 0) pdf.addPage();
      pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
    }

    pdf.save(filename);
  } catch (error) {
    console.error('Error exporting charts to PDF:', error);
    throw error;
  }
};

"use client";

import React, { useState } from 'react';
import { LlegadasTardiasFilters } from './LlegadasTardiasFilters';
import { LlegadasTardiasCharts } from './LlegadasTardiasCharts';
import { LlegadasTardiasTable } from '../LlegadasTardiasTable';
import { UniversalPagination } from '../UniversalPagination';
import { RecordDetailModal } from '../RecordDetailModal';

interface FiltersType {
  gerencia?: string;
  departamento?: string;
  fecha?: string;
  busqueda?: string;
}

export const LlegadasTardiasTab: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<FiltersType>({});
  const pageSize = 25;
  const [selectedRecord, setSelectedRecord] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleFilterChange = (newFilters: any) => {
    setFilters(newFilters);
  };

  const handleRowClick = (record: any) => {
    setSelectedRecord(record);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedRecord(null);
  };

  // Datos estáticos de ejemplo extendidos
  const datosTardias = [
    {
      id: "002",
      nombre: "María García",
      organizacion: "Gerencia > RRHH > Reclutamiento",
      turno: "Administrativo",
      entradaReal: "08:15",
      salidaReal: "17:30",
      horaNormal: "08:00",
      tardanza: "00:15"
    },
    {
      id: "005",
      nombre: "Luis Sánchez",
      organizacion: "Gerencia > Operaciones > Mantenimiento",
      turno: "Matutino",
      entradaReal: "08:20",
      salidaReal: "17:20",
      horaNormal: "08:00",
      tardanza: "00:20"
    },
    {
      id: "008",
      nombre: "Patricia Díaz",
      organizacion: "Gerencia > TI > Soporte Técnico",
      turno: "Administrativo",
      entradaReal: "08:45",
      salidaReal: "17:45",
      horaNormal: "08:00",
      tardanza: "00:45"
    },
    {
      id: "012",
      nombre: "Roberto Morales",
      organizacion: "Gerencia > Operaciones > Logística",
      turno: "Matutino",
      entradaReal: "08:10",
      salidaReal: "17:10",
      horaNormal: "08:00",
      tardanza: "00:10"
    },
    {
      id: "013",
      nombre: "Andrés Gómez",
      organizacion: "Gerencia > TI > Desarrollo > Backend",
      turno: "Administrativo",
      entradaReal: "08:30",
      salidaReal: "17:30",
      horaNormal: "08:00",
      tardanza: "00:30"
    },
    {
      id: "016",
      nombre: "Mónica Silva",
      organizacion: "Gerencia > Operaciones > Logística",
      turno: "Matutino",
      entradaReal: "08:55",
      salidaReal: "17:55",
      horaNormal: "08:00",
      tardanza: "00:55"
    },
    {
      id: "019",
      nombre: "Fernando Castro",
      organizacion: "Gerencia > Mantenimiento > Servicios Generales",
      turno: "Matutino",
      entradaReal: "09:15",
      salidaReal: "18:15",
      horaNormal: "08:00",
      tardanza: "01:15"
    },

    // Extensión de datos - 43+ registros adicionales
    {
      id: "020",
      nombre: "Javier Morales",
      organizacion: "Gerencia > Tecnología > Desarrollo > Frontend",
      turno: "Administrativo",
      entradaReal: "08:35",
      salidaReal: "17:35",
      horaNormal: "08:00",
      tardanza: "00:35"
    },
    {
      id: "021",
      nombre: "Isabel Torres",
      organizacion: "Gerencia > RRHH > Administración",
      turno: "Administrativo",
      entradaReal: "09:05",
      salidaReal: "18:05",
      horaNormal: "08:00",
      tardanza: "01:05"
    },
    {
      id: "022",
      nombre: "Ricardo Méndez",
      organizacion: "Gerencia > Operaciones > Producción",
      turno: "Matutino",
      entradaReal: "08:12",
      salidaReal: "17:12",
      horaNormal: "08:00",
      tardanza: "00:12"
    },
    {
      id: "023",
      nombre: "Cecilia Vargas",
      organizacion: "Gerencia > Logística > Transporte",
      turno: "Matutino",
      entradaReal: "10:30",
      salidaReal: "19:30",
      horaNormal: "08:00",
      tardanza: "02:30"
    },
    {
      id: "024",
      nombre: "Alberto Jiménez",
      organizacion: "Gerencia > Tecnología > Soporte Técnico",
      turno: "Administrativo",
      entradaReal: "08:28",
      salidaReal: "17:28",
      horaNormal: "08:00",
      tardanza: "00:28"
    },
    {
      id: "025",
      nombre: "Laura Castillo",
      organizacion: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      turno: "Matutino",
      entradaReal: "09:45",
      salidaReal: "18:45",
      horaNormal: "08:00",
      tardanza: "01:45"
    },
    {
      id: "026",
      nombre: "Fernando Ortiz",
      organizacion: "Gerencia > Logística > Distribución",
      turno: "Matutino",
      entradaReal: "08:08",
      salidaReal: "17:08",
      horaNormal: "08:00",
      tardanza: "00:08"
    },
    {
      id: "027",
      nombre: "Patricia Aguilar",
      organizacion: "Gerencia > RRHH > Capacitación",
      turno: "Administrativo",
      entradaReal: "08:42",
      salidaReal: "17:42",
      horaNormal: "08:00",
      tardanza: "00:42"
    },
    {
      id: "028",
      nombre: "Luis Fernando",
      organizacion: "Gerencia > Operaciones > Logística",
      turno: "Matutino",
      entradaReal: "11:20",
      salidaReal: "20:20",
      horaNormal: "08:00",
      tardanza: "03:20"
    },
    {
      id: "029",
      nombre: "Mónica Delgado",
      organizacion: "Gerencia > Tecnología > Desarrollo > Backend",
      turno: "Administrativo",
      entradaReal: "08:18",
      salidaReal: "17:18",
      horaNormal: "08:00",
      tardanza: "00:18"
    },
    {
      id: "030",
      nombre: "Gabriel Rojas",
      organizacion: "Gerencia > Mantenimiento > Servicios Generales",
      turno: "Matutino",
      entradaReal: "09:30",
      salidaReal: "18:30",
      horaNormal: "08:00",
      tardanza: "01:30"
    },
    {
      id: "031",
      nombre: "Diana Mendoza",
      organizacion: "Gerencia > RRHH > Reclutamiento",
      turno: "Administrativo",
      entradaReal: "08:25",
      salidaReal: "17:25",
      horaNormal: "08:00",
      tardanza: "00:25"
    },
    {
      id: "032",
      nombre: "Hugo Paredes",
      organizacion: "Gerencia > Logística > Transporte",
      turno: "Matutino",
      entradaReal: "08:33",
      salidaReal: "17:33",
      horaNormal: "08:00",
      tardanza: "00:33"
    },
    {
      id: "033",
      nombre: "Elena Salazar",
      organizacion: "Gerencia > Tecnología > Desarrollo > Frontend",
      turno: "Administrativo",
      entradaReal: "09:10",
      salidaReal: "18:10",
      horaNormal: "08:00",
      tardanza: "01:10"
    },
    {
      id: "034",
      nombre: "José Luis Ríos",
      organizacion: "Gerencia > Operaciones > Producción",
      turno: "Matutino",
      entradaReal: "08:07",
      salidaReal: "17:07",
      horaNormal: "08:00",
      tardanza: "00:07"
    },
    {
      id: "035",
      nombre: "María Fernanda",
      organizacion: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      turno: "Matutino",
      entradaReal: "10:15",
      salidaReal: "19:15",
      horaNormal: "08:00",
      tardanza: "02:15"
    },
    {
      id: "036",
      nombre: "Carlos Enrique",
      organizacion: "Gerencia > Tecnología > Soporte Técnico",
      turno: "Administrativo",
      entradaReal: "08:22",
      salidaReal: "17:22",
      horaNormal: "08:00",
      tardanza: "00:22"
    },
    {
      id: "037",
      nombre: "Ana Sofía",
      organizacion: "Gerencia > Logística > Distribución",
      turno: "Matutino",
      entradaReal: "08:16",
      salidaReal: "17:16",
      horaNormal: "08:00",
      tardanza: "00:16"
    },
    {
      id: "038",
      nombre: "Roberto Carlos",
      organizacion: "Gerencia > RRHH > Administración",
      turno: "Administrativo",
      entradaReal: "09:25",
      salidaReal: "18:25",
      horaNormal: "08:00",
      tardanza: "01:25"
    },
    {
      id: "039",
      nombre: "Patricia Elena",
      organizacion: "Gerencia > Operaciones > Logística",
      turno: "Matutino",
      entradaReal: "08:40",
      salidaReal: "17:40",
      horaNormal: "08:00",
      tardanza: "00:40"
    },
    {
      id: "040",
      nombre: "Miguel Ángel",
      organizacion: "Gerencia > Tecnología > Desarrollo > Backend",
      turno: "Administrativo",
      entradaReal: "08:13",
      salidaReal: "17:13",
      horaNormal: "08:00",
      tardanza: "00:13"
    },
    {
      id: "041",
      nombre: "Sofía Isabel",
      organizacion: "Gerencia > Mantenimiento > Servicios Generales",
      turno: "Matutino",
      entradaReal: "09:50",
      salidaReal: "18:50",
      horaNormal: "08:00",
      tardanza: "01:50"
    },
    {
      id: "042",
      nombre: "Luis Alberto",
      organizacion: "Gerencia > RRHH > Capacitación",
      turno: "Administrativo",
      entradaReal: "08:31",
      salidaReal: "17:31",
      horaNormal: "08:00",
      tardanza: "00:31"
    },
    {
      id: "043",
      nombre: "Cecilia María",
      organizacion: "Gerencia > Logística > Transporte",
      turno: "Matutino",
      entradaReal: "08:27",
      salidaReal: "17:27",
      horaNormal: "08:00",
      tardanza: "00:27"
    },
    {
      id: "044",
      nombre: "Fernando José",
      organizacion: "Gerencia > Operaciones > Producción",
      turno: "Matutino",
      entradaReal: "08:09",
      salidaReal: "17:09",
      horaNormal: "08:00",
      tardanza: "00:09"
    },
    {
      id: "045",
      nombre: "Gabriel Antonio",
      organizacion: "Gerencia > Tecnología > Desarrollo > Frontend",
      turno: "Administrativo",
      entradaReal: "09:18",
      salidaReal: "18:18",
      horaNormal: "08:00",
      tardanza: "01:18"
    },
    {
      id: "046",
      nombre: "Diana Patricia",
      organizacion: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      turno: "Matutino",
      entradaReal: "10:45",
      salidaReal: "19:45",
      horaNormal: "08:00",
      tardanza: "02:45"
    },
    {
      id: "047",
      nombre: "Hugo Rafael",
      organizacion: "Gerencia > RRHH > Reclutamiento",
      turno: "Administrativo",
      entradaReal: "08:36",
      salidaReal: "17:36",
      horaNormal: "08:00",
      tardanza: "00:36"
    },
    {
      id: "048",
      nombre: "Elena Carmen",
      organizacion: "Gerencia > Tecnología > Soporte Técnico",
      turno: "Administrativo",
      entradaReal: "08:24",
      salidaReal: "17:24",
      horaNormal: "08:00",
      tardanza: "00:24"
    },
    {
      id: "049",
      nombre: "José Luis",
      organizacion: "Gerencia > Logística > Distribución",
      turno: "Matutino",
      entradaReal: "08:19",
      salidaReal: "17:19",
      horaNormal: "08:00",
      tardanza: "00:19"
    },
    {
      id: "050",
      nombre: "María Isabel",
      organizacion: "Gerencia > Operaciones > Logística",
      turno: "Matutino",
      entradaReal: "09:35",
      salidaReal: "18:35",
      horaNormal: "08:00",
      tardanza: "01:35"
    },
    {
      id: "051",
      nombre: "Carlos Andrés",
      organizacion: "Gerencia > Mantenimiento > Servicios Generales",
      turno: "Matutino",
      entradaReal: "08:44",
      salidaReal: "17:44",
      horaNormal: "08:00",
      tardanza: "00:44"
    },
    {
      id: "052",
      nombre: "Ana Cecilia",
      organizacion: "Gerencia > RRHH > Administración",
      turno: "Administrativo",
      entradaReal: "09:02",
      salidaReal: "18:02",
      horaNormal: "08:00",
      tardanza: "01:02"
    },
    {
      id: "053",
      nombre: "Roberto Miguel",
      organizacion: "Gerencia > Tecnología > Desarrollo > Backend",
      turno: "Administrativo",
      entradaReal: "08:17",
      salidaReal: "17:17",
      horaNormal: "08:00",
      tardanza: "00:17"
    },
    {
      id: "054",
      nombre: "Patricia Sofía",
      organizacion: "Gerencia > Operaciones > Producción",
      turno: "Matutino",
      entradaReal: "08:11",
      salidaReal: "17:11",
      horaNormal: "08:00",
      tardanza: "00:11"
    },
    {
      id: "055",
      nombre: "Miguel Gabriel",
      organizacion: "Gerencia > Logística > Transporte",
      turno: "Matutino",
      entradaReal: "09:40",
      salidaReal: "18:40",
      horaNormal: "08:00",
      tardanza: "01:40"
    },
    {
      id: "056",
      nombre: "Sofía Elena",
      organizacion: "Gerencia > RRHH > Capacitación",
      turno: "Administrativo",
      entradaReal: "08:38",
      salidaReal: "17:38",
      horaNormal: "08:00",
      tardanza: "00:38"
    },
    {
      id: "057",
      nombre: "Luis Fernando",
      organizacion: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      turno: "Matutino",
      entradaReal: "10:20",
      salidaReal: "19:20",
      horaNormal: "08:00",
      tardanza: "02:20"
    },
    {
      id: "058",
      nombre: "Cecilia María",
      organizacion: "Gerencia > Tecnología > Desarrollo > Frontend",
      turno: "Administrativo",
      entradaReal: "08:29",
      salidaReal: "17:29",
      horaNormal: "08:00",
      tardanza: "00:29"
    },
    {
      id: "059",
      nombre: "Fernando José",
      organizacion: "Gerencia > RRHH > Reclutamiento",
      turno: "Administrativo",
      entradaReal: "09:12",
      salidaReal: "18:12",
      horaNormal: "08:00",
      tardanza: "01:12"
    },
    {
      id: "060",
      nombre: "Gabriel Luis",
      organizacion: "Gerencia > Operaciones > Logística",
      turno: "Matutino",
      entradaReal: "08:21",
      salidaReal: "17:21",
      horaNormal: "08:00",
      tardanza: "00:21"
    },
    {
      id: "061",
      nombre: "Diana Carmen",
      organizacion: "Gerencia > Tecnología > Soporte Técnico",
      turno: "Administrativo",
      entradaReal: "08:34",
      salidaReal: "17:34",
      horaNormal: "08:00",
      tardanza: "00:34"
    },
    {
      id: "062",
      nombre: "Hugo Roberto",
      organizacion: "Gerencia > Logística > Distribución",
      turno: "Matutino",
      entradaReal: "08:26",
      salidaReal: "17:26",
      horaNormal: "08:00",
      tardanza: "00:26"
    },
    {
      id: "063",
      nombre: "Elena Patricia",
      organizacion: "Gerencia > Mantenimiento > Servicios Generales",
      turno: "Matutino",
      entradaReal: "09:28",
      salidaReal: "18:28",
      horaNormal: "08:00",
      tardanza: "01:28"
    },
    {
      id: "064",
      nombre: "José Miguel",
      organizacion: "Gerencia > Operaciones > Producción",
      turno: "Matutino",
      entradaReal: "08:14",
      salidaReal: "17:14",
      horaNormal: "08:00",
      tardanza: "00:14"
    },
    {
      id: "065",
      nombre: "María José",
      organizacion: "Gerencia > RRHH > Administración",
      turno: "Administrativo",
      entradaReal: "09:08",
      salidaReal: "18:08",
      horaNormal: "08:00",
      tardanza: "01:08"
    },
    {
      id: "066",
      nombre: "Carlos Gabriel",
      organizacion: "Gerencia > Tecnología > Desarrollo > Backend",
      turno: "Administrativo",
      entradaReal: "08:32",
      salidaReal: "17:32",
      horaNormal: "08:00",
      tardanza: "00:32"
    },
    {
      id: "067",
      nombre: "Ana Luisa",
      organizacion: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      turno: "Matutino",
      entradaReal: "10:35",
      salidaReal: "19:35",
      horaNormal: "08:00",
      tardanza: "02:35"
    },
    {
      id: "068",
      nombre: "Roberto Andrés",
      organizacion: "Gerencia > Logística > Transporte",
      turno: "Matutino",
      entradaReal: "08:37",
      salidaReal: "17:37",
      horaNormal: "08:00",
      tardanza: "00:37"
    },
    {
      id: "069",
      nombre: "Patricia Isabel",
      organizacion: "Gerencia > RRHH > Capacitación",
      turno: "Administrativo",
      entradaReal: "08:41",
      salidaReal: "17:41",
      horaNormal: "08:00",
      tardanza: "00:41"
    },
    {
      id: "070",
      nombre: "Miguel Fernando",
      organizacion: "Gerencia > Operaciones > Logística",
      turno: "Matutino",
      entradaReal: "08:23",
      salidaReal: "17:23",
      horaNormal: "08:00",
      tardanza: "00:23"
    }
  ];

  // Lógica de filtrado
  const datosFiltrados = datosTardias.filter(empleado => {
    // Filtro por búsqueda
    if (filters.busqueda) {
      const busquedaLower = filters.busqueda.toLowerCase();
      if (!empleado.nombre.toLowerCase().includes(busquedaLower) && 
          !empleado.id.toLowerCase().includes(busquedaLower)) {
        return false;
      }
    }
    
    // Filtro por gerencia/departamento
    if (filters.gerencia) {
      if (!empleado.organizacion.toLowerCase().includes(filters.gerencia.toLowerCase())) {
        return false;
      }
    }
    
    if (filters.departamento) {
      if (!empleado.organizacion.toLowerCase().includes(filters.departamento.toLowerCase())) {
        return false;
      }
    }
    
    // Filtro por fecha
    if (filters.fecha) {
      // Como los datos de ejemplo no tienen fecha, este filtro no afecta
      // En implementación real se filtraría por fecha del registro
    }
    
    return true;
  });

  const totalPages = Math.ceil(datosFiltrados.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedData = datosFiltrados.slice(startIndex, startIndex + pageSize);

  return (
    <div className="space-y-6">
      {/* Filtros */}
      <LlegadasTardiasFilters onFilterChange={handleFilterChange} />

      {/* Gráficas */}
      <LlegadasTardiasCharts datos={datosFiltrados} />

      {/* Tabla de Llegadas Tardías */}
      <div className="bg-gray-800/60 border border-gray-700 rounded-xl overflow-hidden">
        <LlegadasTardiasTable data={paginatedData} loading={false} onRowClick={handleRowClick} />
        <UniversalPagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={datosFiltrados.length}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          loading={false}
          showPageSizeSelector={false}
        />
      </div>

      {/* Modal de detalles */}
      <RecordDetailModal
        isOpen={isModalOpen}
        onClose={closeModal}
        record={selectedRecord}
        recordType="llegadasTardias"
      />
    </div>
  );
};

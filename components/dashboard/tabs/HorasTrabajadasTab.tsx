"use client";

import React, { useState } from 'react';
import { HorasTrabajadasFilters } from './HorasTrabajadasFilters';
import { HorasTrabajadasCharts } from './HorasTrabajadasCharts';
import { HorasTrabajadasTable } from '../HorasTrabajadasTable';
import { UniversalPagination } from '../UniversalPagination';
import { RecordDetailModal } from '../RecordDetailModal';

interface FiltersType {
  gerencia?: string;
  departamento?: string;
  fecha?: string;
  busqueda?: string;
}

export const HorasTrabajadasTab: React.FC = () => {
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
  const datosHoras = [
    {
      id: "001",
      nombre: "Juan Pérez",
      organizacion: "Gerencia > TI > Desarrollo > Frontend",
      total: "42:30",
      entrada: "08:00",
      salida: "17:00",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "002",
      nombre: "María García", 
      organizacion: "Gerencia > RRHH > Reclutamiento",
      total: "41:15",
      entrada: "08:15",
      salida: "17:30",
      tardanza: "1:15",
      horasAusente: "0:00"
    },
    {
      id: "003",
      nombre: "Carlos Rodríguez",
      organizacion: "Gerencia > Operaciones > Logística",
      total: "35:00",
      entrada: "08:00",
      salida: "17:00",
      tardanza: "0:00",
      horasAusente: "7:30"
    },
    {
      id: "004",
      nombre: "Ana Martínez",
      organizacion: "Gerencia > TI > Desarrollo > Backend",
      total: "40:00",
      entrada: "07:45",
      salida: "16:45",
      tardanza: "0:00",
      horasAusente: "2:30"
    },
    {
      id: "005",
      nombre: "Luis Sánchez",
      organizacion: "Gerencia > Operaciones > Mantenimiento",
      total: "38:20",
      entrada: "08:20",
      salida: "17:20",
      tardanza: "1:40",
      horasAusente: "1:40"
    },
    {
      id: "006",
      nombre: "Patricia Díaz",
      organizacion: "Gerencia > TI > Soporte Técnico",
      total: "44:00",
      entrada: "07:50",
      salida: "16:50",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "007",
      nombre: "Roberto Morales",
      organizacion: "Gerencia > Operaciones > Logística",
      total: "43:45",
      entrada: "08:00",
      salida: "17:00",
      tardanza: "0:00",
      horasAusente: "1:15"
    },
    {
      id: "008",
      nombre: "Laura Fernández",
      organizacion: "Gerencia > TI > Desarrollo > Frontend",
      total: "42:30",
      entrada: "08:00",
      salida: "17:00",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "009",
      nombre: "Miguel Ángel López",
      organizacion: "Gerencia > Operaciones > Mantenimiento",
      total: "39:00",
      entrada: "08:30",
      salida: "17:30",
      tardanza: "0:30",
      horasAusente: "2:00"
    },
    {
      id: "010",
      nombre: "Carmen Torres",
      organizacion: "Gerencia > RRHH > Capacitación",
      total: "42:30",
      entrada: "08:00",
      salida: "17:00",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "011",
      nombre: "Diego Herrera",
      organizacion: "Gerencia > TI > Soporte Técnico",
      total: "36:00",
      entrada: "08:00",
      salida: "17:00",
      tardanza: "0:00",
      horasAusente: "4:30"
    },
    {
      id: "012",
      nombre: "Sofía Ramírez",
      organizacion: "Gerencia > RRHH > Reclutamiento",
      total: "42:30",
      entrada: "08:00",
      salida: "17:00",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "013",
      nombre: "Andrés Gómez",
      organizacion: "Gerencia > TI > Desarrollo > Backend",
      total: "41:00",
      entrada: "08:10",
      salida: "17:10",
      tardanza: "0:10",
      horasAusente: "1:20"
    },
    {
      id: "014",
      nombre: "Mónica Silva",
      organizacion: "Gerencia > Operaciones > Logística",
      total: "44:15",
      entrada: "07:55",
      salida: "16:55",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "015",
      nombre: "Fernando Castro",
      organizacion: "Gerencia > Mantenimiento > Servicios Generales",
      total: "42:30",
      entrada: "08:00",
      salida: "17:00",
      tardanza: "0:00",
      horasAusente: "0:00"
    },

    // Extensión de datos - 85+ registros adicionales
    {
      id: "016",
      nombre: "Javier Morales",
      organizacion: "Gerencia > Tecnología > Desarrollo > Frontend",
      total: "41:00",
      entrada: "08:15",
      salida: "17:15",
      tardanza: "0:15",
      horasAusente: "2:30"
    },
    {
      id: "017",
      nombre: "Isabel Torres",
      organizacion: "Gerencia > RRHH > Administración",
      total: "44:00",
      entrada: "07:45",
      salida: "16:45",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "018",
      nombre: "Ricardo Méndez",
      organizacion: "Gerencia > Operaciones > Producción",
      total: "38:30",
      entrada: "08:30",
      salida: "17:30",
      tardanza: "0:30",
      horasAusente: "3:30"
    },
    {
      id: "019",
      nombre: "Cecilia Vargas",
      organizacion: "Gerencia > Logística > Transporte",
      total: "43:15",
      entrada: "07:50",
      salida: "16:50",
      tardanza: "0:00",
      horasAusente: "1:15"
    },
    {
      id: "020",
      nombre: "Alberto Jiménez",
      organizacion: "Gerencia > Tecnología > Soporte Técnico",
      total: "40:00",
      entrada: "08:00",
      salida: "17:00",
      tardanza: "0:00",
      horasAusente: "2:30"
    },
    {
      id: "021",
      nombre: "Laura Castillo",
      organizacion: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      total: "45:00",
      entrada: "07:30",
      salida: "16:30",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "022",
      nombre: "Fernando Ortiz",
      organizacion: "Gerencia > Logística > Distribución",
      total: "39:45",
      entrada: "08:45",
      salida: "17:45",
      tardanza: "0:45",
      horasAusente: "2:15"
    },
    {
      id: "023",
      nombre: "Patricia Aguilar",
      organizacion: "Gerencia > RRHH > Capacitación",
      total: "42:30",
      entrada: "08:00",
      salida: "17:00",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "024",
      nombre: "Luis Fernando",
      organizacion: "Gerencia > Operaciones > Logística",
      total: "36:00",
      entrada: "09:00",
      salida: "18:00",
      tardanza: "1:00",
      horasAusente: "6:00"
    },
    {
      id: "025",
      nombre: "Mónica Delgado",
      organizacion: "Gerencia > Tecnología > Desarrollo > Backend",
      total: "44:30",
      entrada: "07:40",
      salida: "16:40",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "026",
      nombre: "Gabriel Rojas",
      organizacion: "Gerencia > Mantenimiento > Servicios Generales",
      total: "41:20",
      entrada: "08:20",
      salida: "17:20",
      tardanza: "0:20",
      horasAusente: "1:40"
    },
    {
      id: "027",
      nombre: "Diana Mendoza",
      organizacion: "Gerencia > RRHH > Reclutamiento",
      total: "43:00",
      entrada: "07:55",
      salida: "16:55",
      tardanza: "0:00",
      horasAusente: "0:30"
    },
    {
      id: "028",
      nombre: "Hugo Paredes",
      organizacion: "Gerencia > Logística > Transporte",
      total: "40:15",
      entrada: "08:15",
      salida: "17:15",
      tardanza: "0:15",
      horasAusente: "2:15"
    },
    {
      id: "029",
      nombre: "Elena Salazar",
      organizacion: "Gerencia > Tecnología > Desarrollo > Frontend",
      total: "45:30",
      entrada: "07:20",
      salida: "16:20",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "030",
      nombre: "José Luis Ríos",
      organizacion: "Gerencia > Operaciones > Producción",
      total: "37:30",
      entrada: "08:30",
      salida: "17:30",
      tardanza: "0:30",
      horasAusente: "4:30"
    },
    {
      id: "031",
      nombre: "María Fernanda",
      organizacion: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      total: "42:00",
      entrada: "08:00",
      salida: "17:00",
      tardanza: "0:00",
      horasAusente: "1:00"
    },
    {
      id: "032",
      nombre: "Carlos Enrique",
      organizacion: "Gerencia > Tecnología > Soporte Técnico",
      total: "44:45",
      entrada: "07:35",
      salida: "16:35",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "033",
      nombre: "Ana Sofía",
      organizacion: "Gerencia > Logística > Distribución",
      total: "39:00",
      entrada: "09:00",
      salida: "18:00",
      tardanza: "1:00",
      horasAusente: "5:00"
    },
    {
      id: "034",
      nombre: "Roberto Carlos",
      organizacion: "Gerencia > RRHH > Administración",
      total: "43:30",
      entrada: "07:45",
      salida: "16:45",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "035",
      nombre: "Patricia Elena",
      organizacion: "Gerencia > Operaciones > Logística",
      total: "38:15",
      entrada: "08:45",
      salida: "17:45",
      tardanza: "0:45",
      horasAusente: "3:45"
    },
    {
      id: "036",
      nombre: "Miguel Ángel",
      organizacion: "Gerencia > Tecnología > Desarrollo > Backend",
      total: "46:00",
      entrada: "07:00",
      salida: "16:00",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "037",
      nombre: "Sofía Isabel",
      organizacion: "Gerencia > Mantenimiento > Servicios Generales",
      total: "41:40",
      entrada: "08:10",
      salida: "17:10",
      tardanza: "0:10",
      horasAusente: "1:20"
    },
    {
      id: "038",
      nombre: "Luis Alberto",
      organizacion: "Gerencia > RRHH > Capacitación",
      total: "42:15",
      entrada: "07:50",
      salida: "16:50",
      tardanza: "0:00",
      horasAusente: "0:15"
    },
    {
      id: "039",
      nombre: "Cecilia María",
      organizacion: "Gerencia > Logística > Transporte",
      total: "40:30",
      entrada: "08:30",
      salida: "17:30",
      tardanza: "0:30",
      horasAusente: "2:00"
    },
    {
      id: "040",
      nombre: "Fernando José",
      organizacion: "Gerencia > Operaciones > Producción",
      total: "44:15",
      entrada: "07:40",
      salida: "16:40",
      tardanza: "0:00",
      horasAusente: "0:15"
    },
    {
      id: "041",
      nombre: "Gabriel Antonio",
      organizacion: "Gerencia > Tecnología > Desarrollo > Frontend",
      total: "39:30",
      entrada: "09:15",
      salida: "18:15",
      tardanza: "1:15",
      horasAusente: "4:30"
    },
    {
      id: "042",
      nombre: "Diana Patricia",
      organizacion: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      total: "43:45",
      entrada: "07:35",
      salida: "16:35",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "043",
      nombre: "Hugo Rafael",
      organizacion: "Gerencia > RRHH > Reclutamiento",
      total: "41:10",
      entrada: "08:05",
      salida: "17:05",
      tardanza: "0:05",
      horasAusente: "1:50"
    },
    {
      id: "044",
      nombre: "Elena Carmen",
      organizacion: "Gerencia > Tecnología > Soporte Técnico",
      total: "45:15",
      entrada: "07:25",
      salida: "16:25",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "045",
      nombre: "José Luis",
      organizacion: "Gerencia > Logística > Distribución",
      total: "37:45",
      entrada: "08:45",
      salida: "17:45",
      tardanza: "0:45",
      horasAusente: "4:15"
    },
    {
      id: "046",
      nombre: "María Isabel",
      organizacion: "Gerencia > Operaciones > Logística",
      total: "42:45",
      entrada: "07:55",
      salida: "16:55",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "047",
      nombre: "Carlos Andrés",
      organizacion: "Gerencia > Mantenimiento > Servicios Generales",
      total: "40:45",
      entrada: "08:25",
      salida: "17:25",
      tardanza: "0:25",
      horasAusente: "1:45"
    },
    {
      id: "048",
      nombre: "Ana Cecilia",
      organizacion: "Gerencia > RRHH > Administración",
      total: "44:30",
      entrada: "07:30",
      salida: "16:30",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "049",
      nombre: "Roberto Miguel",
      organizacion: "Gerencia > Tecnología > Desarrollo > Backend",
      total: "38:00",
      entrada: "09:00",
      salida: "18:00",
      tardanza: "1:00",
      horasAusente: "6:00"
    },
    {
      id: "050",
      nombre: "Patricia Sofía",
      organizacion: "Gerencia > Operaciones > Producción",
      total: "43:15",
      entrada: "07:45",
      salida: "16:45",
      tardanza: "0:00",
      horasAusente: "0:15"
    },
    {
      id: "051",
      nombre: "Miguel Gabriel",
      organizacion: "Gerencia > Logística > Transporte",
      total: "41:35",
      entrada: "08:12",
      salida: "17:12",
      tardanza: "0:12",
      horasAusente: "1:24"
    },
    {
      id: "052",
      nombre: "Sofía Elena",
      organizacion: "Gerencia > RRHH > Capacitación",
      total: "45:00",
      entrada: "07:30",
      salida: "16:30",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "053",
      nombre: "Luis Fernando",
      organizacion: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      total: "39:20",
      entrada: "08:40",
      salida: "17:40",
      tardanza: "0:40",
      horasAusente: "3:40"
    },
    {
      id: "054",
      nombre: "Cecilia María",
      organizacion: "Gerencia > Tecnología > Desarrollo > Frontend",
      total: "42:50",
      entrada: "07:48",
      salida: "16:48",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "055",
      nombre: "Fernando José",
      organizacion: "Gerencia > RRHH > Reclutamiento",
      total: "40:10",
      entrada: "08:18",
      salida: "17:18",
      tardanza: "0:18",
      horasAusente: "2:20"
    },
    {
      id: "056",
      nombre: "Gabriel Luis",
      organizacion: "Gerencia > Operaciones > Logística",
      total: "44:25",
      entrada: "07:38",
      salida: "16:38",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "057",
      nombre: "Diana Carmen",
      organizacion: "Gerencia > Tecnología > Soporte Técnico",
      total: "37:50",
      entrada: "08:50",
      salida: "17:50",
      tardanza: "0:50",
      horasAusente: "4:10"
    },
    {
      id: "058",
      nombre: "Hugo Roberto",
      organizacion: "Gerencia > Logística > Distribución",
      total: "43:40",
      entrada: "07:42",
      salida: "16:42",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "059",
      nombre: "Elena Patricia",
      organizacion: "Gerencia > Mantenimiento > Servicios Generales",
      total: "41:25",
      entrada: "08:08",
      salida: "17:08",
      tardanza: "0:08",
      horasAusente: "1:32"
    },
    {
      id: "060",
      nombre: "José Miguel",
      organizacion: "Gerencia > Operaciones > Producción",
      total: "45:20",
      entrada: "07:22",
      salida: "16:22",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "061",
      nombre: "María José",
      organizacion: "Gerencia > RRHH > Administración",
      total: "39:15",
      entrada: "08:35",
      salida: "17:35",
      tardanza: "0:35",
      horasAusente: "3:45"
    },
    {
      id: "062",
      nombre: "Carlos Gabriel",
      organizacion: "Gerencia > Tecnología > Desarrollo > Backend",
      total: "42:35",
      entrada: "07:52",
      salida: "16:52",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "063",
      nombre: "Ana Luisa",
      organizacion: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      total: "40:55",
      entrada: "08:22",
      salida: "17:22",
      tardanza: "0:22",
      horasAusente: "1:38"
    },
    {
      id: "064",
      nombre: "Roberto Andrés",
      organizacion: "Gerencia > Logística > Transporte",
      total: "44:10",
      entrada: "07:40",
      salida: "16:40",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "065",
      nombre: "Patricia Isabel",
      organizacion: "Gerencia > RRHH > Capacitación",
      total: "38:25",
      entrada: "08:42",
      salida: "17:42",
      tardanza: "0:42",
      horasAusente: "3:35"
    },
    {
      id: "066",
      nombre: "Miguel Fernando",
      organizacion: "Gerencia > Operaciones > Logística",
      total: "43:05",
      entrada: "07:48",
      salida: "16:48",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "067",
      nombre: "Sofía Carmen",
      organizacion: "Gerencia > Tecnología > Desarrollo > Frontend",
      total: "41:45",
      entrada: "08:15",
      salida: "17:15",
      tardanza: "0:15",
      horasAusente: "1:15"
    },
    {
      id: "068",
      nombre: "Luis Eduardo",
      organizacion: "Gerencia > RRHH > Reclutamiento",
      total: "45:35",
      entrada: "07:18",
      salida: "16:18",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "069",
      nombre: "Cecilia Patricia",
      organizacion: "Gerencia > Mantenimiento > Servicios Generales",
      total: "39:40",
      entrada: "08:38",
      salida: "17:38",
      tardanza: "0:38",
      horasAusente: "3:20"
    },
    {
      id: "070",
      nombre: "Fernando Hugo",
      organizacion: "Gerencia > Tecnología > Soporte Técnico",
      total: "42:20",
      entrada: "07:55",
      salida: "16:55",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "071",
      nombre: "Gabriel Elena",
      organizacion: "Gerencia > Logística > Distribución",
      total: "40:40",
      entrada: "08:28",
      salida: "17:28",
      tardanza: "0:28",
      horasAusente: "1:52"
    },
    {
      id: "072",
      nombre: "Diana María",
      organizacion: "Gerencia > Operaciones > Producción",
      total: "44:40",
      entrada: "07:32",
      salida: "16:32",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "073",
      nombre: "Hugo José",
      organizacion: "Gerencia > RRHH > Administración",
      total: "38:10",
      entrada: "08:48",
      salida: "17:48",
      tardanza: "0:48",
      horasAusente: "4:50"
    },
    {
      id: "074",
      nombre: "Elena Carlos",
      organizacion: "Gerencia > Tecnología > Desarrollo > Backend",
      total: "43:30",
      entrada: "07:45",
      salida: "16:45",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "075",
      nombre: "José Roberto",
      organizacion: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      total: "41:15",
      entrada: "08:05",
      salida: "17:05",
      tardanza: "0:05",
      horasAusente: "1:42"
    },
    {
      id: "076",
      nombre: "María Patricia",
      organizacion: "Gerencia > Logística > Transporte",
      total: "45:10",
      entrada: "07:25",
      salida: "16:25",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "077",
      nombre: "Carlos Miguel",
      organizacion: "Gerencia > Operaciones > Logística",
      total: "39:55",
      entrada: "08:32",
      salida: "17:32",
      tardanza: "0:32",
      horasAusente: "3:05"
    },
    {
      id: "078",
      nombre: "Roberto Luis",
      organizacion: "Gerencia > RRHH > Capacitación",
      total: "42:40",
      entrada: "07:50",
      salida: "16:50",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "079",
      nombre: "Patricia Cecilia",
      organizacion: "Gerencia > Tecnología > Desarrollo > Frontend",
      total: "40:25",
      entrada: "08:25",
      salida: "17:25",
      tardanza: "0:25",
      horasAusente: "2:05"
    },
    {
      id: "080",
      nombre: "Miguel Fernando",
      organizacion: "Gerencia > Mantenimiento > Servicios Generales",
      total: "44:05",
      entrada: "07:38",
      salida: "16:38",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "081",
      nombre: "Sofía Gabriela",
      organizacion: "Gerencia > RRHH > Reclutamiento",
      total: "38:30",
      entrada: "08:45",
      salida: "17:45",
      tardanza: "0:45",
      horasAusente: "4:30"
    },
    {
      id: "082",
      nombre: "Luis Diana",
      organizacion: "Gerencia > Tecnología > Soporte Técnico",
      total: "43:25",
      entrada: "07:43",
      salida: "16:43",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "083",
      nombre: "Cecilia Hugo",
      organizacion: "Gerencia > Logística > Distribución",
      total: "41:50",
      entrada: "08:18",
      salida: "17:18",
      tardanza: "0:18",
      horasAusente: "1:12"
    },
    {
      id: "084",
      nombre: "Fernando Elena",
      organizacion: "Gerencia > Operaciones > Producción",
      total: "45:25",
      entrada: "07:20",
      salida: "16:20",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "085",
      nombre: "Gabriel José",
      organizacion: "Gerencia > RRHH > Administración",
      total: "39:35",
      entrada: "08:28",
      salida: "17:28",
      tardanza: "0:28",
      horasAusente: "3:25"
    },
    {
      id: "086",
      nombre: "Diana María",
      organizacion: "Gerencia > Tecnología > Desarrollo > Backend",
      total: "42:15",
      entrada: "07:52",
      salida: "16:52",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "087",
      nombre: "Hugo Carlos",
      organizacion: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      total: "40:50",
      entrada: "08:22",
      salida: "17:22",
      tardanza: "0:22",
      horasAusente: "1:58"
    },
    {
      id: "088",
      nombre: "Elena Roberto",
      organizacion: "Gerencia > Logística > Transporte",
      total: "44:35",
      entrada: "07:35",
      salida: "16:35",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "089",
      nombre: "José Patricia",
      organizacion: "Gerencia > Operaciones > Logística",
      total: "38:45",
      entrada: "08:40",
      salida: "17:40",
      tardanza: "0:40",
      horasAusente: "4:15"
    },
    {
      id: "090",
      nombre: "María Miguel",
      organizacion: "Gerencia > RRHH > Capacitación",
      total: "43:10",
      entrada: "07:47",
      salida: "16:47",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "091",
      nombre: "Carlos Sofía",
      organizacion: "Gerencia > Tecnología > Desarrollo > Frontend",
      total: "41:30",
      entrada: "08:12",
      salida: "17:12",
      tardanza: "0:12",
      horasAusente: "1:18"
    },
    {
      id: "092",
      nombre: "Roberto Cecilia",
      organizacion: "Gerencia > Mantenimiento > Servicios Generales",
      total: "45:40",
      entrada: "07:15",
      salida: "16:15",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "093",
      nombre: "Patricia Fernando",
      organizacion: "Gerencia > RRHH > Reclutamiento",
      total: "39:20",
      entrada: "08:38",
      salida: "17:38",
      tardanza: "0:38",
      horasAusente: "3:40"
    },
    {
      id: "094",
      nombre: "Miguel Gabriel",
      organizacion: "Gerencia > Tecnología > Soporte Técnico",
      total: "42:55",
      entrada: "07:48",
      salida: "16:48",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "095",
      nombre: "Sofía Diana",
      organizacion: "Gerencia > Logística > Distribución",
      total: "40:35",
      entrada: "08:26",
      salida: "17:26",
      tardanza: "0:26",
      horasAusente: "1:52"
    },
    {
      id: "096",
      nombre: "Luis Hugo",
      organizacion: "Gerencia > Operaciones > Producción",
      total: "44:20",
      entrada: "07:33",
      salida: "16:33",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "097",
      nombre: "Cecilia Elena",
      organizacion: "Gerencia > RRHH > Administración",
      total: "38:55",
      entrada: "08:43",
      salida: "17:43",
      tardanza: "0:43",
      horasAusente: "4:05"
    },
    {
      id: "098",
      nombre: "Fernando José",
      organizacion: "Gerencia > Tecnología > Desarrollo > Backend",
      total: "43:00",
      entrada: "07:45",
      salida: "16:45",
      tardanza: "0:00",
      horasAusente: "0:00"
    },
    {
      id: "099",
      nombre: "Gabriel Carlos",
      organizacion: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      total: "41:20",
      entrada: "08:08",
      salida: "17:08",
      tardanza: "0:08",
      horasAusente: "1:28"
    },
    {
      id: "100",
      nombre: "Diana Roberto",
      organizacion: "Gerencia > Logística > Transporte",
      total: "45:15",
      entrada: "07:23",
      salida: "16:23",
      tardanza: "0:00",
      horasAusente: "0:00"
    }
  ];

  // Lógica de filtrado
  const datosFiltrados = datosHoras.filter(empleado => {
    // Filtro por búsqueda
    if (filters.busqueda) {
      const busquedaLower = filters.busqueda.toLowerCase();
      if (!empleado.nombre.toLowerCase().includes(busquedaLower) && 
          !empleado.id.toLowerCase().includes(busquedaLower)) {
        return false;
      }
    }
    
    // Filtro por gerencia/departamento (usando el campo organización)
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
    
    // Filtro por fecha (simulado - en datos reales se compararía con fecha de registro)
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
      <HorasTrabajadasFilters onFilterChange={handleFilterChange} />

      {/* Gráficas */}
      <HorasTrabajadasCharts datos={datosFiltrados} />

      {/* Tabla de Horas Trabajadas */}
      <div className="bg-gray-800/60 border border-gray-700 rounded-xl overflow-hidden">
        <HorasTrabajadasTable data={paginatedData} loading={false} onRowClick={handleRowClick} />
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
        recordType="horasTrabajadas"
      />
    </div>
  );
};

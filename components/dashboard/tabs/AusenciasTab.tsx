"use client";

import React, { useState } from 'react';
import { AusenciasFilters } from './AusenciasFilters';
import { AusenciasCharts } from './AusenciasCharts';
import { UniversalPagination } from '../UniversalPagination';
import { RecordDetailModal } from '../RecordDetailModal';

interface FiltersType {
  gerencia?: string;
  departamento?: string;
  fecha?: string;
  busqueda?: string;
  estado?: string;
}

export const AusenciasTab: React.FC = () => {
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
  const datosAusencias = [
    {
      id: "003",
      nombre: "Carlos Rodríguez",
      organizacion: "Gerencia > Operaciones > Logística",
      fecha: "2026-04-19",
      motivo: "Permiso médico",
      justificada: true
    },
    {
      id: "007",
      nombre: "Laura Fernández",
      organizacion: "Gerencia > TI > Desarrollo > Frontend",
      fecha: "2026-04-19",
      motivo: "Vacaciones",
      justificada: true
    },
    {
      id: "011",
      nombre: "Miguel Ángel López",
      organizacion: "Gerencia > Operaciones > Mantenimiento",
      fecha: "2026-04-19",
      motivo: "Sin justificar",
      justificada: false
    },
    {
      id: "015",
      nombre: "Carmen Torres",
      organizacion: "Gerencia > RRHH > Capacitación",
      fecha: "2026-04-19",
      motivo: "Permiso personal",
      justificada: true
    },
    {
      id: "018",
      nombre: "Diego Herrera",
      organizacion: "Gerencia > TI > Soporte Técnico",
      fecha: "2026-04-19",
      motivo: "Sin justificar",
      justificada: false
    },
    {
      id: "020",
      nombre: "Patricia Gómez",
      organizacion: "Gerencia > RRHH > Reclutamiento",
      fecha: "2026-04-19",
      motivo: "Permiso médico",
      justificada: true
    },
    {
      id: "021",
      nombre: "Roberto Silva",
      organizacion: "Gerencia > Operaciones > Logística",
      fecha: "2026-04-19",
      motivo: "Vacaciones",
      justificada: true
    },
    {
      id: "022",
      nombre: "Ana Martínez",
      organizacion: "Gerencia > TI > Desarrollo > Backend",
      fecha: "2026-04-19",
      motivo: "Permiso personal",
      justificada: true
    },
    {
      id: "023",
      nombre: "Luis Sánchez",
      organizacion: "Gerencia > Mantenimiento > Servicios Generales",
      fecha: "2026-04-19",
      motivo: "Sin justificar",
      justificada: false
    },
    {
      id: "024",
      nombre: "María Díaz",
      organizacion: "Gerencia > TI > Soporte Técnico",
      fecha: "2026-04-19",
      motivo: "Capacitación",
      justificada: true
    },
    {
      id: "025",
      nombre: "Fernando Castro",
      organizacion: "Gerencia > Operaciones > Logística",
      fecha: "2026-04-19",
      motivo: "Permiso médico",
      justificada: true
    },
    {
      id: "026",
      nombre: "Sofía Ramírez",
      organizacion: "Gerencia > RRHH > Capacitación",
      fecha: "2026-04-19",
      motivo: "Vacaciones",
      justificada: true
    },
    {
      id: "027",
      nombre: "Andrés Gómez",
      organizacion: "Gerencia > TI > Desarrollo > Frontend",
      fecha: "2026-04-19",
      motivo: "Sin justificar",
      justificada: false
    },
    {
      id: "028",
      nombre: "Mónica Silva",
      organizacion: "Gerencia > Operaciones > Mantenimiento",
      fecha: "2026-04-19",
      motivo: "Permiso personal",
      justificada: true
    },
    {
      id: "029",
      nombre: "Diego Herrera",
      organizacion: "Gerencia > TI > Soporte Técnico",
      fecha: "2026-04-19",
      motivo: "Capacitación",
      justificada: true
    },
    {
      id: "030",
      nombre: "Carmen Torres",
      organizacion: "Gerencia > RRHH > Reclutamiento",
      fecha: "2026-04-19",
      motivo: "Vacaciones",
      justificada: true
    },

    // Extensión de datos - 85+ registros adicionales
    {
      id: "031",
      nombre: "Javier Morales",
      organizacion: "Gerencia > Tecnología > Desarrollo > Frontend",
      fecha: "2026-04-19",
      motivo: "Permiso médico",
      justificada: true
    },
    {
      id: "032",
      nombre: "Isabel Torres",
      organizacion: "Gerencia > RRHH > Administración",
      fecha: "2026-04-19",
      motivo: "Sin justificar",
      justificada: false
    },
    {
      id: "033",
      nombre: "Ricardo Méndez",
      organizacion: "Gerencia > Operaciones > Producción",
      fecha: "2026-04-19",
      motivo: "Capacitación",
      justificada: true
    },
    {
      id: "034",
      nombre: "Cecilia Vargas",
      organizacion: "Gerencia > Logística > Transporte",
      fecha: "2026-04-19",
      motivo: "Vacaciones",
      justificada: true
    },
    {
      id: "035",
      nombre: "Alberto Jiménez",
      organizacion: "Gerencia > Tecnología > Soporte Técnico",
      fecha: "2026-04-19",
      motivo: "Permiso personal",
      justificada: true
    },
    {
      id: "036",
      nombre: "Laura Castillo",
      organizacion: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      fecha: "2026-04-19",
      motivo: "Sin justificar",
      justificada: false
    },
    {
      id: "037",
      nombre: "Fernando Ortiz",
      organizacion: "Gerencia > Logística > Distribución",
      fecha: "2026-04-19",
      motivo: "Permiso médico",
      justificada: true
    },
    {
      id: "038",
      nombre: "Patricia Aguilar",
      organizacion: "Gerencia > RRHH > Capacitación",
      fecha: "2026-04-19",
      motivo: "Vacaciones",
      justificada: true
    },
    {
      id: "039",
      nombre: "Luis Fernando",
      organizacion: "Gerencia > Operaciones > Logística",
      fecha: "2026-04-19",
      motivo: "Capacitación",
      justificada: true
    },
    {
      id: "040",
      nombre: "Mónica Delgado",
      organizacion: "Gerencia > Tecnología > Desarrollo > Backend",
      fecha: "2026-04-19",
      motivo: "Sin justificar",
      justificada: false
    },
    {
      id: "041",
      nombre: "Gabriel Rojas",
      organizacion: "Gerencia > Mantenimiento > Servicios Generales",
      fecha: "2026-04-19",
      motivo: "Permiso personal",
      justificada: true
    },
    {
      id: "042",
      nombre: "Diana Mendoza",
      organizacion: "Gerencia > RRHH > Reclutamiento",
      fecha: "2026-04-19",
      motivo: "Vacaciones",
      justificada: true
    },
    {
      id: "043",
      nombre: "Hugo Paredes",
      organizacion: "Gerencia > Logística > Transporte",
      fecha: "2026-04-19",
      motivo: "Permiso médico",
      justificada: true
    },
    {
      id: "044",
      nombre: "Elena Salazar",
      organizacion: "Gerencia > Tecnología > Desarrollo > Frontend",
      fecha: "2026-04-19",
      motivo: "Sin justificar",
      justificada: false
    },
    {
      id: "045",
      nombre: "José Luis Ríos",
      organizacion: "Gerencia > Operaciones > Producción",
      fecha: "2026-04-19",
      motivo: "Capacitación",
      justificada: true
    },
    {
      id: "046",
      nombre: "María Fernanda",
      organizacion: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      fecha: "2026-04-19",
      motivo: "Permiso personal",
      justificada: true
    },
    {
      id: "047",
      nombre: "Carlos Enrique",
      organizacion: "Gerencia > Tecnología > Soporte Técnico",
      fecha: "2026-04-19",
      motivo: "Vacaciones",
      justificada: true
    },
    {
      id: "048",
      nombre: "Ana Sofía",
      organizacion: "Gerencia > Logística > Distribución",
      fecha: "2026-04-19",
      motivo: "Sin justificar",
      justificada: false
    },
    {
      id: "049",
      nombre: "Roberto Carlos",
      organizacion: "Gerencia > RRHH > Administración",
      fecha: "2026-04-19",
      motivo: "Permiso médico",
      justificada: true
    },
    {
      id: "050",
      nombre: "Patricia Elena",
      organizacion: "Gerencia > Operaciones > Logística",
      fecha: "2026-04-19",
      motivo: "Capacitación",
      justificada: true
    },
    {
      id: "051",
      nombre: "Miguel Ángel",
      organizacion: "Gerencia > Tecnología > Desarrollo > Backend",
      fecha: "2026-04-19",
      motivo: "Vacaciones",
      justificada: true
    },
    {
      id: "052",
      nombre: "Sofía Isabel",
      organizacion: "Gerencia > Mantenimiento > Servicios Generales",
      fecha: "2026-04-19",
      motivo: "Sin justificar",
      justificada: false
    },
    {
      id: "053",
      nombre: "Luis Alberto",
      organizacion: "Gerencia > RRHH > Capacitación",
      fecha: "2026-04-19",
      motivo: "Permiso personal",
      justificada: true
    },
    {
      id: "054",
      nombre: "Cecilia María",
      organizacion: "Gerencia > Logística > Transporte",
      fecha: "2026-04-19",
      motivo: "Permiso médico",
      justificada: true
    },
    {
      id: "055",
      nombre: "Fernando José",
      organizacion: "Gerencia > Operaciones > Producción",
      fecha: "2026-04-19",
      motivo: "Capacitación",
      justificada: true
    },
    {
      id: "056",
      nombre: "Gabriel Antonio",
      organizacion: "Gerencia > Tecnología > Desarrollo > Frontend",
      fecha: "2026-04-19",
      motivo: "Vacaciones",
      justificada: true
    },
    {
      id: "057",
      nombre: "Diana Patricia",
      organizacion: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      fecha: "2026-04-19",
      motivo: "Sin justificar",
      justificada: false
    },
    {
      id: "058",
      nombre: "Hugo Rafael",
      organizacion: "Gerencia > RRHH > Reclutamiento",
      fecha: "2026-04-19",
      motivo: "Permiso médico",
      justificada: true
    },
    {
      id: "059",
      nombre: "Elena Carmen",
      organizacion: "Gerencia > Tecnología > Soporte Técnico",
      fecha: "2026-04-19",
      motivo: "Permiso personal",
      justificada: true
    },
    {
      id: "060",
      nombre: "José Luis",
      organizacion: "Gerencia > Logística > Distribución",
      fecha: "2026-04-19",
      motivo: "Capacitación",
      justificada: true
    },
    {
      id: "061",
      nombre: "María Isabel",
      organizacion: "Gerencia > Operaciones > Logística",
      fecha: "2026-04-19",
      motivo: "Vacaciones",
      justificada: true
    },
    {
      id: "062",
      nombre: "Carlos Andrés",
      organizacion: "Gerencia > Mantenimiento > Servicios Generales",
      fecha: "2026-04-19",
      motivo: "Sin justificar",
      justificada: false
    },
    {
      id: "063",
      nombre: "Ana Cecilia",
      organizacion: "Gerencia > RRHH > Administración",
      fecha: "2026-04-19",
      motivo: "Permiso médico",
      justificada: true
    },
    {
      id: "064",
      nombre: "Roberto Miguel",
      organizacion: "Gerencia > Tecnología > Desarrollo > Backend",
      fecha: "2026-04-19",
      motivo: "Capacitación",
      justificada: true
    },
    {
      id: "065",
      nombre: "Patricia Sofía",
      organizacion: "Gerencia > Operaciones > Producción",
      fecha: "2026-04-19",
      motivo: "Permiso personal",
      justificada: true
    },
    {
      id: "066",
      nombre: "Miguel Gabriel",
      organizacion: "Gerencia > Logística > Transporte",
      fecha: "2026-04-19",
      motivo: "Vacaciones",
      justificada: true
    },
    {
      id: "067",
      nombre: "Sofía Elena",
      organizacion: "Gerencia > RRHH > Capacitación",
      fecha: "2026-04-19",
      motivo: "Sin justificar",
      justificada: false
    },
    {
      id: "068",
      nombre: "Luis Fernando",
      organizacion: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      fecha: "2026-04-19",
      motivo: "Permiso médico",
      justificada: true
    },
    {
      id: "069",
      nombre: "Cecilia María",
      organizacion: "Gerencia > Tecnología > Desarrollo > Frontend",
      fecha: "2026-04-19",
      motivo: "Capacitación",
      justificada: true
    },
    {
      id: "070",
      nombre: "Fernando José",
      organizacion: "Gerencia > RRHH > Reclutamiento",
      fecha: "2026-04-19",
      motivo: "Permiso personal",
      justificada: true
    },
    {
      id: "071",
      nombre: "Gabriel Luis",
      organizacion: "Gerencia > Operaciones > Logística",
      fecha: "2026-04-19",
      motivo: "Vacaciones",
      justificada: true
    },
    {
      id: "072",
      nombre: "Diana Carmen",
      organizacion: "Gerencia > Tecnología > Soporte Técnico",
      fecha: "2026-04-19",
      motivo: "Sin justificar",
      justificada: false
    },
    {
      id: "073",
      nombre: "Hugo Roberto",
      organizacion: "Gerencia > Logística > Distribución",
      fecha: "2026-04-19",
      motivo: "Permiso médico",
      justificada: true
    },
    {
      id: "074",
      nombre: "Elena Patricia",
      organizacion: "Gerencia > Mantenimiento > Servicios Generales",
      fecha: "2026-04-19",
      motivo: "Capacitación",
      justificada: true
    },
    {
      id: "075",
      nombre: "José Miguel",
      organizacion: "Gerencia > Operaciones > Producción",
      fecha: "2026-04-19",
      motivo: "Permiso personal",
      justificada: true
    },
    {
      id: "076",
      nombre: "María José",
      organizacion: "Gerencia > RRHH > Administración",
      fecha: "2026-04-19",
      motivo: "Vacaciones",
      justificada: true
    },
    {
      id: "077",
      nombre: "Carlos Gabriel",
      organizacion: "Gerencia > Tecnología > Desarrollo > Backend",
      fecha: "2026-04-19",
      motivo: "Sin justificar",
      justificada: false
    },
    {
      id: "078",
      nombre: "Ana Luisa",
      organizacion: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      fecha: "2026-04-19",
      motivo: "Permiso médico",
      justificada: true
    },
    {
      id: "079",
      nombre: "Roberto Andrés",
      organizacion: "Gerencia > Logística > Transporte",
      fecha: "2026-04-19",
      motivo: "Capacitación",
      justificada: true
    },
    {
      id: "080",
      nombre: "Patricia Isabel",
      organizacion: "Gerencia > RRHH > Capacitación",
      fecha: "2026-04-19",
      motivo: "Permiso personal",
      justificada: true
    },
    {
      id: "081",
      nombre: "Miguel Fernando",
      organizacion: "Gerencia > Operaciones > Logística",
      fecha: "2026-04-19",
      motivo: "Vacaciones",
      justificada: true
    },
    {
      id: "082",
      nombre: "Sofía Carmen",
      organizacion: "Gerencia > Tecnología > Desarrollo > Frontend",
      fecha: "2026-04-19",
      motivo: "Sin justificar",
      justificada: false
    },
    {
      id: "083",
      nombre: "Luis Eduardo",
      organizacion: "Gerencia > RRHH > Reclutamiento",
      fecha: "2026-04-19",
      motivo: "Permiso médico",
      justificada: true
    },
    {
      id: "084",
      nombre: "Cecilia Patricia",
      organizacion: "Gerencia > Mantenimiento > Servicios Generales",
      fecha: "2026-04-19",
      motivo: "Capacitación",
      justificada: true
    },
    {
      id: "085",
      nombre: "Fernando Hugo",
      organizacion: "Gerencia > Tecnología > Soporte Técnico",
      fecha: "2026-04-19",
      motivo: "Permiso personal",
      justificada: true
    },
    {
      id: "086",
      nombre: "Gabriel Elena",
      organizacion: "Gerencia > Logística > Distribución",
      fecha: "2026-04-19",
      motivo: "Vacaciones",
      justificada: true
    },
    {
      id: "087",
      nombre: "Diana María",
      organizacion: "Gerencia > Operaciones > Producción",
      fecha: "2026-04-19",
      motivo: "Sin justificar",
      justificada: false
    },
    {
      id: "088",
      nombre: "Hugo José",
      organizacion: "Gerencia > RRHH > Administración",
      fecha: "2026-04-19",
      motivo: "Permiso médico",
      justificada: true
    },
    {
      id: "089",
      nombre: "Elena Carlos",
      organizacion: "Gerencia > Tecnología > Desarrollo > Backend",
      fecha: "2026-04-19",
      motivo: "Capacitación",
      justificada: true
    },
    {
      id: "090",
      nombre: "José Roberto",
      organizacion: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      fecha: "2026-04-19",
      motivo: "Permiso personal",
      justificada: true
    },
    {
      id: "091",
      nombre: "María Patricia",
      organizacion: "Gerencia > Logística > Transporte",
      fecha: "2026-04-19",
      motivo: "Vacaciones",
      justificada: true
    },
    {
      id: "092",
      nombre: "Carlos Miguel",
      organizacion: "Gerencia > Operaciones > Logística",
      fecha: "2026-04-19",
      motivo: "Sin justificar",
      justificada: false
    },
    {
      id: "093",
      nombre: "Roberto Luis",
      organizacion: "Gerencia > RRHH > Capacitación",
      fecha: "2026-04-19",
      motivo: "Permiso médico",
      justificada: true
    },
    {
      id: "094",
      nombre: "Patricia Cecilia",
      organizacion: "Gerencia > Tecnología > Desarrollo > Frontend",
      fecha: "2026-04-19",
      motivo: "Capacitación",
      justificada: true
    },
    {
      id: "095",
      nombre: "Miguel Fernando",
      organizacion: "Gerencia > Mantenimiento > Servicios Generales",
      fecha: "2026-04-19",
      motivo: "Permiso personal",
      justificada: true
    },
    {
      id: "096",
      nombre: "Sofía Gabriela",
      organizacion: "Gerencia > RRHH > Reclutamiento",
      fecha: "2026-04-19",
      motivo: "Vacaciones",
      justificada: true
    },
    {
      id: "097",
      nombre: "Luis Diana",
      organizacion: "Gerencia > Tecnología > Soporte Técnico",
      fecha: "2026-04-19",
      motivo: "Sin justificar",
      justificada: false
    },
    {
      id: "098",
      nombre: "Cecilia Hugo",
      organizacion: "Gerencia > Logística > Distribución",
      fecha: "2026-04-19",
      motivo: "Permiso médico",
      justificada: true
    },
    {
      id: "099",
      nombre: "Fernando Elena",
      organizacion: "Gerencia > Operaciones > Producción",
      fecha: "2026-04-19",
      motivo: "Capacitación",
      justificada: true
    },
    {
      id: "100",
      nombre: "Gabriel José",
      organizacion: "Gerencia > RRHH > Administración",
      fecha: "2026-04-19",
      motivo: "Permiso personal",
      justificada: true
    },
    {
      id: "101",
      nombre: "Diana María",
      organizacion: "Gerencia > Tecnología > Desarrollo > Backend",
      fecha: "2026-04-19",
      motivo: "Vacaciones",
      justificada: true
    },
    {
      id: "102",
      nombre: "Hugo Carlos",
      organizacion: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      fecha: "2026-04-19",
      motivo: "Sin justificar",
      justificada: false
    },
    {
      id: "103",
      nombre: "Elena Roberto",
      organizacion: "Gerencia > Logística > Transporte",
      fecha: "2026-04-19",
      motivo: "Permiso médico",
      justificada: true
    },
    {
      id: "104",
      nombre: "José Patricia",
      organizacion: "Gerencia > Operaciones > Logística",
      fecha: "2026-04-19",
      motivo: "Capacitación",
      justificada: true
    },
    {
      id: "105",
      nombre: "María Miguel",
      organizacion: "Gerencia > RRHH > Capacitación",
      fecha: "2026-04-19",
      motivo: "Permiso personal",
      justificada: true
    },
    {
      id: "106",
      nombre: "Carlos Sofía",
      organizacion: "Gerencia > Tecnología > Desarrollo > Frontend",
      fecha: "2026-04-19",
      motivo: "Vacaciones",
      justificada: true
    },
    {
      id: "107",
      nombre: "Roberto Cecilia",
      organizacion: "Gerencia > Mantenimiento > Servicios Generales",
      fecha: "2026-04-19",
      motivo: "Sin justificar",
      justificada: false
    },
    {
      id: "108",
      nombre: "Patricia Fernando",
      organizacion: "Gerencia > RRHH > Reclutamiento",
      fecha: "2026-04-19",
      motivo: "Permiso médico",
      justificada: true
    },
    {
      id: "109",
      nombre: "Miguel Gabriel",
      organizacion: "Gerencia > Tecnología > Soporte Técnico",
      fecha: "2026-04-19",
      motivo: "Capacitación",
      justificada: true
    },
    {
      id: "110",
      nombre: "Sofía Diana",
      organizacion: "Gerencia > Logística > Distribución",
      fecha: "2026-04-19",
      motivo: "Permiso personal",
      justificada: true
    },
    {
      id: "111",
      nombre: "Luis Hugo",
      organizacion: "Gerencia > Operaciones > Producción",
      fecha: "2026-04-19",
      motivo: "Vacaciones",
      justificada: true
    },
    {
      id: "112",
      nombre: "Cecilia Elena",
      organizacion: "Gerencia > RRHH > Administración",
      fecha: "2026-04-19",
      motivo: "Sin justificar",
      justificada: false
    },
    {
      id: "113",
      nombre: "Fernando José",
      organizacion: "Gerencia > Tecnología > Desarrollo > Backend",
      fecha: "2026-04-19",
      motivo: "Permiso médico",
      justificada: true
    },
    {
      id: "114",
      nombre: "Gabriel Carlos",
      organizacion: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      fecha: "2026-04-19",
      motivo: "Capacitación",
      justificada: true
    },
    {
      id: "115",
      nombre: "Diana Roberto",
      organizacion: "Gerencia > Logística > Transporte",
      fecha: "2026-04-19",
      motivo: "Permiso personal",
      justificada: true
    },
    {
      id: "116",
      nombre: "Hugo Patricia",
      organizacion: "Gerencia > Operaciones > Logística",
      fecha: "2026-04-19",
      motivo: "Vacaciones",
      justificada: true
    },
    {
      id: "117",
      nombre: "Elena Miguel",
      organizacion: "Gerencia > RRHH > Capacitación",
      fecha: "2026-04-19",
      motivo: "Sin justificar",
      justificada: false
    },
    {
      id: "118",
      nombre: "José Sofía",
      organizacion: "Gerencia > Tecnología > Desarrollo > Frontend",
      fecha: "2026-04-19",
      motivo: "Permiso médico",
      justificada: true
    },
    {
      id: "119",
      nombre: "María Luis",
      organizacion: "Gerencia > Mantenimiento > Servicios Generales",
      fecha: "2026-04-19",
      motivo: "Capacitación",
      justificada: true
    },
    {
      id: "120",
      nombre: "Carlos Ana",
      organizacion: "Gerencia > RRHH > Reclutamiento",
      fecha: "2026-04-19",
      motivo: "Permiso personal",
      justificada: true
    },
    {
      id: "121",
      nombre: "Roberto Cecilia",
      organizacion: "Gerencia > Tecnología > Soporte Técnico",
      fecha: "2026-04-19",
      motivo: "Vacaciones",
      justificada: true
    },
    {
      id: "122",
      nombre: "Patricia Fernando",
      organizacion: "Gerencia > Logística > Distribución",
      fecha: "2026-04-19",
      motivo: "Sin justificar",
      justificada: false
    },
    {
      id: "123",
      nombre: "Miguel Gabriel",
      organizacion: "Gerencia > Operaciones > Producción",
      fecha: "2026-04-19",
      motivo: "Permiso médico",
      justificada: true
    },
    {
      id: "124",
      nombre: "Sofía Diana",
      organizacion: "Gerencia > RRHH > Administración",
      fecha: "2026-04-19",
      motivo: "Capacitación",
      justificada: true
    },
    {
      id: "125",
      nombre: "Luis Hugo",
      organizacion: "Gerencia > Tecnología > Desarrollo > Backend",
      fecha: "2026-04-19",
      motivo: "Permiso personal",
      justificada: true
    },
    {
      id: "126",
      nombre: "Cecilia Elena",
      organizacion: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      fecha: "2026-04-19",
      motivo: "Vacaciones",
      justificada: true
    },
    {
      id: "127",
      nombre: "Fernando José",
      organizacion: "Gerencia > Logística > Transporte",
      fecha: "2026-04-19",
      motivo: "Sin justificar",
      justificada: false
    },
    {
      id: "128",
      nombre: "Gabriel Carlos",
      organizacion: "Gerencia > Operaciones > Logística",
      fecha: "2026-04-19",
      motivo: "Permiso médico",
      justificada: true
    },
    {
      id: "129",
      nombre: "Diana Roberto",
      organizacion: "Gerencia > RRHH > Capacitación",
      fecha: "2026-04-19",
      motivo: "Capacitación",
      justificada: true
    },
    {
      id: "130",
      nombre: "Hugo Patricia",
      organizacion: "Gerencia > Tecnología > Desarrollo > Frontend",
      fecha: "2026-04-19",
      motivo: "Permiso personal",
      justificada: true
    },
    {
      id: "131",
      nombre: "Elena Miguel",
      organizacion: "Gerencia > Mantenimiento > Servicios Generales",
      fecha: "2026-04-19",
      motivo: "Vacaciones",
      justificada: true
    },
    {
      id: "132",
      nombre: "José Sofía",
      organizacion: "Gerencia > RRHH > Reclutamiento",
      fecha: "2026-04-19",
      motivo: "Sin justificar",
      justificada: false
    },
    {
      id: "133",
      nombre: "María Luis",
      organizacion: "Gerencia > Tecnología > Soporte Técnico",
      fecha: "2026-04-19",
      motivo: "Permiso médico",
      justificada: true
    },
    {
      id: "134",
      nombre: "Carlos Ana",
      organizacion: "Gerencia > Logística > Distribución",
      fecha: "2026-04-19",
      motivo: "Capacitación",
      justificada: true
    },
    {
      id: "135",
      nombre: "Roberto Cecilia",
      organizacion: "Gerencia > Operaciones > Producción",
      fecha: "2026-04-19",
      motivo: "Permiso personal",
      justificada: true
    },
    {
      id: "136",
      nombre: "Patricia Fernando",
      organizacion: "Gerencia > RRHH > Administración",
      fecha: "2026-04-19",
      motivo: "Vacaciones",
      justificada: true
    },
    {
      id: "137",
      nombre: "Miguel Gabriel",
      organizacion: "Gerencia > Tecnología > Desarrollo > Backend",
      fecha: "2026-04-19",
      motivo: "Sin justificar",
      justificada: false
    },
    {
      id: "138",
      nombre: "Sofía Diana",
      organizacion: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      fecha: "2026-04-19",
      motivo: "Permiso médico",
      justificada: true
    },
    {
      id: "139",
      nombre: "Luis Hugo",
      organizacion: "Gerencia > Logística > Transporte",
      fecha: "2026-04-19",
      motivo: "Capacitación",
      justificada: true
    },
    {
      id: "140",
      nombre: "Cecilia Elena",
      organizacion: "Gerencia > Operaciones > Logística",
      fecha: "2026-04-19",
      motivo: "Permiso personal",
      justificada: true
    },
    {
      id: "141",
      nombre: "Fernando José",
      organizacion: "Gerencia > RRHH > Capacitación",
      fecha: "2026-04-19",
      motivo: "Vacaciones",
      justificada: true
    },
    {
      id: "142",
      nombre: "Gabriel Carlos",
      organizacion: "Gerencia > Tecnología > Desarrollo > Frontend",
      fecha: "2026-04-19",
      motivo: "Sin justificar",
      justificada: false
    },
    {
      id: "143",
      nombre: "Diana Roberto",
      organizacion: "Gerencia > Mantenimiento > Servicios Generales",
      fecha: "2026-04-19",
      motivo: "Permiso médico",
      justificada: true
    },
    {
      id: "144",
      nombre: "Hugo Patricia",
      organizacion: "Gerencia > RRHH > Reclutamiento",
      fecha: "2026-04-19",
      motivo: "Capacitación",
      justificada: true
    },
    {
      id: "145",
      nombre: "Elena Miguel",
      organizacion: "Gerencia > Tecnología > Soporte Técnico",
      fecha: "2026-04-19",
      motivo: "Permiso personal",
      justificada: true
    },
    {
      id: "146",
      nombre: "José Sofía",
      organizacion: "Gerencia > Logística > Distribución",
      fecha: "2026-04-19",
      motivo: "Vacaciones",
      justificada: true
    },
    {
      id: "147",
      nombre: "María Luis",
      organizacion: "Gerencia > Operaciones > Producción",
      fecha: "2026-04-19",
      motivo: "Sin justificar",
      justificada: false
    },
    {
      id: "148",
      nombre: "Carlos Ana",
      organizacion: "Gerencia > RRHH > Administración",
      fecha: "2026-04-19",
      motivo: "Permiso médico",
      justificada: true
    },
    {
      id: "149",
      nombre: "Roberto Cecilia",
      organizacion: "Gerencia > Tecnología > Desarrollo > Backend",
      fecha: "2026-04-19",
      motivo: "Capacitación",
      justificada: true
    },
    {
      id: "150",
      nombre: "Patricia Fernando",
      organizacion: "Gerencia > Mantenimiento > Mantenimiento Preventivo",
      fecha: "2026-04-19",
      motivo: "Permiso personal",
      justificada: true
    }
  ];

  // Lógica de filtrado
  const datosFiltrados = datosAusencias.filter(empleado => {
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
    
    // Filtro por estado
    if (filters.estado) {
      if (filters.estado === 'justificada' && !empleado.justificada) return false;
      if (filters.estado === 'nojustificada' && empleado.justificada) return false;
    }
    
    // Filtro por fecha
    if (filters.fecha) {
      if (empleado.fecha !== filters.fecha) {
        return false;
      }
    }
    
    return true;
  });

  const totalPages = Math.ceil(datosFiltrados.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedData = datosFiltrados.slice(startIndex, startIndex + pageSize);

  return (
    <div className="space-y-6">
      {/* Filtros */}
      <AusenciasFilters onFilterChange={handleFilterChange} />

      {/* Gráficas */}
      <AusenciasCharts datos={datosFiltrados} />

      {/* Tabla de Ausencias */}
      <div className="group relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-slate-700/50 rounded-2xl overflow-hidden shadow-xl backdrop-blur-sm transition-all duration-300 hover:shadow-2xl hover:border-slate-600/50">
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Header */}
        <div className="relative p-6 border-b border-slate-700/50 bg-gradient-to-r from-slate-700/20 to-slate-800/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500/20 to-rose-600/20 flex items-center justify-center border border-red-500/30">
                <span className="text-lg">❌</span>
              </div>
              <div>
                <div className="font-mono text-xs font-bold tracking-wider uppercase text-slate-400">
                  Reporte de Ausencias
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  Control de faltas y justificaciones
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-slate-500">
                {datosFiltrados.length} de {datosAusencias.length} registros
              </span>
              <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-slate-700/40 to-slate-800/40 sticky top-0 z-10 border-b border-slate-600/50">
                <th className="px-6 py-3 text-left font-mono text-xs font-bold tracking-wider uppercase text-slate-300 cursor-pointer hover:text-white transition-all duration-200 hover:bg-slate-700/30">
                  <div className="flex items-center gap-2">
                    EMPLEADO
                    <span className="text-slate-400">↕</span>
                  </div>
                </th>
                <th className="px-6 py-3 text-left font-mono text-xs font-bold tracking-wider uppercase text-slate-300">
                  ID
                </th>
                <th className="px-6 py-3 text-left font-mono text-xs font-bold tracking-wider uppercase text-slate-300">
                  ORGANIZACIÓN
                </th>
                <th className="px-6 py-3 text-left font-mono text-xs font-bold tracking-wider uppercase text-slate-300 cursor-pointer hover:text-white transition-all duration-200 hover:bg-slate-700/30">
                  <div className="flex items-center gap-2">
                    FECHA
                    <span className="text-slate-400">↕</span>
                  </div>
                </th>
                <th className="px-6 py-3 text-left font-mono text-xs font-bold tracking-wider uppercase text-slate-300">
                  MOTIVO
                </th>
                <th className="px-6 py-3 text-left font-mono text-xs font-bold tracking-wider uppercase text-slate-300 cursor-pointer hover:text-white transition-all duration-200 hover:bg-slate-700/30">
                  <div className="flex items-center gap-2">
                    ESTADO
                    <span className="text-slate-400">↕</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((empleado) => (
                <tr 
                  key={empleado.id} 
                  className="border-b border-slate-700/20 hover:bg-gradient-to-r hover:from-slate-700/10 hover:to-slate-800/10 transition-all duration-200 group cursor-pointer"
                  onClick={() => handleRowClick(empleado)}
                >
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center text-xs font-bold text-slate-300 group-hover:from-red-600 group-hover:to-red-700 transition-all duration-200">
                        {empleado.nombre.charAt(0).toUpperCase()}
                      </div>
                      <div className="text-sm font-semibold text-slate-200">
                        {empleado.nombre}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <div className="inline-flex items-center px-2 py-1 bg-slate-700/30 border border-slate-600/40 rounded-lg">
                      <span className="text-sm font-mono text-slate-300">
                        {empleado.id}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <div className="max-w-xs">
                      <div className="inline-flex items-center gap-1 px-2 py-1 bg-slate-700/30 border border-slate-600/40 rounded-lg">
                        <span className="text-xs text-slate-300 font-medium">{empleado.organizacion.split(' > ')[1] || ''}</span>
                        <span className="text-slate-500 text-xs">•</span>
                        <span className="text-xs text-slate-400">{empleado.organizacion.split(' > ')[2] || ''}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                      <span className="w-1.5 h-1.5 bg-amber-400 rounded-full"></span>
                      <span className="text-sm font-mono text-amber-300 font-medium">
                        {empleado.fecha}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-600/10 border border-slate-600/20 rounded-lg">
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full"></span>
                      <span className="text-sm font-medium text-slate-300">
                        {empleado.motivo}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <div className="relative">
                      {empleado.justificada ? (
                        <div className="group relative inline-flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-emerald-500/10 to-emerald-600/10 border border-emerald-500/30 rounded-xl cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/20">
                          <div className="flex items-center gap-2">
                            <div className="w-5 h-5 bg-emerald-400 rounded-full flex items-center justify-center">
                              <span className="text-white text-xs font-bold">✓</span>
                            </div>
                            <span className="text-xs font-bold text-emerald-300">Justificada</span>
                          </div>
                          <div className="absolute inset-0 bg-emerald-400 rounded-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                        </div>
                      ) : (
                        <div className="group relative inline-flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-red-500/10 to-rose-600/10 border border-red-500/30 rounded-xl cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-500/20">
                          <div className="flex items-center gap-2">
                            <div className="w-5 h-5 bg-red-400 rounded-full flex items-center justify-center">
                              <span className="text-white text-xs font-bold">✗</span>
                            </div>
                            <span className="text-xs font-bold text-red-300">Sin Justificar</span>
                          </div>
                          <div className="absolute inset-0 bg-red-400 rounded-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Paginación */}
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
        recordType="ausencias"
      />
    </div>
  );
};

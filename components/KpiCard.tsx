"use client";

import React from 'react';
import { Users, UserCheck, UserX, Clock, Percent, TrendingUp, TrendingDown } from 'lucide-react';
import { KpiCardProps as IKpiCardProps, KpiColorType } from '../types/index';

interface KpiCardProps extends IKpiCardProps {
  id?: string | number;
  title: string;
  value: string | number;
  variation: number;
  colorType?: KpiColorType;
  subtitle?: string;
  loading?: boolean;
  realData?: {
    currentValue: number;
    previousValue: number;
    trend: 'up' | 'down' | 'stable';
    percentageChange: number;
  };
}

export const KpiCard = ({ 
  title, 
  value, 
  variation,
  colorType,
  subtitle,
  loading,
  realData
}: KpiCardProps) => {
  
  // Usar datos reales si están disponibles
  const currentValue = realData?.currentValue || (typeof value === 'number' ? value : parseFloat(value.toString()) || 0);
  const previousValue = realData?.previousValue || 0;
  const trend = realData?.trend || (variation > 0 ? 'up' : variation < 0 ? 'down' : 'stable');
  const percentageChange = realData?.percentageChange || variation;
  
  const isPositive = trend === 'up';
  const isNeutral = trend === 'stable';
  
  const getIconForTitle = (title: string) => {
    if (title.toLowerCase().includes('total') || title.toLowerCase().includes('employees')) return Users;
    if (title.toLowerCase().includes('normal')) return UserCheck;
    if (title.toLowerCase().includes('absent')) return UserX;
    if (title.toLowerCase().includes('late')) return Clock;
    if (title.toLowerCase().includes('presence') || title.toLowerCase().includes('%')) return Percent;
    return Users;
  };

  const IconComponent = getIconForTitle(title);

  // Sistema de temas con mejor visibilidad en fondo oscuro
  const getCardTheme = () => {
    const titleLower = title.toLowerCase();
    
    if (titleLower.includes('total') || titleLower.includes('employees')) {
      return {
        bg: 'bg-gradient-to-br from-emerald-500/15 to-emerald-600/10',
        border: 'border-emerald-500/40',
        iconBg: 'bg-emerald-500/25',
        iconBorder: 'border-emerald-400/50',
        iconColor: 'text-emerald-200',
        valueBg: 'from-emerald-500/20 to-emerald-600/15',
        trendColor: 'text-emerald-300',
        trendBg: 'bg-emerald-500/20',
        hoverBorder: 'hover:border-emerald-400/60',
        hoverGlow: 'hover:shadow-emerald-500/25'
      };
    } else if (titleLower.includes('normal')) {
      return {
        bg: 'bg-gradient-to-br from-blue-500/15 to-blue-600/10',
        border: 'border-blue-500/40',
        iconBg: 'bg-blue-500/25',
        iconBorder: 'border-blue-400/50',
        iconColor: 'text-blue-200',
        valueBg: 'from-blue-500/20 to-blue-600/15',
        trendColor: 'text-blue-300',
        trendBg: 'bg-blue-500/20',
        hoverBorder: 'hover:border-blue-400/60',
        hoverGlow: 'hover:shadow-blue-500/25'
      };
    } else if (titleLower.includes('absent')) {
      return {
        bg: 'bg-gradient-to-br from-rose-500/15 to-rose-600/10',
        border: 'border-rose-500/40',
        iconBg: 'bg-rose-500/25',
        iconBorder: 'border-rose-400/50',
        iconColor: 'text-rose-200',
        valueBg: 'from-rose-500/20 to-rose-600/15',
        trendColor: 'text-rose-300',
        trendBg: 'bg-rose-500/20',
        hoverBorder: 'hover:border-rose-400/60',
        hoverGlow: 'hover:shadow-rose-500/25'
      };
    } else if (titleLower.includes('late')) {
      return {
        bg: 'bg-gradient-to-br from-amber-500/15 to-amber-600/10',
        border: 'border-amber-500/40',
        iconBg: 'bg-amber-500/25',
        iconBorder: 'border-amber-400/50',
        iconColor: 'text-amber-200',
        valueBg: 'from-amber-500/20 to-amber-600/15',
        trendColor: 'text-amber-300',
        trendBg: 'bg-amber-500/20',
        hoverBorder: 'hover:border-amber-400/60',
        hoverGlow: 'hover:shadow-amber-500/25'
      };
    } else if (titleLower.includes('presence') || titleLower.includes('%')) {
      return {
        bg: 'bg-gradient-to-br from-purple-500/15 to-purple-600/10',
        border: 'border-purple-500/40',
        iconBg: 'bg-purple-500/25',
        iconBorder: 'border-purple-400/50',
        iconColor: 'text-purple-200',
        valueBg: 'from-purple-500/20 to-purple-600/15',
        trendColor: 'text-purple-300',
        trendBg: 'bg-purple-500/20',
        hoverBorder: 'hover:border-purple-400/60',
        hoverGlow: 'hover:shadow-purple-500/25'
      };
    } else {
      return {
        bg: 'bg-gradient-to-br from-slate-500/15 to-slate-600/10',
        border: 'border-slate-500/40',
        iconBg: 'bg-slate-500/25',
        iconBorder: 'border-slate-400/50',
        iconColor: 'text-slate-200',
        valueBg: 'from-slate-500/20 to-slate-600/15',
        trendColor: 'text-slate-300',
        trendBg: 'bg-slate-500/20',
        hoverBorder: 'hover:border-slate-400/60',
        hoverGlow: 'hover:shadow-slate-500/25'
      };
    }
  };

  const theme = getCardTheme();

  // Formateo inteligente de valores
  const formatValue = (val: number) => {
    if (val >= 1000000) {
      return (val / 1000000).toFixed(1) + 'M';
    } else if (val >= 1000) {
      return (val / 1000).toFixed(1) + 'K';
    }
    return val.toString();
  };

  if (loading) {
    return (
      <div className={`
        group relative ${theme.bg} ${theme.border} rounded-2xl 
        backdrop-blur-sm transition-all duration-300 
        ${theme.hoverBorder} ${theme.hoverGlow}
      `}>
        <div className="p-5">
          <div className="animate-pulse">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-slate-700/40 rounded-xl"></div>
              <div className="w-12 h-6 bg-slate-700/40 rounded-lg"></div>
            </div>
            <div className="h-4 bg-slate-700/40 rounded-lg w-24 mb-2"></div>
            <div className="h-8 bg-slate-700/40 rounded-lg w-28"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`
      group relative ${theme.bg} ${theme.border} rounded-2xl 
      backdrop-blur-sm transition-all duration-300 
      hover:scale-[1.01] hover:shadow-lg
      ${theme.hoverBorder} ${theme.hoverGlow}
    `}>
      <div className="p-5">
        {/* Header compacto */}
        <div className="flex items-center justify-between mb-3">
          {/* Icono minimalista */}
          <div className={`
            w-10 h-10 rounded-xl ${theme.iconBg} ${theme.iconBorder} 
            flex items-center justify-center transition-all duration-300 
            group-hover:scale-105
          `}>
            <IconComponent className={`w-5 h-5 ${theme.iconColor}`} />
          </div>
          
          {/* Badge de tendencia compacto */}
          {!isNeutral && (
            <div className={`
              inline-flex items-center gap-1.5 px-2.5 py-1 
              ${theme.trendBg} rounded-lg border border-current/20
              transition-all duration-300 hover:scale-105
            `}>
              <div className={`w-1.5 h-1.5 ${theme.trendColor} rounded-full`}></div>
              <span className={`text-xs font-bold ${theme.trendColor}`}>
                {isPositive ? '+' : ''}{percentageChange}%
              </span>
            </div>
          )}
        </div>

        {/* Contenido principal compacto */}
        <div className="space-y-2">
          {/* Título */}
          <div className="font-mono text-xs font-semibold text-slate-400 uppercase tracking-wider">
            {title}
          </div>
          
          {/* Valor con fondo sutil */}
          <div className={`
            relative inline-block px-3 py-1.5 rounded-lg 
            bg-gradient-to-r ${theme.valueBg}
          `}>
            <span className="text-2xl font-black text-white">
              {formatValue(currentValue)}
            </span>
          </div>
          
          {/* Subtítulo si existe */}
          {subtitle && (
            <div className="text-xs text-slate-500 font-medium">
              {subtitle}
            </div>
          )}
          
          {/* Indicador de tendencia */}
          {!isNeutral && (
            <div className={`
              flex items-center gap-1.5 text-xs font-medium
              ${theme.trendColor}
            `}>
              {isPositive ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              <span className="font-mono">
                {Math.abs(percentageChange)}% vs anterior
              </span>
            </div>
          )}
        </div>
        
        {/* Comparación compacta solo si hay datos reales */}
        {realData && (
          <div className="mt-3 pt-3 border-t border-slate-700/30">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1">
                <span className="text-slate-500">Act:</span>
                <span className="font-bold text-white">{formatValue(currentValue)}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-slate-500">Ant:</span>
                <span className="font-bold text-white">{formatValue(previousValue)}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
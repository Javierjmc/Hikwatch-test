"use client";

import React from 'react';
import { 
  BarChart3, 
  CreditCard, 
  Clock, 
  Timer, 
  XCircle,
  Activity
} from 'lucide-react';

export type TabType = 'resumen' | 'tarjeta' | 'horas' | 'tarde' | 'ausencias';

interface TabNavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

interface TabConfig {
  id: TabType;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

const TABS: TabConfig[] = [
  { 
    id: 'resumen', 
    label: 'Resumen', 
    icon: BarChart3,
    color: 'blue'
  },
  { 
    id: 'tarjeta', 
    label: 'Tarjeta de Tiempo', 
    icon: CreditCard,
    color: 'emerald'
  },
  { 
    id: 'horas', 
    label: 'Horas Trabajadas', 
    icon: Clock,
    color: 'amber'
  },
  { 
    id: 'tarde', 
    label: 'Llegadas Tardías', 
    icon: Timer,
    color: 'orange'
  },
  { 
    id: 'ausencias', 
    label: 'Ausencias', 
    icon: XCircle,
    color: 'red'
  },
];

export const TabNavigation: React.FC<TabNavigationProps> = ({ activeTab, onTabChange }) => {
  const handleTabClick = (tabId: TabType) => {
    console.log('Clic en tab:', tabId);
    onTabChange(tabId);
  };

  const getTabStyles = (isActive: boolean, color: string) => {
    if (isActive) {
      const colorClasses = {
        blue: 'text-blue-400 border-blue-400 bg-blue-900/40 shadow-lg shadow-blue-500/20',
        emerald: 'text-emerald-400 border-emerald-400 bg-emerald-900/40 shadow-lg shadow-emerald-500/20',
        amber: 'text-amber-400 border-amber-400 bg-amber-900/40 shadow-lg shadow-amber-500/20',
        orange: 'text-orange-400 border-orange-400 bg-orange-900/40 shadow-lg shadow-orange-500/20',
        red: 'text-red-400 border-red-400 bg-red-900/40 shadow-lg shadow-red-500/20',
      };
      return colorClasses[color as keyof typeof colorClasses];
    }
    return 'text-gray-400 border-transparent hover:text-gray-200 hover:bg-gray-800/30';
  };

  return (
    <div className="border-b border-gray-700 mb-8">
      <div className="flex overflow-x-auto gap-1">
        {TABS.map((tab) => {
          const IconComponent = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`
                flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all duration-300 whitespace-nowrap
                border-b-2 -mb-px rounded-t-lg
                ${getTabStyles(isActive, tab.color)}
              `}
            >
              <IconComponent className="w-4 h-4" />
              <span style={{ fontFamily: 'var(--font-space-mono)' }}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

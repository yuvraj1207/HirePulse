import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  BarChart3, 
  Settings, 
  LogOut 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Candidates', path: '/candidates', icon: Users },
  { name: 'Jobs', path: '/jobs', icon: Briefcase },
  { name: 'Analytics', path: '/analytics', icon: BarChart3 },
];

export default function Sidebar() {
  const location = useLocation();
  const { logout, user } = useAuth();

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 bg-surface-container-low flex flex-col p-6 gap-y-2 z-40 border-r border-outline-variant/10">
      <div className="mb-10 px-2">
        <h1 className="font-headline font-bold text-on-surface text-xl tracking-tight">Pipeline Velocity</h1>
        <p className="text-xs text-on-surface-variant font-medium mt-1">HR Intelligence</p>
      </div>
      
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 group",
                isActive 
                  ? "bg-surface-container-lowest text-primary shadow-sm font-semibold" 
                  : "text-on-surface-variant hover:bg-white/50 hover:translate-x-1"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive && "fill-primary/10")} />
              <span className="font-medium text-[0.875rem]">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="pt-6 border-t border-outline-variant/10 space-y-1">
        <Link
          to="/settings"
          className={cn(
            "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 group",
            location.pathname === '/settings'
              ? "bg-surface-container-lowest text-primary shadow-sm font-semibold"
              : "text-on-surface-variant hover:bg-white/50 hover:translate-x-1"
          )}
        >
          <Settings className="w-5 h-5" />
          <span className="font-medium text-[0.875rem]">Settings</span>
        </Link>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 text-error hover:bg-error-container/10 transition-all duration-300 rounded-lg group"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium text-[0.875rem]">Logout</span>
        </button>
      </div>

      <div className="mt-6 p-4 bg-primary-container/30 rounded-xl">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary font-bold text-xs">
            {user?.email[0].toUpperCase()}
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-bold text-on-primary-container truncate">{user?.email}</p>
            <p className="text-[10px] text-on-surface-variant">Administrator</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

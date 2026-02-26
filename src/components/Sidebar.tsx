import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  Stethoscope, 
  ClipboardCheck,
  Receipt, 
  CreditCard, 
  FlaskConical,
  Bell,
  BarChart3,
  Settings,
  ChevronLeft,
  Building2,
  Menu,
  X,
  FileText
} from 'lucide-react';
import { useState, useEffect } from 'react';
import Gelnns from '../imports/Gelnns1';

interface SidebarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
}

export default function Sidebar({ currentView, onNavigate, isMobileMenuOpen, setIsMobileMenuOpen }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'patients', label: 'Patients', icon: Users },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'doctors', label: 'Doctors', icon: Stethoscope },
    { id: 'cases', label: 'Case Management', icon: FileText },
    { id: 'checkin', label: 'Check-In & Queue', icon: ClipboardCheck },
    { id: 'billing', label: 'Bills & Payments', icon: Receipt },
    { id: 'lab', label: 'Lab Coordination', icon: FlaskConical },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  // Close mobile menu on window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [setIsMobileMenuOpen]);

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-[#E0773B] text-white p-3 rounded-lg shadow-lg hover:bg-[#c96632] transition-colors"
        aria-label="Toggle menu"
      >
        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Overlay for mobile */}
      {isMobileMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div 
        className={`
          bg-white border-r border-[#e5e7eb] flex flex-col h-screen transition-all duration-300 z-40
          fixed lg:sticky top-0
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          ${collapsed ? 'w-20' : 'w-64'}
        `}
      >
        {/* Logo/Header */}
        <div className="p-4 md:p-6 flex items-center justify-between border-b border-[#e5e7eb]">
          {!collapsed && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 relative">
                <Gelnns />
              </div>
              <div>
                <h2 className="text-[#101828] font-semibold">Glenns Medical</h2>
                <p className="text-xs text-[#E0773B]">Receptionist Portal</p>
              </div>
            </div>
          )}
          {collapsed && (
            <div className="w-8 h-8 relative mx-auto">
              <Gelnns />
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className={`hidden lg:block p-2 rounded-lg transition-colors bg-[#f9fafb] hover:bg-[#e5e7eb] text-[#101828] ${
              collapsed ? 'mx-auto' : ''
            }`}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <ChevronLeft className={`w-5 h-5 transition-transform ${collapsed ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-3 md:p-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-3 md:px-4 py-2.5 md:py-3 rounded-lg transition-all ${
                  isActive 
                    ? 'bg-[#E0773B] text-white shadow-sm' 
                    : 'text-[#4a5565] hover:bg-[#f9fafb] hover:text-[#101828]'
                }`}
                title={collapsed ? item.label : undefined}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </button>
            );
          })}
        </nav>
      </div>
    </>
  );
}
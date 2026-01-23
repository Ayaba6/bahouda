import { LayoutDashboard, Users, Package, LogOut, GraduationCap, ShieldCheck, Settings } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import LogoBadouha from '../assets/logo.jpg'; 

export default function Sidebar({ userRole }) {
  const location = useLocation();

  const handleSignOut = () => {
    if (window.confirm("Voulez-vous vous déconnecter ?")) {
      localStorage.removeItem('agro_session');
      localStorage.removeItem('agro_role');
      window.location.href = '/login';
    }
  };

  const menuItems = [
    { title: 'Dashboard', icon: <LayoutDashboard size={18} />, path: '/', roles: ['admin', 'gestionnaire', 'caissiere', 'commerciale'] },
    { title: 'Formations', icon: <GraduationCap size={18} />, path: '/cohortes', roles: ['admin'] },
    { title: 'Apprenants', icon: <Users size={18} />, path: '/students', roles: ['admin', 'gestionnaire'] },
    { title: 'Incubation', icon: <RocketIcon />, path: '/incubation', roles: ['admin', 'gestionnaire'] },
    { title: 'Stock', icon: <Package size={18} />, path: '/inventory', roles: ['admin', 'gestionnaire'] },
    { title: 'Utilisateurs', icon: <ShieldCheck size={18} />, path: '/users', roles: ['admin'] },
    { title: 'Paramètres', icon: <Settings size={18} />, path: '/settings', roles: ['admin'] },
  ];

  const currentRole = userRole?.toLowerCase() || 'admin';
  const filteredMenu = menuItems.filter(item => item.roles.includes(currentRole));

  return (
    <div className="h-screen w-64 bg-white border-r border-slate-100 flex flex-col fixed left-0 top-0 z-50 font-sans">
      
      {/* Section Logo - Pure et centrée */}
      <div className="p-8 flex items-center justify-center border-b border-slate-50">
        <img 
          src={LogoBadouha} 
          alt="Badouha Agro Business" 
          className="h-24 w-auto object-contain transition-transform hover:scale-105 duration-300" 
        />
      </div>
      
      {/* Navigation */}
      <nav className="flex-1 px-3 mt-6 space-y-1 overflow-y-auto">
        {filteredMenu.map((item, index) => {
          const isActive = location.pathname === item.path;
          return (
            <Link 
              key={index}
              to={item.path}
              className={`group flex items-center space-x-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${
                isActive 
                ? 'bg-[#0e8345] text-white shadow-md shadow-green-100 font-bold' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <span className={`${isActive ? 'text-white' : 'text-slate-400 group-hover:text-[#0e8345]'} transition-colors`}>
                {item.icon}
              </span>
              <span className="text-[13px] tracking-tight">{item.title}</span>
            </Link>
          );
        })}
      </nav>

      {/* Profile & Logout */}
      <div className="p-3 mt-auto border-t border-slate-50 bg-slate-50/30">
        <div className="bg-white border border-slate-100 rounded-xl p-3 mb-2 flex items-center gap-3 shadow-sm">
          <div className="h-8 w-8 bg-green-50 rounded-lg flex items-center justify-center text-[#0e8345] font-black text-xs border border-green-100 shrink-0">
            {currentRole.charAt(0).toUpperCase()}
          </div>
          <div className="overflow-hidden">
            <p className="text-[11px] font-bold text-slate-800 truncate tracking-tight uppercase">COMPAORE Romaric</p>
            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">{currentRole}</p>
          </div>
        </div>

        <button 
          onClick={handleSignOut}
          className="w-full flex items-center justify-center space-x-2 py-2 rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-500 transition-all font-bold text-[10px] uppercase tracking-widest"
        >
          <LogOut size={14} />
          <span>Déconnexion</span>
        </button>
      </div>
    </div>
  );
}

const RocketIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-5c1.62-2.2 5-3 5-3"/><path d="M12 15v5s3.03-.55 5-2c2.2-1.62 3-5 3-5"/></svg>
);
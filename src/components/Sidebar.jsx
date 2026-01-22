import { LayoutDashboard, Users, Sprout, Package, LogOut, GraduationCap, ShieldCheck } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { Link, useLocation } from 'react-router-dom';

export default function Sidebar({ userRole }) {
  const location = useLocation();

  const handleSignOut = () => supabase.auth.signOut();

  // On définit les menus
  const menuItems = [
    { title: 'Tableau de bord', icon: <LayoutDashboard size={20} />, path: '/', roles: ['admin', 'gestionnaire', 'caissiere', 'commerciale'] },
    { title: 'Cohortes', icon: <GraduationCap size={20} />, path: '/cohortes', roles: ['admin'] },
    { title: 'Apprenants (VDP)', icon: <Users size={20} />, path: '/students', roles: ['admin', 'gestionnaire'] },
    { title: 'Cultures Hors-sol', icon: <Sprout size={20} />, path: '/crops', roles: ['admin', 'gestionnaire'] },
    { title: 'Stocks', icon: <Package size={20} />, path: '/inventory', roles: ['admin', 'gestionnaire'] },
    { title: 'Utilisateurs', icon: <ShieldCheck size={20} />, path: '/users', roles: ['admin'] },
  ];

  // SÉCURITÉ : Si userRole n'est pas encore chargé, on peut soit ne rien afficher, 
  // soit afficher un message, soit forcer un rôle par défaut pour le test.
  // Ici, on normalise en minuscules pour éviter les erreurs de frappe.
  const currentRole = userRole?.toLowerCase() || 'gestionnaire';

  const filteredMenu = menuItems.filter(item => item.roles.includes(currentRole));

  return (
    <div className="h-screen w-64 bg-agro-green text-white flex flex-col fixed left-0 top-0 shadow-xl z-50">
      <div className="p-6 border-b border-white/10">
        <h1 className="text-xl font-bold tracking-wider uppercase">Badouha Agro</h1>
        <p className="text-xs opacity-70 italic">Gestion d'Incubation</p>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {/* Si filteredMenu est vide, on affiche au moins le Dashboard par défaut */}
        {filteredMenu.length > 0 ? (
          filteredMenu.map((item, index) => {
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={index}
                to={item.path}
                className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-all ${
                  isActive 
                  ? 'bg-white/20 border-r-4 border-agro-gold font-bold text-white' 
                  : 'hover:bg-white/10 text-white/80 hover:text-white'
                }`}
              >
                <span className={isActive ? "text-agro-gold" : ""}>{item.icon}</span>
                <span className="text-sm">{item.title}</span>
              </Link>
            );
          })
        ) : (
          <p className="text-xs text-center opacity-50 py-10">Chargement du menu...</p>
        )}
      </nav>

      <div className="p-4 border-t border-white/10 bg-black/10">
        <div className="mb-4 px-3">
          <p className="text-[10px] uppercase font-bold opacity-40">Session active</p>
          <p className="text-xs font-bold text-agro-gold uppercase tracking-widest">
            {currentRole}
          </p>
        </div>
        <button 
          onClick={handleSignOut}
          className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-red-500/20 text-red-200 transition-colors"
        >
          <LogOut size={20} />
          <span className="font-medium text-sm">Déconnexion</span>
        </button>
      </div>
    </div>
  );
}
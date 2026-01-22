import { useEffect, useState } from 'react';
import { Package, ClipboardCheck, Sprout, AlertCircle, Plus } from 'lucide-react';
import { supabase } from '../../lib/supabaseClient';
import { Link } from 'react-router-dom';

export default function ManagerDashboard() {
  const [dailyStats, setDailyStats] = useState({
    stockAlerts: 0,
    harvestToday: 0,
    activeVDP: 0
  });

  useEffect(() => {
    fetchManagerStats();
  }, []);

  async function fetchManagerStats() {
    const { data: stocks } = await supabase.from('stocks').select('quantite, seuil_alerte');
    const alerts = stocks?.filter(s => s.quantite <= s.seuil_alerte).length || 0;

    // Simulation ou requête pour les récoltes du jour
    const today = new Date().toISOString().split('T')[0];
    const { data: harvests } = await supabase
      .from('suivi_cultures')
      .select('quantite')
      .eq('date_activite', today)
      .eq('activite', 'Récolte');
    
    const totalToday = harvests?.reduce((acc, curr) => acc + Number(curr.quantite), 0) || 0;

    setDailyStats({
      stockAlerts: alerts,
      harvestToday: totalToday,
      activeVDP: 0 // À lier plus tard au module de pointage
    });
  }

  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h2 className="text-2xl font-bold text-gray-800">Espace Gestionnaire</h2>
        <p className="text-agro-earth font-medium text-sm">Opérations courantes du centre</p>
      </div>

      {/* Actions Rapides */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link to="/inventory" className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl hover:border-agro-green transition-all shadow-sm group">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 text-orange-600 rounded-lg"><Package size={20}/></div>
            <span className="font-bold text-gray-700">Ajuster Stock</span>
          </div>
          <Plus size={18} className="text-gray-300 group-hover:text-agro-green" />
        </Link>
        
        <Link to="/crops" className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl hover:border-agro-green transition-all shadow-sm group">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 text-green-600 rounded-lg"><Sprout size={20}/></div>
            <span className="font-bold text-gray-700">Noter Récolte</span>
          </div>
          <Plus size={18} className="text-gray-300 group-hover:text-agro-green" />
        </Link>

        <Link to="/students" className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl hover:border-agro-green transition-all shadow-sm group">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg"><ClipboardCheck size={20}/></div>
            <span className="font-bold text-gray-700">Pointage VDP</span>
          </div>
          <Plus size={18} className="text-gray-300 group-hover:text-agro-green" />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monitoring des alertes */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-red-600">
            <AlertCircle size={20} /> Priorités Stocks
          </h3>
          {dailyStats.stockAlerts > 0 ? (
            <div className="p-4 bg-red-50 text-red-800 rounded-lg border border-red-100">
              Il y a <strong>{dailyStats.stockAlerts} articles</strong> en dessous du seuil critique. 
              Veuillez préparer les bons de commande.
            </div>
          ) : (
            <p className="text-gray-400 italic text-sm">Tous les stocks sont à jour.</p>
          )}
        </div>

        {/* Résumé de la production du jour */}
        <div className="bg-agro-green text-white p-6 rounded-2xl shadow-lg shadow-agro-green/20">
          <h3 className="text-lg font-bold mb-2">Production du jour</h3>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black">{dailyStats.harvestToday}</span>
            <span className="font-bold uppercase tracking-widest text-sm opacity-80">kg récoltés</span>
          </div>
          <p className="mt-4 text-xs opacity-70 italic border-t border-white/20 pt-2">
            Mise à jour en temps réel via le module Hors-sol
          </p>
        </div>
      </div>
    </div>
  );
}
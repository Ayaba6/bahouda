import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Sprout, GraduationCap, AlertTriangle, RefreshCw, ArrowRight, ShieldCheck } from 'lucide-react';
import { supabase } from '../../lib/supabaseClient';

const StatCard = ({ title, value, icon, color, link }) => (
  <Link to={link} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md hover:border-agro-green/30 transition-all group">
    <div className="flex items-center space-x-4">
      <div className={`p-3 rounded-lg ${color} text-white shadow-inner`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-500 font-medium">{title}</p>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
      </div>
    </div>
    <ArrowRight size={16} className="text-gray-300 group-hover:text-agro-green group-hover:translate-x-1 transition-all" />
  </Link>
);

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalVDP: 0,
    activeCohortes: 0,
    totalHarvest: 0,
    totalStaff: 0, // Nouveau: Statut équipe
    lowStock: 0,
    criticalItems: []
  });
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    setLoading(true);
    
    const [vdp, cohorte, harvest, stocks, staff] = await Promise.all([
      supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'incube'),
      supabase.from('cohortes').select('*', { count: 'exact', head: true }).eq('statut', 'en_cours'),
      supabase.from('suivi_cultures').select('quantite').eq('activite', 'Récolte'),
      supabase.from('stocks').select('nom_article, quantite, seuil_alerte'),
      supabase.from('profiles').select('*', { count: 'exact', head: true }).neq('role', 'incube') // On compte le staff
    ]);

    const totalKg = harvest.data?.reduce((acc, curr) => acc + Number(curr.quantite), 0) || 0;
    const criticals = stocks.data?.filter(item => item.quantite <= item.seuil_alerte) || [];

    setStats({
      totalVDP: vdp.count || 0,
      activeCohortes: cohorte.count || 0,
      totalHarvest: totalKg.toFixed(1),
      totalStaff: staff.count || 0,
      lowStock: criticals.length,
      criticalItems: criticals.slice(0, 3)
    });
    setLoading(false);
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Bonjour, Adja Badouha Sanogo</h2>
          <p className="text-gray-500 italic">"Gérer le présent, cultiver le futur."</p>
        </div>
        <button onClick={fetchDashboardData} className="p-2 text-gray-400 hover:text-agro-green transition-colors">
          <RefreshCw size={20} className={loading ? "animate-spin" : ""} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="VDP Formés" value={stats.totalVDP} icon={<Users size={24} />} color="bg-blue-600" link="/students" />
        <StatCard title="Staff Équipe" value={stats.totalStaff} icon={<ShieldCheck size={24} />} color="bg-indigo-600" link="/users" />
        <StatCard title="Récolte Totale" value={`${stats.totalHarvest} kg`} icon={<Sprout size={24} />} color="bg-emerald-500" link="/crops" />
        <StatCard title="Alertes Stocks" value={stats.lowStock} icon={<AlertTriangle size={24} />} color={stats.lowStock > 0 ? "bg-red-500" : "bg-gray-400"} link="/inventory" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-gradient-to-br from-agro-green to-green-700 p-8 rounded-2xl text-white shadow-lg relative overflow-hidden group">
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-4 italic">Impact Souveraineté Alimentaire</h3>
            <p className="opacity-90 leading-relaxed mb-6">
              Votre gestion permet actuellement l'encadrement de <strong>{stats.totalVDP} VDP Agricoles</strong> et une équipe de <strong>{stats.totalStaff} collaborateurs</strong>.
            </p>
            <div className="inline-block bg-white/20 backdrop-blur-md px-4 py-2 rounded-lg text-sm font-semibold uppercase">
              Phase Stratégique IP-P3A
            </div>
          </div>
          <Sprout className="absolute -right-8 -bottom-8 size-48 opacity-10" />
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
            <AlertTriangle size={18} className="text-red-500" /> Stocks Critiques
          </h3>
          <div className="space-y-3">
            {stats.criticalItems.length > 0 ? (
              stats.criticalItems.map((item, i) => (
                <div key={i} className="flex justify-between items-center p-3 bg-red-50 rounded-lg border border-red-100 text-sm font-medium">
                  <span className="text-red-700">{item.nom_article}</span>
                  <span className="bg-red-200 text-red-800 px-2 py-0.5 rounded">{item.quantite}</span>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-400 text-center py-4 italic">Stocks optimaux.</p>
            )}
            <Link to="/inventory" className="block text-center text-xs text-agro-green font-bold hover:underline">Voir tout</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
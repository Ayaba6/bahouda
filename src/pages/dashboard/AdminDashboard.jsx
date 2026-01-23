import { useEffect, useState } from 'react';
import { Users, GraduationCap, Package, Rocket, ChevronRight, BookOpen, Plus, Loader2 } from 'lucide-react';
import { supabase } from '../../lib/supabaseClient';

const StatCard = ({ title, value, subValue, icon, iconBg, iconColor, subColor }) => (
  <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col justify-between transition-all hover:shadow-md hover:border-slate-200">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">{title}</p>
        <h3 className="text-2xl font-black text-slate-800 tracking-tight">{value}</h3>
      </div>
      <div className={`p-2 rounded-lg ${iconBg} ${iconColor} flex items-center justify-center`}>
        {icon}
      </div>
    </div>
    <div className={`mt-3 flex items-center text-[10px] font-bold ${subColor}`}>
      {subValue}
    </div>
  </div>
);

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalVDP: 0,
    activeCohortes: 0,
    totalProjets: 0,
    lowStock: 0,
    criticalItems: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  async function fetchDashboardData() {
    setLoading(true);
    try {
      // 1. Compter les apprenants (role 'incube')
      const { count: vdpCount } = await supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'incube');
      
      // 2. Compter les cohortes
      const { count: cohorteCount } = await supabase.from('cohortes').select('*', { count: 'exact', head: true });

      // 3. Compter les projets d'incubation (si la table existe, sinon 0)
      const { count: projectCount } = await supabase.from('incubation').select('*', { count: 'exact', head: true });

      // 4. Récupérer les articles en alerte stock
      const { data: stockItems } = await supabase.from('inventory').select('*').lt('quantite', 5).limit(2);

      setStats({
        totalVDP: vdpCount || 0,
        activeCohortes: cohorteCount || 0,
        totalProjets: projectCount || 0,
        lowStock: stockItems?.length || 0,
        criticalItems: stockItems || []
      });
    } catch (error) {
      console.error("Erreur Dashboard:", error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return (
    <div className="h-96 flex flex-col items-center justify-center gap-4">
      <Loader2 className="animate-spin text-[#0e8345]" size={40} />
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Génération du rapport...</p>
    </div>
  );

  return (
    <div className="max-w-[1250px] mx-auto p-6 space-y-6 animate-in fade-in duration-700">
      
      {/* Header Compact */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight uppercase">Bonjour, COMPAORE 👋</h1>
          <p className="text-slate-400 text-[10px] font-bold mt-0.5 uppercase tracking-tighter">
            {new Date().toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <button className="bg-[#0e8345] hover:bg-[#0a6635] text-white px-4 py-2.5 rounded-xl font-bold text-[11px] uppercase tracking-wider flex items-center gap-2 transition-all shadow-sm">
          <Plus size={14} strokeWidth={3} />
          Nouvelle formation
        </button>
      </div>

      {/* Grille de Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Cohortes" value={stats.activeCohortes} 
          subValue="Cycles d'apprentissage" subColor="text-blue-600"
          icon={<GraduationCap size={18} />} iconBg="bg-blue-50" iconColor="text-blue-500"
        />
        <StatCard 
          title="Apprenants VDP" value={stats.totalVDP} 
          subValue="Inscrits au programme" subColor="text-[#0e8345]"
          icon={<Users size={18} />} iconBg="bg-green-50" iconColor="text-[#0e8345]"
        />
        <StatCard 
          title="Incubation" value={stats.totalProjets} 
          subValue="Projets suivis" subColor="text-purple-600"
          icon={<Rocket size={18} />} iconBg="bg-purple-50" iconColor="text-purple-500"
        />
        <StatCard 
          title="Alertes Stock" value={stats.lowStock} 
          subValue={stats.lowStock > 0 ? "Réapprovisionnement requis" : "Stock optimal"} 
          subColor={stats.lowStock > 0 ? "text-red-500" : "text-green-600"}
          icon={<Package size={18} />} iconBg="bg-red-50" iconColor="text-red-500"
        />
      </div>

      {/* Section Inférieure */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        
        {/* Formations Récentes */}
        <div className="lg:col-span-3 bg-white rounded-xl border border-slate-100 shadow-sm p-5">
          <div className="flex justify-between items-center mb-5">
            <h3 className="text-[11px] font-black text-slate-800 flex items-center gap-2 uppercase tracking-widest">
              <BookOpen size={16} className="text-blue-500" /> Formations récentes
            </h3>
            <button className="text-blue-600 text-[10px] font-bold flex items-center gap-0.5 hover:underline uppercase tracking-widest">
              Voir tout <ChevronRight size={12} />
            </button>
          </div>
          
          <div className="space-y-1">
            <FormationRow title="Aviculture Moderne (VDP G1)" date="Janv 2026" status="En cours" color="bg-green-50 text-green-700" />
            <FormationRow title="Maraîchage Durable" date="Févr 2026" status="Planifiée" color="bg-blue-50 text-blue-700" />
            <FormationRow title="Pisciculture Intensive" date="Janv 2026" status="En cours" color="bg-green-50 text-green-700" />
          </div>
        </div>

        {/* Alertes Stock Rapides */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-100 shadow-sm p-5">
          <div className="flex justify-between items-center mb-5">
            <h3 className="text-[11px] font-black text-slate-800 flex items-center gap-2 uppercase tracking-widest">
              <span className="text-orange-500">⚠️</span> Besoins urgents
            </h3>
            <button className="text-blue-600 text-[10px] font-bold hover:underline uppercase tracking-widest">Stocks</button>
          </div>
          <div className="space-y-4">
            {stats.criticalItems.length > 0 ? stats.criticalItems.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center border-b border-slate-50 pb-2">
                <div>
                  <p className="text-xs font-bold text-slate-800">{item.nom_article}</p>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tighter">{item.categorie}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-red-500">{item.quantite}</p>
                  <p className="text-[8px] text-slate-300 font-bold">STOCK BAS</p>
                </div>
              </div>
            )) : (
              <p className="text-center text-[10px] text-slate-400 font-bold py-10 uppercase tracking-widest">Tout est en ordre ✅</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const FormationRow = ({ title, date, status, color }) => (
  <div className="flex justify-between items-center py-3 px-2 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer group border-b border-slate-50 last:border-0">
    <div>
      <p className="font-bold text-slate-800 text-xs group-hover:text-[#0e8345] transition-colors uppercase tracking-tight">{title}</p>
      <div className="flex items-center gap-3 mt-1">
        <span className="text-[9px] text-slate-400 font-bold flex items-center gap-1 uppercase tracking-tighter">📅 {date}</span>
        <span className="text-[9px] text-slate-400 font-bold flex items-center gap-1 uppercase tracking-tighter">⏱️ 120H</span>
      </div>
    </div>
    <span className={`text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-tighter ${color}`}>
      {status}
    </span>
  </div>
);
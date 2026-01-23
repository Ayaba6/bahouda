import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { Rocket, Plus, Search, Filter, ArrowUpRight, Loader2, X, Briefcase, Calendar } from 'lucide-react';

export default function Incubation() {
  const [projets, setProjets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [newProjet, setNewProjet] = useState({ 
    nom_projet: '', 
    porteur: '', 
    secteur: 'Aviculture', 
    statut: 'Idée',
    date_lancement: '' 
  });

  useEffect(() => {
    fetchProjets();
  }, []);

  async function fetchProjets() {
    setLoading(true);
    // Simulation de données ou appel Supabase si ta table existe
    const { data, error } = await supabase
      .from('incubation')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error) setProjets(data || []);
    setLoading(false);
  }

  const filteredProjets = projets.filter(p => 
    p.nom_projet.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.porteur.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-[1200px] mx-auto space-y-6 animate-in fade-in duration-500">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 tracking-tight uppercase">PROJETS D'INCUBATION</h2>
          <p className="text-slate-400 text-xs font-medium mt-0.5">Accompagnement des entreprises agro-pastorales</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-[#0e8345] text-white px-4 py-2.5 rounded-xl flex items-center gap-2 font-bold text-xs shadow-sm hover:bg-[#0a6635] transition-all"
        >
          {showForm ? <X size={16} /> : <><Plus size={16} strokeWidth={3} /> NOUVEAU PROJET</>}
        </button>
      </div>

      {/* Stats Rapides - Style Image bah1.PNG */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase">En cours d'incubation</p>
          <h3 className="text-2xl font-black text-slate-800">12</h3>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Projets Financés</p>
          <h3 className="text-2xl font-black text-blue-600">5</h3>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Taux de succès</p>
          <h3 className="text-2xl font-black text-[#0e8345]">85%</h3>
        </div>
      </div>

      {/* Barre de recherche et filtres */}
      <div className="flex gap-4 items-center bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
          <input 
            type="text" placeholder="Rechercher un projet ou un porteur..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg text-xs outline-none focus:ring-2 focus:ring-green-500/10"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select className="text-[11px] bg-slate-50 border-none rounded-lg px-3 py-2 outline-none font-bold text-slate-600 cursor-pointer">
          <option>Tous les statuts</option>
          <option>Idée</option>
          <option>Lancement</option>
          <option>Croissance</option>
        </select>
      </div>

      {/* Liste des Projets - Grille de Cartes */}
      {loading ? (
        <div className="p-20 text-center"><Loader2 className="animate-spin mx-auto text-green-600" /></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredProjets.map((projet) => (
            <div key={projet.id} className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm hover:border-green-200 transition-all group">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                    <Rocket size={18} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 uppercase tracking-tight group-hover:text-[#0e8345] transition-colors">
                      {projet.nom_projet}
                    </h4>
                    <p className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
                      <Briefcase size={10} /> {projet.porteur}
                    </p>
                  </div>
                </div>
                <span className={`text-[9px] font-black px-2 py-0.5 rounded uppercase ${
                  projet.statut === 'Idée' ? 'bg-orange-50 text-orange-600' : 'bg-green-50 text-green-600'
                }`}>
                  {projet.statut}
                </span>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-50 pt-4">
                <div className="flex items-center gap-4">
                  <div className="text-center border-r border-slate-100 pr-4">
                    <p className="text-[8px] font-bold text-slate-300 uppercase">Secteur</p>
                    <p className="text-[11px] font-bold text-slate-600">{projet.secteur}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[8px] font-bold text-slate-300 uppercase">Lancement</p>
                    <p className="text-[11px] font-bold text-slate-600 flex items-center gap-1">
                      <Calendar size={10} /> {projet.date_lancement || 'À venir'}
                    </p>
                  </div>
                </div>
                <button className="p-1.5 bg-slate-50 text-slate-400 rounded-lg hover:bg-[#0e8345] hover:text-white transition-all">
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { GraduationCap, Plus, Calendar, BookOpen, Trash2, Loader2, X } from 'lucide-react';

export default function Cohortes() {
  const [cohortes, setCohortes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [newCohorte, setNewCohorte] = useState({ name: '', specialty: 'Aviculture', start_date: '', end_date: '' });

  useEffect(() => { fetchCohortes(); }, []);

  async function fetchCohortes() {
    const { data, error } = await supabase
      .from('cohortes')
      .select(`
        *,
        profiles!cohorte_id (count)
      `)
      .order('created_at', { ascending: false });

    if (error) {
      console.error("Erreur chargement cohortes:", error.message);
    } else {
      const formattedData = data.map(c => ({
        ...c,
        student_count: c.profiles?.[0]?.count || 0
      }));
      setCohortes(formattedData);
    }
  }

  const handleCreate = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.from('cohortes').insert([newCohorte]);
    
    if (error) alert(error.message);
    else {
      setShowForm(false);
      setNewCohorte({ name: '', specialty: 'Aviculture', start_date: '', end_date: '' });
      fetchCohortes();
    }
    setLoading(false);
  };

  async function handleDelete(id) {
    if (window.confirm("Supprimer cette cohorte ?")) {
      await supabase.from('cohortes').delete().eq('id', id);
      fetchCohortes();
    }
  }

  return (
    <div className="max-w-[1100px] mx-auto space-y-6 animate-in fade-in duration-500">
      
      {/* Header Compact */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">PROMOTIONS & COHORTES</h2>
          <p className="text-slate-400 text-xs font-medium mt-0.5">Gestion des cycles d'incubation</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-[#0e8345] text-white px-4 py-2.5 rounded-xl flex items-center gap-2 font-bold text-xs shadow-sm hover:bg-[#0a6635] transition-all"
        >
          {showForm ? <X size={16} /> : <><Plus size={16} strokeWidth={3} /> NOUVELLE COHORTE</>}
        </button>
      </div>

      {/* Formulaire d'ajout Affiné */}
      {showForm && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 animate-in slide-in-from-top-2">
          <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 ml-1 uppercase">Nom de la cohorte</label>
              <input 
                type="text" required placeholder="ex: Volaille G1" 
                className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-lg text-sm outline-none focus:ring-2 focus:ring-green-500/20"
                value={newCohorte.name} onChange={e => setNewCohorte({...newCohorte, name: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 ml-1 uppercase">Spécialité</label>
              <select 
                className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-lg text-sm outline-none cursor-pointer"
                value={newCohorte.specialty} onChange={e => setNewCohorte({...newCohorte, specialty: e.target.value})}
              >
                <option value="Aviculture">Aviculture (Volaille)</option>
                <option value="Maraichage">Maraîchage</option>
                <option value="Pisciculture">Pisciculture (Poisson)</option>
                <option value="Transformation">Transformation Agro</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 ml-1 uppercase">Date de début</label>
              <input type="date" className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-lg text-sm" value={newCohorte.start_date} onChange={e => setNewCohorte({...newCohorte, start_date: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 ml-1 uppercase">Date de fin prévue</label>
              <input type="date" className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-lg text-sm" value={newCohorte.end_date} onChange={e => setNewCohorte({...newCohorte, end_date: e.target.value})} />
            </div>
            <button disabled={loading} className="md:col-span-2 py-3 bg-[#0e8345] text-white rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-[#0a6635] transition-all shadow-sm">
              {loading ? <Loader2 className="animate-spin mx-auto" size={18} /> : "CONFIRMER LE LANCEMENT"}
            </button>
          </form>
        </div>
      )}

      {/* Liste des cohortes - Cartes compactes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {cohortes.map(c => (
          <div key={c.id} className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm relative group hover:border-green-100 transition-all">
            <div className="flex justify-between items-start mb-3">
              <div className="p-2 bg-green-50 text-[#0e8345] rounded-lg">
                <GraduationCap size={20} />
              </div>
              <button onClick={() => handleDelete(c.id)} className="text-slate-200 hover:text-red-500 transition-colors">
                <Trash2 size={16} />
              </button>
            </div>
            
            <h3 className="text-base font-bold text-slate-800 mb-1">{c.name}</h3>
            <span className="text-[9px] font-extrabold bg-blue-50 text-blue-600 px-2 py-0.5 rounded uppercase tracking-wider">
              {c.specialty}
            </span>
            
            <div className="mt-6 pt-3 border-t border-slate-50 flex items-center justify-between text-slate-400 text-[10px] font-bold uppercase tracking-tight">
              <div className="flex items-center gap-1.5">
                <Calendar size={13} className="text-[#0e8345]" /> 
                {c.start_date ? new Date(c.start_date).toLocaleDateString() : 'TBD'}
              </div>
              <div className={`flex items-center gap-1.5 ${c.student_count > 0 ? 'text-green-600' : 'text-slate-300'}`}>
                <BookOpen size={13} /> 
                {c.student_count} apprenant{c.student_count > 1 ? 's' : ''}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
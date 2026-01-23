import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { UserPlus, Search, GraduationCap, X, Loader2, Phone } from 'lucide-react';

export default function Students() {
  const [students, setStudents] = useState([]);
  const [cohortes, setCohortes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [filterCohorte, setFilterCohorte] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [newStudent, setNewStudent] = useState({ full_name: '', telephone: '', cohorte_id: '' });

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);
    try {
      const { data: coData } = await supabase.from('cohortes').select('*');
      const cohortesList = coData || [];
      setCohortes(cohortesList);

      const { data: stData, error: stError } = await supabase
        .from('profiles')
        .select('*')
        .eq('role', 'incube')
        .order('full_name');

      if (stError) throw stError;

      const enrichedStudents = (stData || []).map(student => {
        const cohorteFound = cohortesList.find(c => c.id === student.cohorte_id);
        return {
          ...student,
          cohortes: cohorteFound ? { name: cohorteFound.name } : null
        };
      });

      setStudents(enrichedStudents);
    } catch (error) {
      console.error("Erreur de récupération:", error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleAddStudent(e) {
    e.preventDefault();
    try {
      const { error } = await supabase.from('profiles').insert([
        { 
          full_name: newStudent.full_name, 
          telephone: newStudent.telephone, 
          cohorte_id: newStudent.cohorte_id,
          role: 'incube' 
        }
      ]);

      if (error) throw error;

      setShowForm(false);
      setNewStudent({ full_name: '', telephone: '', cohorte_id: '' });
      fetchData();
    } catch (error) {
      alert("Erreur lors de l'inscription : " + error.message);
    }
  }

  const filteredStudents = students.filter(s => {
    const matchesSearch = s.full_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCohorte = filterCohorte ? s.cohorte_id === filterCohorte : true;
    return matchesSearch && matchesCohorte;
  });

  return (
    <div className="max-w-[1200px] mx-auto space-y-6 animate-in fade-in duration-500">
      
      {/* Header Compact */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 tracking-tight uppercase">RÉPERTOIRE VDP</h2>
          <p className="text-slate-400 text-xs font-medium mt-0.5">Gestion des apprenants Badouha Agro Business</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm ${
            showForm ? 'bg-slate-100 text-slate-500' : 'bg-[#0e8345] text-white hover:bg-[#0a6635]'
          }`}
        >
          {showForm ? <X size={16} /> : <><UserPlus size={16} strokeWidth={3} /> NOUVEAU VDP</>}
        </button>
      </div>

      {/* Formulaire d'ajout Affiné */}
      {showForm && (
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm animate-in slide-in-from-top-2">
          <form onSubmit={handleAddStudent} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 ml-1 uppercase">Nom Complet</label>
              <input 
                type="text" placeholder="Prénom et Nom" 
                className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-lg text-sm outline-none focus:ring-2 focus:ring-green-500/20"
                value={newStudent.full_name} 
                onChange={e => setNewStudent({...newStudent, full_name: e.target.value})}
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 ml-1 uppercase">Téléphone</label>
              <input 
                type="text" placeholder="Ex: 70 00 00 00" 
                className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-lg text-sm outline-none focus:ring-2 focus:ring-green-500/20"
                value={newStudent.telephone} 
                onChange={e => setNewStudent({...newStudent, telephone: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 ml-1 uppercase">Cohorte</label>
              <select 
                className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-lg text-sm outline-none cursor-pointer"
                value={newStudent.cohorte_id} 
                onChange={e => setNewStudent({...newStudent, cohorte_id: e.target.value})}
                required
              >
                <option value="">Choisir...</option>
                {cohortes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <button type="submit" className="md:col-span-3 bg-[#0e8345] text-white py-3 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-[#0a6635] shadow-sm transition-all">
              INSCRIRE L'APPRENANT
            </button>
          </form>
        </div>
      )}

      {/* Table & Filtres Section */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50/30">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
            <input 
              type="text" placeholder="Rechercher un nom..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-[#0e8345]/20"
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Filtrer par :</label>
            <select 
              className="text-[11px] bg-white border border-slate-200 rounded-lg px-3 py-2 outline-none font-bold text-slate-600 cursor-pointer shadow-sm"
              value={filterCohorte} 
              onChange={(e) => setFilterCohorte(e.target.value)}
            >
              <option value="">Toutes les cohortes</option>
              {cohortes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
        </div>

        {loading ? (
          <div className="p-16 text-center flex flex-col items-center gap-3">
            <Loader2 className="animate-spin text-[#0e8345]" size={32} />
            <p className="text-slate-400 font-bold tracking-widest uppercase text-[10px]">Chargement des données...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 text-slate-400 text-[10px] uppercase tracking-widest font-bold">
                  <th className="px-6 py-4">Identité de l'apprenant</th>
                  <th className="px-6 py-4">Cohorte d'affectation</th>
                  <th className="px-6 py-4">Contact direct</th>
                  <th className="px-6 py-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredStudents.map(student => (
                  <tr key={student.id} className="hover:bg-slate-50/50 transition-all group">
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-800 text-sm group-hover:text-[#0e8345]">{student.full_name}</div>
                      <div className="text-[9px] text-green-600 font-extrabold uppercase tracking-tighter mt-0.5">Statut : Incubé actif</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 font-bold text-slate-600 text-[12px]">
                        <GraduationCap size={14} className="text-blue-500" />
                        {student.cohortes?.name || <span className="text-slate-300 font-normal italic">Non assigné</span>}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                        <Phone size={12} className="text-slate-300" />
                        {student.telephone || '-'}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-[10px] font-bold uppercase text-slate-400 hover:border-[#0e8345] hover:text-[#0e8345] transition-all shadow-sm">
                        Voir profil
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredStudents.length === 0 && (
              <div className="p-16 text-center text-slate-400 text-xs font-medium italic">
                Aucun apprenant trouvé pour cette recherche.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
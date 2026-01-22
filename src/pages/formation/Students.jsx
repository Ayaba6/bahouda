import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { UserPlus, Phone, Search, Filter, GraduationCap, X } from 'lucide-react';

export default function Students() {
  const [students, setStudents] = useState([]);
  const [cohortes, setCohortes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [filterCohorte, setFilterCohorte] = useState('');
  const [newStudent, setNewStudent] = useState({ full_name: '', telephone: '', cohorte_id: '' });

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);
    // On récupère les profils ET le nom de la cohorte liée
    const { data: stData, error: stError } = await supabase
      .from('profiles')
      .select(`
        *,
        cohortes ( nom )
      `)
      .eq('role', 'incube')
      .order('full_name');

    const { data: coData } = await supabase.from('cohortes').select('*');
    
    if (!stError) setStudents(stData || []);
    setCohortes(coData || []);
    setLoading(false);
  }

  async function handleAddStudent(e) {
    e.preventDefault();
    const { error } = await supabase.from('profiles').insert([
      { ...newStudent, role: 'incube' }
    ]);

    if (error) {
      alert("Erreur lors de l'inscription : " + error.message);
    } else {
      setShowForm(false);
      setNewStudent({ full_name: '', telephone: '', cohorte_id: '' });
      fetchData();
    }
  }

  // Filtrage local pour la réactivité
  const filteredStudents = filterCohorte 
    ? students.filter(s => s.cohorte_id === filterCohorte)
    : students;

  return (
    <div className="space-y-6">
      {/* Header & Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 tracking-tight">Répertoire des VDP Agricoles</h2>
          <p className="text-gray-500 text-sm">Gestion des effectifs en formation</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all ${
            showForm ? 'bg-gray-200 text-gray-700' : 'bg-agro-green text-white shadow-md hover:bg-opacity-90'
          }`}
        >
          {showForm ? <><X size={20} /> Fermer</> : <><UserPlus size={20} /> Nouvel Apprenant</>}
        </button>
      </div>

      {/* Formulaire d'ajout */}
      {showForm && (
        <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-agro-green animate-in fade-in slide-in-from-top-4 duration-300">
          <form onSubmit={handleAddStudent} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase">Nom Complet</label>
              <input 
                type="text" placeholder="Prénom et Nom" 
                className="w-full p-2 border rounded bg-gray-50 focus:ring-2 focus:ring-agro-green outline-none"
                value={newStudent.full_name} onChange={e => setNewStudent({...newStudent, full_name: e.target.value})}
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase">Téléphone</label>
              <input 
                type="text" placeholder="Ex: +226 ..." 
                className="w-full p-2 border rounded bg-gray-50 focus:ring-2 focus:ring-agro-green outline-none"
                value={newStudent.telephone} onChange={e => setNewStudent({...newStudent, telephone: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase">Affectation Cohorte</label>
              <select 
                className="w-full p-2 border rounded bg-gray-50 focus:ring-2 focus:ring-agro-green outline-none"
                value={newStudent.cohorte_id} onChange={e => setNewStudent({...newStudent, cohorte_id: e.target.value})}
                required
              >
                <option value="">Choisir une promotion...</option>
                {cohortes.map(c => <option key={c.id} value={c.id}>{c.nom}</option>)}
              </select>
            </div>
            <button type="submit" className="md:col-span-3 bg-agro-green text-white py-3 rounded-lg font-bold hover:bg-opacity-95 transition-all">
              Enregistrer l'Apprenant dans le Système
            </button>
          </form>
        </div>
      )}

      {/* Filtres & Liste */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b bg-gray-50/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" placeholder="Rechercher un nom..." 
              className="w-full pl-10 pr-4 py-2 border rounded-full text-sm outline-none focus:ring-2 focus:ring-agro-green"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={18} className="text-gray-400" />
            <select 
              className="text-sm border rounded-lg p-2 outline-none"
              value={filterCohorte} onChange={(e) => setFilterCohorte(e.target.value)}
            >
              <option value="">Toutes les cohortes</option>
              {cohortes.map(c => <option key={c.id} value={c.id}>{c.nom}</option>)}
            </select>
          </div>
        </div>

        {loading ? (
          <div className="p-12 text-center text-gray-400">Chargement des données...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-600 text-sm uppercase">
                <tr>
                  <th className="p-4 font-bold">Apprenant</th>
                  <th className="p-4 font-bold">Cohorte</th>
                  <th className="p-4 font-bold">Contact</th>
                  <th className="p-4 font-bold text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredStudents.map(student => (
                  <tr key={student.id} className="hover:bg-agro-green/5 transition-colors group">
                    <td className="p-4">
                      <div className="font-bold text-gray-800">{student.full_name}</div>
                      <div className="text-xs text-agro-green font-medium">VDP Agricole</div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-gray-600">
                        <GraduationCap size={16} className="text-agro-gold" />
                        {student.cohortes?.nom || <span className="text-gray-300 italic">Non assigné</span>}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Phone size={14} /> {student.telephone || 'N/A'}
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <button className="text-xs bg-gray-100 hover:bg-agro-earth hover:text-white px-3 py-1 rounded transition-colors">
                        Fiche Suivi
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredStudents.length === 0 && (
              <div className="p-12 text-center text-gray-500 italic">
                Aucun apprenant trouvé.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
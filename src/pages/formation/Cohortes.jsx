import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { Plus, Calendar, CheckCircle, Clock } from 'lucide-react';

export default function Cohortes() {
  const [cohortes, setCohortes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [newCohorte, setNewCohorte] = useState({ nom: '', date_debut: '', date_fin: '' });

  useEffect(() => {
    fetchCohortes();
  }, []);

  async function fetchCohortes() {
    const { data, error } = await supabase
      .from('cohortes')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error) setCohortes(data);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const { error } = await supabase.from('cohortes').insert([newCohorte]);
    if (error) alert(error.message);
    else {
      setShowForm(false);
      setNewCohorte({ nom: '', date_debut: '', date_fin: '' });
      fetchCohortes();
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Gestion des Cohortes</h2>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-agro-green text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-opacity-90"
        >
          <Plus size={20} /> Nouvelle Cohorte
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md border border-agro-green/20 grid grid-cols-1 md:grid-cols-3 gap-4">
          <input 
            type="text" placeholder="Nom (ex: Promotion Faso-1)" 
            className="p-2 border rounded outline-none focus:ring-2 focus:ring-agro-green"
            value={newCohorte.nom} onChange={e => setNewCohorte({...newCohorte, nom: e.target.value})}
            required
          />
          <input 
            type="date" 
            className="p-2 border rounded outline-none focus:ring-2 focus:ring-agro-green"
            value={newCohorte.date_debut} onChange={e => setNewCohorte({...newCohorte, date_debut: e.target.value})}
            required
          />
          <input 
            type="date" 
            className="p-2 border rounded outline-none focus:ring-2 focus:ring-agro-green"
            value={newCohorte.date_fin} onChange={e => setNewCohorte({...newCohorte, date_fin: e.target.value})}
            required
          />
          <button type="submit" className="md:col-span-3 bg-agro-gold text-white py-2 rounded font-bold">Enregistrer la Cohorte</button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {cohortes.map(cohorte => (
          <div key={cohorte.id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="flex justify-between items-start mb-3">
              <h3 className="font-bold text-lg text-agro-earth">{cohorte.nom}</h3>
              {cohorte.statut === 'en_cours' ? <Clock className="text-agro-gold" /> : <CheckCircle className="text-gray-400" />}
            </div>
            <div className="text-sm text-gray-500 space-y-1">
              <p className="flex items-center gap-2"><Calendar size={14} /> Début: {cohorte.date_debut}</p>
              <p className="flex items-center gap-2"><Calendar size={14} /> Fin: {cohorte.date_fin}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
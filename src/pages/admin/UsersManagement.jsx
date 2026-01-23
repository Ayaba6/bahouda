import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { 
  UserPlus, Shield, BadgeCheck, Camera, Mail, 
  Lock, X, Loader2, Trash2, User, Search
} from 'lucide-react';

export default function UsersManagement() {
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [newUser, setNewUser] = useState({ 
    full_name: '', 
    email: '', 
    password: '', 
    role: 'gestionnaire',
    avatar_url: '' 
  });

  useEffect(() => { 
    fetchUsers(); 
  }, []);

  async function fetchUsers() {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .neq('role', 'incube')
      .order('created_at', { ascending: false });
    
    if (!error) setUsers(data || []);
  }

  async function handleDelete(id, name) {
    if (window.confirm(`Voulez-vous vraiment supprimer l'accès de ${name} ?`)) {
      const { error } = await supabase.from('profiles').delete().eq('id', id);
      if (!error) fetchUsers();
    }
  }

  const handleUpload = async (e) => {
    try {
      setUploading(true);
      const file = e.target.files[0];
      if (!file) return;

      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `staff/${fileName}`;

      let { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from('avatars').getPublicUrl(filePath);
      setNewUser({ ...newUser, avatar_url: data.publicUrl });
    } catch (error) {
      alert('Erreur upload. Vérifiez le bucket "avatars".');
    } finally {
      setUploading(false);
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.from('profiles').insert([newUser]);

    if (!error) {
      setShowForm(false);
      setNewUser({ full_name: '', email: '', password: '', role: 'gestionnaire', avatar_url: '' });
      fetchUsers();
    } else {
      alert(error.message);
    }
    setLoading(false);
  };

  const filteredUsers = users.filter(u => 
    u.full_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-[1200px] mx-auto space-y-6 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 tracking-tight uppercase">ÉQUIPAGE BADOUHA</h2>
          <p className="text-slate-400 text-xs font-medium mt-0.5">Gestion des accès administratifs et opérationnels</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className={`px-4 py-2.5 rounded-xl flex items-center gap-2 font-bold text-xs transition-all shadow-sm ${
            showForm ? 'bg-slate-100 text-slate-500' : 'bg-[#0e8345] text-white hover:bg-[#0a6635]'
          }`}
        >
          {showForm ? <X size={16} /> : <><UserPlus size={16} strokeWidth={3} /> NOUVEAU MEMBRE</>}
        </button>
      </div>

      {/* Formulaire d'ajout */}
      {showForm && (
        <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-100 animate-in slide-in-from-top-4 duration-300">
          <form onSubmit={handleCreateUser} className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="flex flex-col items-center justify-center p-4 border-r border-slate-50">
              <div className="relative w-24 h-24 rounded-full bg-slate-50 border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden">
                {newUser.avatar_url ? (
                  <img src={newUser.avatar_url} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <Camera className="text-slate-300" size={32} />
                )}
                <input type="file" accept="image/*" onChange={handleUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
                {uploading && <div className="absolute inset-0 bg-white/80 flex items-center justify-center"><Loader2 className="animate-spin text-[#0e8345]" /></div>}
              </div>
              <p className="text-[9px] font-black text-slate-400 uppercase mt-2">Photo Profil</p>
            </div>

            <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Nom Complet</label>
                <input type="text" required className="w-full px-4 py-2.5 bg-slate-50 border-none rounded-xl text-xs outline-none focus:ring-2 focus:ring-green-500/20" value={newUser.full_name} onChange={e => setNewUser({...newUser, full_name: e.target.value})} />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Email</label>
                <input type="email" required className="w-full px-4 py-2.5 bg-slate-50 border-none rounded-xl text-xs outline-none focus:ring-2 focus:ring-green-500/20" value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})} />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Mot de passe</label>
                <input type="password" required className="w-full px-4 py-2.5 bg-slate-50 border-none rounded-xl text-xs outline-none focus:ring-2 focus:ring-green-500/20" value={newUser.password} onChange={e => setNewUser({...newUser, password: e.target.value})} />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Rôle</label>
                <select className="w-full px-4 py-2.5 bg-slate-50 border-none rounded-xl text-xs outline-none font-bold text-slate-600" value={newUser.role} onChange={e => setNewUser({...newUser, role: e.target.value})}>
                  <option value="gestionnaire">Gestionnaire</option>
                  <option value="caissiere">Caissière</option>
                  <option value="commerciale">Commerciale</option>
                  <option value="admin">Administrateur</option>
                </select>
              </div>
              <button disabled={loading || uploading} className="md:col-span-2 mt-2 py-3 bg-[#0e8345] text-white rounded-xl font-black text-[11px] uppercase tracking-widest shadow-lg hover:shadow-green-100 disabled:opacity-50">
                {loading ? <Loader2 className="animate-spin mx-auto" /> : "Créer l'accès collaborateur"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Barre de recherche */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
        <input 
          type="text" placeholder="Rechercher un collaborateur..." 
          className="w-full pl-12 pr-4 py-3 bg-white border border-slate-100 rounded-2xl text-xs outline-none shadow-sm"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Liste des membres */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredUsers.map(user => (
          <div key={user.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:border-green-100 transition-all group relative">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-slate-50 overflow-hidden border border-slate-50 shrink-0">
                {user.avatar_url ? (
                  <img src={user.avatar_url} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-300"><User size={24} /></div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-slate-800 text-sm truncate uppercase tracking-tight">{user.full_name}</h4>
                <p className="text-[10px] text-slate-400 font-bold truncate mb-2">{user.email}</p>
                <div className="flex items-center justify-between">
                  <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded ${
                    user.role === 'admin' ? 'bg-orange-50 text-orange-600' : 'bg-green-50 text-[#0e8345]'
                  }`}>
                    {user.role}
                  </span>
                  <button onClick={() => handleDelete(user.id, user.full_name)} className="text-slate-300 hover:text-red-500 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
            {user.role === 'admin' && <BadgeCheck size={16} className="absolute top-2 right-2 text-orange-400" />}
          </div>
        ))}
      </div>
    </div>
  );
}
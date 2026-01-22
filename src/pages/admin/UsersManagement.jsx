import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { 
  UserPlus, Shield, BadgeCheck, Camera, Mail, 
  Lock, X, Loader2, Trash2, User 
} from 'lucide-react';

export default function UsersManagement() {
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  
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

  // 1. Récupérer la liste des collaborateurs (exclure les incubés)
  async function fetchUsers() {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .neq('role', 'incube')
      .order('created_at', { ascending: false });
    
    if (error) console.error("Erreur chargement:", error);
    else setUsers(data || []);
  }

  // 2. Supprimer un collaborateur
  async function handleDelete(id, name) {
    if (window.confirm(`Voulez-vous vraiment supprimer l'accès de ${name} ?`)) {
      const { error } = await supabase.from('profiles').delete().eq('id', id);
      if (error) alert(error.message);
      else fetchUsers();
    }
  }

  // 3. Gérer l'upload de la photo vers le bucket 'avatars'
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
      alert('Erreur lors de l\'upload de la photo. Vérifiez que le bucket "avatars" est public.');
    } finally {
      setUploading(false);
    }
  };

  // 4. Créer le compte dans la table profiles
  const handleCreateUser = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.from('profiles').insert([
      { 
        full_name: newUser.full_name, 
        email: newUser.email, 
        password: newUser.password, 
        role: newUser.role, 
        avatar_url: newUser.avatar_url 
      }
    ]);

    if (error) {
      if (error.code === '23505') alert("Cet email est déjà utilisé.");
      else alert("Erreur: " + error.message);
    } else {
      alert("Nouveau collaborateur enregistré avec succès !");
      setShowForm(false);
      setNewUser({ full_name: '', email: '', password: '', role: 'gestionnaire', avatar_url: '' });
      fetchUsers();
    }
    setLoading(false);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      
      {/* SECTION HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end bg-white p-8 rounded-3xl shadow-sm border border-gray-100 gap-4">
        <div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">Équipage Badouha</h2>
          <p className="text-gray-500 font-medium italic">Gestion des accès administratifs et opérationnels</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className={`px-6 py-3 rounded-2xl flex items-center gap-2 font-bold transition-all ${
            showForm ? 'bg-gray-100 text-gray-500' : 'bg-agro-green text-white shadow-lg hover:bg-opacity-90'
          }`}
        >
          {showForm ? <X size={20} /> : <><UserPlus size={20} /> Nouveau membre</>}
        </button>
      </div>

      {/* SECTION FORMULAIRE */}
      {showForm && (
        <div className="bg-white p-8 rounded-3xl shadow-2xl border border-agro-gold/20 animate-in slide-in-from-top-4 duration-300">
          <form onSubmit={handleCreateUser} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Upload Photo */}
              <div className="flex flex-col items-center justify-center space-y-4 border-r border-gray-100">
                <div className="relative group">
                  <div className="w-32 h-32 rounded-full bg-gray-50 border-2 border-dashed border-agro-gold/30 flex items-center justify-center overflow-hidden">
                    {newUser.avatar_url ? (
                      <img src={newUser.avatar_url} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <Camera className="text-agro-gold/40" size={40} />
                    )}
                  </div>
                  <input type="file" accept="image/*" onChange={handleUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
                  {uploading && (
                    <div className="absolute inset-0 bg-white/80 flex items-center justify-center rounded-full">
                      <Loader2 className="animate-spin text-agro-green" />
                    </div>
                  )}
                </div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Photo de profil</p>
              </div>

              {/* Infos Personnelles */}
              <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-xs font-black text-gray-400 uppercase ml-2">Nom Complet</label>
                  <div className="relative">
                    <input type="text" required placeholder="Ex: Moussa Diarra" className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-agro-gold outline-none" value={newUser.full_name} onChange={e => setNewUser({...newUser, full_name: e.target.value})} />
                    <User className="absolute left-3 top-3.5 text-gray-300" size={18} />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-black text-gray-400 uppercase ml-2">Email Identifiant</label>
                  <div className="relative">
                    <input type="email" required placeholder="moussa@badouha.com" className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-agro-gold outline-none" value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})} />
                    <Mail className="absolute left-3 top-3.5 text-gray-300" size={18} />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-black text-gray-400 uppercase ml-2">Mot de Passe</label>
                  <div className="relative">
                    <input type="password" required placeholder="••••••••" className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-agro-gold outline-none" value={newUser.password} onChange={e => setNewUser({...newUser, password: e.target.value})} />
                    <Lock className="absolute left-3 top-3.5 text-gray-300" size={18} />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-black text-gray-400 uppercase ml-2">Fonction / Rôle</label>
                  <select className="w-full p-3 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-agro-gold outline-none" value={newUser.role} onChange={e => setNewUser({...newUser, role: e.target.value})}>
                    <option value="gestionnaire">Gestionnaire (Terrain)</option>
                    <option value="caissiere">Caissière (Finance)</option>
                    <option value="commerciale">Commerciale (Ventes)</option>
                    <option value="admin">Administrateur</option>
                  </select>
                </div>
              </div>
            </div>

            <button 
              disabled={loading || uploading}
              className="w-full py-4 bg-agro-green text-white rounded-2xl font-black uppercase tracking-widest shadow-xl hover:shadow-green-200 transition-all flex justify-center items-center gap-3 disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" /> : "Enregistrer et créer l'accès"}
            </button>
          </form>
        </div>
      )}

      {/* SECTION LISTE DES COLLABORATEURS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.length > 0 ? (
          users.map(user => (
            <div key={user.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all group relative overflow-hidden">
              <div className={`absolute top-0 left-0 w-2 h-full ${user.role === 'admin' ? 'bg-agro-gold' : 'bg-agro-green'}`}></div>
              
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gray-50 overflow-hidden border border-gray-100 shadow-inner flex items-center justify-center">
                  {user.avatar_url ? (
                    <img src={user.avatar_url} className="w-full h-full object-cover" />
                  ) : (
                    <Shield size={24} className="text-agro-green/30" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-gray-900 truncate">{user.full_name}</h4>
                  <p className="text-[10px] text-gray-400 font-medium mb-2 truncate">{user.email}</p>
                  <div className="flex items-center justify-between">
                    <span className={`text-[9px] font-black uppercase px-2 py-1 rounded-md ${
                      user.role === 'admin' ? 'bg-agro-gold/10 text-agro-gold' : 'bg-agro-green/10 text-agro-green'
                    }`}>
                      {user.role}
                    </span>
                    
                    <div className="flex items-center gap-1">
                      {user.role === 'admin' && <BadgeCheck size={16} className="text-agro-gold" />}
                      <button 
                        onClick={() => handleDelete(user.id, user.full_name)}
                        className="opacity-0 group-hover:opacity-100 p-2 text-red-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center text-gray-400">
            Aucun membre d'équipe enregistré pour le moment.
          </div>
        )}
      </div>
    </div>
  );
}
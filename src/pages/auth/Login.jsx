import { useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, Loader2, AlertCircle } from 'lucide-react';

export default function Login({ setUserRole, setSession }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // On cherche l'utilisateur dans la table profiles avec email ET password
      const { data, error: fetchError } = await supabase
        .from('profiles')
        .select('*')
        .eq('email', email)
        .eq('password', password)
        .single();

      if (fetchError || !data) {
        throw new Error("Email ou mot de passe incorrect.");
      }

      // SI TROUVÉ : On simule une session pour l'application
      const fakeSession = { user: { email: data.email, id: data.id }, expires_at: 9999999999 };
      
      // On met à jour l'état global de l'App
      localStorage.setItem('agro_session', JSON.stringify(fakeSession));
      localStorage.setItem('agro_role', data.role);
      
      setSession(fakeSession);
      setUserRole(data.role);

      // Redirection selon le rôle
      navigate('/');
      
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-agro-green flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-agro-green uppercase tracking-tighter">Badouha Agro</h1>
          <p className="text-gray-400 font-medium">Portail de Gestion d'Incubation</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 flex items-center gap-3 rounded-r-xl animate-shake">
            <AlertCircle size={20} />
            <p className="text-sm font-bold">{error}</p>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-1">
            <label className="text-xs font-black text-gray-400 uppercase ml-2">Email Professionnel</label>
            <div className="relative">
              <input 
                type="email" 
                required 
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-agro-gold outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Mail className="absolute left-3 top-3.5 text-gray-300" size={18} />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-black text-gray-400 uppercase ml-2">Mot de Passe</label>
            <div className="relative">
              <input 
                type="password" 
                required 
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-agro-gold outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <Lock className="absolute left-3 top-3.5 text-gray-300" size={18} />
            </div>
          </div>

          <button 
            disabled={loading}
            className="w-full py-4 bg-agro-green text-white rounded-2xl font-black uppercase tracking-widest shadow-xl hover:shadow-green-200 transition-all flex justify-center items-center gap-3"
          >
            {loading ? <Loader2 className="animate-spin" /> : "Se connecter"}
          </button>
        </form>
      </div>
    </div>
  );
}
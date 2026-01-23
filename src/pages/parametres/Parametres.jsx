import { useState } from 'react';
import { 
  User, Mail, Phone, Briefcase, 
  Building, Save, ShieldCheck, Lock, 
  ChevronRight, Bell, Globe 
} from 'lucide-react';

export default function Parametres() {
  const [profile, setProfile] = useState({
    full_name: 'COMPAORE Romaric',
    email: 'compaoreromaric4@gmail.com',
    role: 'Administrateur',
    telephone: '+225 00 00 00 00',
    poste: 'Responsable Système',
    departement: 'Direction'
  });

  return (
    <div className="max-w-[1000px] mx-auto space-y-8 animate-in fade-in duration-700 pb-20">
      
      {/* HEADER DE LA PAGE */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight uppercase">PARAMÈTRES</h2>
          <p className="text-slate-400 text-sm font-medium">Gérez votre identité numérique et la sécurité de votre accès</p>
        </div>
        <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest bg-slate-100 px-3 py-1 rounded-full">
          ID: #BDH-2026
        </div>
      </div>

      {/* SECTION 1 : INFORMATIONS PERSONNELLES */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <User size={20} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-800">Mon profil</h3>
              <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Informations personnelles et coordonnées</p>
            </div>
          </div>
        </div>

        <div className="p-8 space-y-8">
          {/* Avatar & Identité */}
          <div className="flex items-center gap-6">
            <div className="relative group">
              <div className="w-24 h-24 rounded-3xl bg-blue-50 border-4 border-white shadow-md flex items-center justify-center text-blue-600 text-3xl font-black shrink-0 transition-transform group-hover:scale-105">
                {profile.full_name.charAt(0)}
              </div>
              <button className="absolute -bottom-2 -right-2 bg-white p-1.5 rounded-lg shadow-sm border border-slate-100 text-slate-400 hover:text-blue-600">
                <Globe size={14} />
              </button>
            </div>
            <div className="space-y-1">
              <h4 className="text-xl font-black text-slate-800 tracking-tight">{profile.full_name}</h4>
              <p className="text-sm text-slate-500 flex items-center gap-2 font-medium">
                <Mail size={14} className="text-slate-300" /> {profile.email}
              </p>
              <div className="flex gap-2 mt-2">
                <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md uppercase tracking-tighter border border-blue-100">
                  {profile.role}
                </span>
                <span className="text-[10px] font-black text-[#0e8345] bg-green-50 px-2.5 py-1 rounded-md uppercase tracking-tighter border border-green-100">
                  Compte Actif
                </span>
              </div>
            </div>
          </div>

          {/* Formulaire Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1 tracking-widest">Numéro de Téléphone</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                <input 
                  type="text" 
                  value={profile.telephone}
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold text-slate-700 outline-none focus:ring-2 focus:ring-[#0e8345]/10 focus:border-[#0e8345] transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1 tracking-widest">Poste / Fonction</label>
              <div className="relative">
                <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                <input 
                  type="text" 
                  placeholder="Ex: Responsable des stocks"
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold text-slate-700 outline-none focus:ring-2 focus:ring-[#0e8345]/10 focus:border-[#0e8345] transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1 tracking-widest">Département</label>
              <div className="relative">
                <Building className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                <select className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-xs font-black text-slate-600 appearance-none outline-none cursor-pointer">
                  <option>Sélectionner un département</option>
                  <option>Direction Générale</option>
                  <option>Exploitation Agricole</option>
                  <option>Pôle Formation</option>
                  <option>Logistique & Stock</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5 opacity-60">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1 tracking-widest">Permissions d'accès</label>
              <div className="relative">
                <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                <input 
                  type="text" 
                  disabled
                  value="ADMIN_FULL_ACCESS"
                  className="w-full pl-12 pr-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-[10px] font-black text-slate-500 cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button className="bg-black text-white px-10 py-3 rounded-xl font-black text-[11px] uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl flex items-center gap-3">
              <Save size={16} />
              Enregistrer le profil
            </button>
          </div>
        </div>
      </div>

      {/* SECTION 2 : SÉCURITÉ & MOT DE PASSE */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden transition-all hover:border-red-50">
        <div className="p-6 border-b border-slate-50 flex items-center gap-3 bg-red-50/5">
          <div className="p-2 bg-red-50 text-red-600 rounded-lg">
            <Lock size={20} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-800">Sécurité du compte</h3>
            <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Changement de mot de passe confidentiel</p>
          </div>
        </div>

        <div className="p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1 tracking-widest">Nouveau mot de passe</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                <input 
                  type="password" 
                  placeholder="••••••••••••"
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-xs outline-none focus:ring-2 focus:ring-red-500/10 focus:border-red-200 transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1 tracking-widest">Confirmer le mot de passe</label>
              <div className="relative">
                <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                <input 
                  type="password" 
                  placeholder="••••••••••••"
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-xs outline-none focus:ring-2 focus:ring-red-500/10 focus:border-red-200 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Warning Card */}
          <div className="bg-amber-50/50 border border-amber-100 p-5 rounded-2xl flex items-start gap-4">
            <div className="bg-white p-2 rounded-lg shadow-sm text-amber-500">
              <Bell size={18} />
            </div>
            <div className="flex-1">
              <p className="text-[11px] font-black text-amber-800 uppercase tracking-tighter mb-1">Attention Sécurité</p>
              <p className="text-[10px] text-amber-600 font-bold leading-relaxed uppercase tracking-widest">
                Pour des raisons de sécurité, après modification du mot de passe, vous devrez vous reconnecter sur tous vos terminaux (Mobile, Tablette, PC).
              </p>
            </div>
            <button className="bg-amber-100 text-amber-700 px-4 py-2 rounded-xl font-black text-[9px] uppercase hover:bg-amber-200 transition-colors">
              Mettre à jour
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
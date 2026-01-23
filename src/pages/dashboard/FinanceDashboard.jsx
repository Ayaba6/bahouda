import { Wallet, ArrowUpCircle, Users, TrendingUp } from 'lucide-react';

export default function FinanceDashboard() {
  const stats = [
    { label: "Recettes Cohortes", value: "450.000 FCFA", icon: Users, color: "text-blue-600" },
    { label: "Ventes Récoltes", value: "125.000 FCFA", icon: TrendingUp, color: "text-green-600" },
  ];

  return (
    <div className="space-y-8 animate-in fade-in">
      <h2 className="text-2xl font-black text-gray-800 uppercase tracking-tight">Tableau de Bord Financier</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {stats.map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className={`p-4 rounded-2xl bg-gray-50 ${item.color}`}><item.icon size={30} /></div>
            <div>
              <p className="text-sm font-bold text-gray-400 uppercase">{item.label}</p>
              <p className="text-2xl font-black text-gray-900">{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Liste des transactions récentes */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100">
        <h3 className="font-black text-gray-800 mb-4 uppercase text-sm">Derniers Encaissements</h3>
        <div className="text-center py-10 text-gray-400 italic">Aucune transaction aujourd'hui.</div>
      </div>
    </div>
  );
}
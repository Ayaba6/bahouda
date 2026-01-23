import { ShoppingBag, Target, Clock, CheckCircle, TrendingUp, DollarSign } from 'lucide-react';

export default function SalesDashboard() {
  const kpis = [
    { label: "Ventes du mois", value: "285.000 FCFA", icon: DollarSign, color: "bg-green-100 text-green-600" },
    { label: "Objectif (80%)", value: "500.000 FCFA", icon: Target, color: "bg-orange-100 text-orange-600" },
    { label: "Commandes en cours", value: "12", icon: Clock, color: "bg-blue-100 text-blue-600" },
    { label: "Livraisons réussies", value: "48", icon: CheckCircle, color: "bg-purple-100 text-purple-600" },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-black text-gray-900 tracking-tight uppercase">Espace Commercial</h2>
        <p className="text-gray-500 font-medium">Suivez vos ventes et vos clients Badouha Agro</p>
      </div>

      {/* Statistiques Rapides */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
            <div className={`w-12 h-12 rounded-2xl ${stat.color} flex items-center justify-center mb-4`}>
              <stat.icon size={24} />
            </div>
            <p className="text-xs font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
            <p className="text-2xl font-black text-gray-900 mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Liste des ventes récentes */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-black text-gray-800 uppercase">Dernières Ventes</h3>
            <button className="text-agro-green font-bold text-sm hover:underline">Voir tout</button>
          </div>
          
          <div className="space-y-4">
            {/* Simulation de ligne de vente */}
            {[
              { client: "Hôtel de la Gare", produit: "Tomates (20kg)", prix: "15.000", status: "Payé" },
              { client: "Restaurant Saveur", produit: "Oignons (50kg)", prix: "35.000", status: "En attente" },
              { client: "Marché Central", produit: "Maïs (100kg)", prix: "60.000", status: "Payé" },
            ].map((sale, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-all cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-agro-green shadow-sm">
                    <ShoppingBag size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{sale.client}</p>
                    <p className="text-xs text-gray-500">{sale.produit}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-black text-gray-900">{sale.prix} F</p>
                  <p className={`text-[10px] font-bold uppercase ${sale.status === 'Payé' ? 'text-green-500' : 'text-orange-500'}`}>{sale.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Rapide */}
        <div className="bg-agro-green p-8 rounded-3xl text-white shadow-xl shadow-green-100 flex flex-col justify-between overflow-hidden relative">
          <TrendingUp className="absolute -right-4 -top-4 w-32 h-32 opacity-10 rotate-12" />
          <div className="relative z-10">
            <h3 className="text-xl font-black uppercase mb-2">Nouvelle Vente</h3>
            <p className="text-green-100 text-sm mb-6">Enregistrez une sortie de stock et générez un reçu instantanément.</p>
          </div>
          <button className="relative z-10 w-full py-4 bg-white text-agro-green rounded-2xl font-black uppercase tracking-widest hover:bg-agro-gold hover:text-white transition-all">
            Enregistrer
          </button>
        </div>
      </div>
    </div>
  );
}
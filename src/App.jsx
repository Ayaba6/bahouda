import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

// Pages & Composants
import Layout from './components/Layout';
import Login from './pages/auth/Login';
import AdminDashboard from './pages/dashboard/AdminDashboard';
import ManagerDashboard from './pages/dashboard/ManagerDashboard';
import FinanceDashboard from './pages/dashboard/FinanceDashboard';
import SalesDashboard from './pages/dashboard/SalesDashboard';
import Cohortes from './pages/formation/Cohortes';
import Students from './pages/formation/Students';
import Incubation from './pages/incubation/Incubation';
import Crops from './pages/exploitation/Crops';
import Inventory from './pages/exploitation/Inventory';
import UsersManagement from './pages/admin/UsersManagement';
import Parametres from './pages/parametres/Parametres'; // <--- AJOUT ICI

function App() {
  const [session, setSession] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeApp = () => {
      try {
        const savedSession = localStorage.getItem('agro_session');
        const savedRole = localStorage.getItem('agro_role');

        if (savedSession && savedRole) {
          setSession(JSON.parse(savedSession));
          setUserRole(savedRole);
        }
      } catch (err) {
        console.error("Erreur de récupération de session:", err);
        localStorage.removeItem('agro_session');
        localStorage.removeItem('agro_role');
      } finally {
        setLoading(false);
      }
    };

    initializeApp();
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-white">
        <div className="w-12 h-12 border-4 border-[#0e8345] border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-[#0e8345] font-black uppercase tracking-widest text-xs animate-pulse">
          Badouha Agro : Accès Sécurisé...
        </p>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        {/* LOGIN */}
        <Route 
          path="/login" 
          element={!session ? <Login setSession={setSession} setUserRole={setUserRole} /> : <Navigate to="/" />} 
        />
        
        {/* ACCUEIL : Redirection dynamique selon le rôle */}
        <Route path="/" element={
          session ? (
            <Layout userRole={userRole}>
              {userRole === 'admin' && <AdminDashboard />}
              {userRole === 'gestionnaire' && <ManagerDashboard />}
              {userRole === 'caissiere' && <FinanceDashboard />}
              {userRole === 'commerciale' && <SalesDashboard />}
            </Layout>
          ) : <Navigate to="/login" />
        } />

        {/* ROUTES RÉSERVÉES À L'ADMIN */}
        <Route 
          path="/users" 
          element={session && userRole === 'admin' ? <Layout userRole={userRole}><UsersManagement /></Layout> : <Navigate to="/" />} 
        />
        
        <Route 
          path="/cohortes" 
          element={session && userRole === 'admin' ? <Layout userRole={userRole}><Cohortes /></Layout> : <Navigate to="/" />} 
        />

        {/* ROUTES ACCESSIBLES AU PERSONNEL CONNECTÉ */}
        <Route path="/students" element={session ? <Layout userRole={userRole}><Students /></Layout> : <Navigate to="/login" />} />
        <Route path="/incubation" element={session ? <Layout userRole={userRole}><Incubation /></Layout> : <Navigate to="/login" />} />
        <Route path="/crops" element={session ? <Layout userRole={userRole}><Crops /></Layout> : <Navigate to="/login" />} />
        <Route path="/inventory" element={session ? <Layout userRole={userRole}><Inventory /></Layout> : <Navigate to="/login" />} />
        
        {/* ROUTE PARAMÈTRES <--- AJOUT ICI */}
        <Route path="/settings" element={session ? <Layout userRole={userRole}><Parametres /></Layout> : <Navigate to="/login" />} />

        {/* REDIRECTION PAR DÉFAUT */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
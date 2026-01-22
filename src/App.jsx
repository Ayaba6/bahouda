import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

// Pages & Composants
import Layout from './components/Layout';
import Login from './pages/auth/Login';
import AdminDashboard from './pages/dashboard/AdminDashboard';
import ManagerDashboard from './pages/dashboard/ManagerDashboard';
import Cohortes from './pages/formation/Cohortes';
import Students from './pages/formation/Students';
import Crops from './pages/exploitation/Crops';
import Inventory from './pages/exploitation/Inventory';
import UsersManagement from './pages/admin/UsersManagement';

function App() {
  const [session, setSession] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // INITIALISATION : On vérifie si une session locale existe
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

  // Écran de chargement professionnel
  if (loading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-white">
        <div className="w-12 h-12 border-4 border-agro-green border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-agro-green font-black uppercase tracking-widest text-xs animate-pulse">
          Badouha Agro : Accès Sécurisé...
        </p>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        {/* LOGIN : On passe obligatoirement les fonctions setSession et setUserRole */}
        <Route 
          path="/login" 
          element={!session ? <Login setSession={setSession} setUserRole={setUserRole} /> : <Navigate to="/" />} 
        />
        
        {/* ACCUEIL : Redirection dynamique selon le rôle */}
        <Route path="/" element={
          session ? (
            <Layout userRole={userRole}>
              {userRole === 'admin' ? <AdminDashboard /> : <ManagerDashboard />}
            </Layout>
          ) : <Navigate to="/login" />
        } />

        {/* ROUTES RÉSERVÉES À L'ADMIN (ADJA) */}
        <Route 
          path="/users" 
          element={session && userRole === 'admin' ? <Layout userRole={userRole}><UsersManagement /></Layout> : <Navigate to="/" />} 
        />
        
        <Route 
          path="/cohortes" 
          element={session && userRole === 'admin' ? <Layout userRole={userRole}><Cohortes /></Layout> : <Navigate to="/" />} 
        />

        {/* ROUTES ACCESSIBLES À TOUT LE PERSONNEL CONNECTÉ */}
        <Route 
          path="/students" 
          element={session ? <Layout userRole={userRole}><Students /></Layout> : <Navigate to="/login" />} 
        />
        
        <Route 
          path="/crops" 
          element={session ? <Layout userRole={userRole}><Crops /></Layout> : <Navigate to="/login" />} 
        />
        
        <Route 
          path="/inventory" 
          element={session ? <Layout userRole={userRole}><Inventory /></Layout> : <Navigate to="/login" />} 
        />

        {/* REDIRECTION PAR DÉFAUT */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
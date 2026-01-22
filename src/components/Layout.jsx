import Sidebar from './Sidebar';

// On ajoute { userRole } dans les arguments pour récupérer la prop
export default function Layout({ children, userRole }) {
  return (
    <div className="flex">
      {/* On transmet le rôle à la Sidebar ici */}
      <Sidebar userRole={userRole} />
      
      <main className="ml-64 flex-1 min-h-screen bg-gray-100 p-8">
        {children}
      </main>
    </div>
  );
}
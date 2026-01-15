
import React, { useState, createContext, useContext } from 'react';
import { HashRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { Menu, X, LogOut, Bell, Search, Plus, Shield, User as UserIcon, LogOut as LogOutIcon } from 'lucide-react';
import { SIDEBAR_ITEMS } from './constants';
import { UserRole, User } from './types';

// Views
import Dashboard from './views/Dashboard';
import Agenda from './views/Agenda';
import Patients from './views/Patients';
import Professionals from './views/Professionals';
import Billing from './views/Billing';
import SaaSAdmin from './views/SaaSAdmin';
import Login from './views/Login';
import Register from './views/Register';

const UserContext = createContext<{
  user: User | null;
  setUser: (u: User | null) => void;
}>({
  user: null,
  setUser: () => {}
});

const Sidebar = ({ isOpen, toggle }: { isOpen: boolean; toggle: () => void }) => {
  const location = useLocation();
  const { user, setUser } = useContext(UserContext);

  if (!user) return null;

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={toggle}
        />
      )}
      <aside className={`fixed inset-y-0 left-0 w-64 bg-white border-r border-slate-200 z-50 transform transition-transform duration-300 lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-sky-600 rounded-lg flex items-center justify-center text-white font-bold">C</div>
              <span className="text-xl font-bold tracking-tight text-slate-800 italic">CliniSync</span>
            </div>
            <button onClick={toggle} className="lg:hidden p-2 text-slate-500">
              <X size={20} />
            </button>
          </div>

          <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
            {SIDEBAR_ITEMS.filter(item => item.roles.includes(user.role)).map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => isOpen && toggle()}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive ? 'bg-sky-50 text-sky-700' : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  {item.icon}
                  <span className="font-medium text-sm">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="p-4 border-t border-slate-100">
            <div className="flex items-center gap-3 p-2 bg-slate-50 rounded-2xl mb-2">
              <img src={user.avatar} className="w-10 h-10 rounded-full border-2 border-sky-100" alt="Avatar" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-800 truncate">{user.name}</p>
                <p className="text-[10px] text-slate-500 truncate">{user.email}</p>
              </div>
            </div>
            <button 
              onClick={() => setUser(null)}
              className="w-full flex items-center justify-center gap-2 py-2 text-xs font-bold text-rose-500 hover:bg-rose-50 rounded-xl transition-colors"
            >
              <LogOutIcon size={14} />
              Sair
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

const Header = ({ toggleSidebar }: { toggleSidebar: () => void }) => {
  return (
    <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-30 px-4 lg:px-8 flex items-center justify-between">
      <button onClick={toggleSidebar} className="lg:hidden p-2 text-slate-500">
        <Menu size={24} />
      </button>

      <div className="flex-1 max-w-md ml-4 hidden md:block">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Buscar..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm focus:ring-2 focus:ring-sky-500 outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <button className="hidden sm:flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors">
          <Plus size={18} />
          Novo Agendamento
        </button>
      </div>
    </header>
  );
};

const Layout = ({ children }: { children?: React.ReactNode }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { user } = useContext(UserContext);

  if (!user) return <Navigate to="/login" />;

  return (
    <div className="min-h-screen flex bg-slate-50">
      <Sidebar isOpen={isSidebarOpen} toggle={() => setIsSidebarOpen(!isSidebarOpen)} />
      <div className="flex-1 lg:ml-64 flex flex-col">
        <Header toggleSidebar={() => setIsSidebarOpen(true)} />
        <main className="flex-1 p-4 lg:p-8 animate-in fade-in duration-500">
          {children}
        </main>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const handleAuth = (user: User) => {
    setCurrentUser(user);
  };

  return (
    <UserContext.Provider value={{ user: currentUser, setUser: setCurrentUser }}>
      <HashRouter>
        <Routes>
          <Route 
            path="/login" 
            element={currentUser ? <Navigate to="/" /> : <Login onLogin={handleAuth} />} 
          />
          <Route 
            path="/register" 
            element={currentUser ? <Navigate to="/" /> : <Register onRegister={handleAuth} />} 
          />
          <Route 
            path="/" 
            element={
              currentUser ? (
                <Navigate to={currentUser.role === UserRole.ADMIN_MASTER ? "/saas-admin" : "/dashboard"} />
              ) : (
                <Navigate to="/login" />
              )
            } 
          />
          <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
          <Route path="/agenda" element={<Layout><Agenda /></Layout>} />
          <Route path="/patients" element={<Layout><Patients /></Layout>} />
          <Route path="/professionals" element={<Layout><Professionals /></Layout>} />
          <Route path="/billing" element={<Layout><Billing /></Layout>} />
          <Route path="/saas-admin" element={<Layout><SaaSAdmin /></Layout>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </HashRouter>
    </UserContext.Provider>
  );
};

export default App;

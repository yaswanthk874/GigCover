import React from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import Login from './pages/Login';
import Claims from './pages/Claims';
import AdminPanel from './pages/AdminPanel';

function Navigation() {
  const location = useLocation();
  const isAdmin = location.pathname.includes('/admin');
  
  // Hide nav on login page
  if (location.pathname === '/' || location.pathname === '/login') return null;

  return (
    <nav className="border-b border-white/10 glass-effect rounded-none sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand to-orange-400 flex items-center justify-center font-bold text-lg">G</div>
              <span className="font-bold text-xl tracking-tight">GigCover</span>
            </div>
            
            <div className="hidden md:flex items-center gap-1 mt-1">
              {!isAdmin ? (
                <>
                  <Link to="/dashboard" className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${location.pathname === '/dashboard' ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>Dashboard</Link>
                  <Link to="/claims" className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${location.pathname === '/claims' ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>My Claims</Link>
                </>
              ) : (
                <Link to="/admin" className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors bg-white/10 text-white`}>Admin Control</Link>
              )}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400 font-medium">
              {isAdmin ? 'System Admin' : 'Hello, Rahul Das'}
            </span>
            <div className={`w-9 h-9 rounded-full bg-gray-800 border ${isAdmin ? 'border-orange-500' : 'border-white/20'}`}></div>
            <Link to="/login" className="text-xs text-brand hover:text-orange-400 ml-2">Logout</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

function MainLayout({ children }) {
  const location = useLocation();
  const isLogin = location.pathname === '/' || location.pathname === '/login';
  
  return (
    <div className="min-h-screen bg-dark-bg selection:bg-brand selection:text-white">
      <Navigation />
      <main className={isLogin ? "" : "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"}>
        {children}
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/claims" element={<Claims />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;

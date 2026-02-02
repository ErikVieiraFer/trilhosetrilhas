import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Map,
  Images,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink
} from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'

const AdminLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const { user, signOut } = useAuth()
  const location = useLocation()

  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024)

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const collapsed = localStorage.getItem('sidebarCollapsed') === 'true'
    setSidebarCollapsed(collapsed)
  }, [])

  const toggleSidebar = () => {
    const newState = !sidebarCollapsed
    setSidebarCollapsed(newState)
    localStorage.setItem('sidebarCollapsed', newState)
  }

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin/dashboard' },
    { icon: Map, label: 'Viagens', path: '/admin/viagens' },
    { icon: Images, label: 'Galeria', path: '/admin/galeria' },
    { icon: Settings, label: 'Configurações', path: '/admin/configuracoes' },
  ]

  const sidebarWidth = sidebarCollapsed && isDesktop ? 100 : 320

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950">

      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-blue-950/95 backdrop-blur-md border-b border-white/10">
        <div className="flex items-center justify-between px-4 h-16">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <Menu size={24} />
          </button>
          <span className="text-xl font-bold gradient-text">Trilhos & Trilhas</span>
          <div className="w-10" />
        </div>
      </header>

      {/* Overlay mobile */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full z-50
          bg-gradient-to-b from-blue-950 to-blue-900
          border-r border-white/10
          transition-all duration-300 ease-in-out
          lg:translate-x-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
        style={{ width: isDesktop ? sidebarWidth : 320 }}
      >
        <div className="flex flex-col h-full p-6">

          {/* Logo */}
          <div className="pb-6 mb-6 border-b border-white/10">
            <div className="flex items-center justify-between">
              {(!sidebarCollapsed || !isDesktop) ? (
                <Link to="/admin/dashboard" className="text-2xl font-bold gradient-text">
                  Trilhos & Trilhas
                </Link>
              ) : (
                <Link to="/admin/dashboard" className="w-full flex justify-center">
                  <span className="text-2xl font-bold gradient-text">T&T</span>
                </Link>
              )}
              <button
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden p-2 rounded-xl bg-white/10 text-white/60 hover:text-white hover:bg-white/20 transition-all"
              >
                <X size={20} />
              </button>
            </div>
            {(!sidebarCollapsed || !isDesktop) && (
              <p className="text-white/40 text-sm mt-3 hidden lg:block">Painel Administrativo</p>
            )}
          </div>

          {/* Botão toggle - Desktop */}
          <div className="hidden lg:flex justify-end mb-6">
            <button
              onClick={toggleSidebar}
              className="p-3 rounded-xl bg-white/5 text-white/60 hover:text-white hover:bg-white/10 transition-all"
              title={sidebarCollapsed ? 'Expandir menu' : 'Recolher menu'}
            >
              {sidebarCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
            </button>
          </div>

          {/* Menu Items */}
          <nav className="flex-1 space-y-2">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path
              const Icon = item.icon

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`
                    flex items-center gap-4 px-4 py-4 rounded-xl
                    transition-all group
                    ${isActive
                      ? 'bg-gradient-to-r from-cyan-500/20 to-pink-500/20 text-white border border-cyan-500/30'
                      : 'text-white/60 hover:text-white hover:bg-white/10'
                    }
                    ${sidebarCollapsed && isDesktop ? 'justify-center' : ''}
                  `}
                  title={sidebarCollapsed && isDesktop ? item.label : ''}
                >
                  <Icon size={22} className={isActive ? 'text-cyan-400' : ''} />
                  {(!sidebarCollapsed || !isDesktop) && (
                    <span className="font-medium">{item.label}</span>
                  )}
                </Link>
              )
            })}
          </nav>

          {/* User Section */}
          <div className={`
            mt-6 pt-6 border-t border-white/10
            ${sidebarCollapsed && isDesktop ? 'text-center' : ''}
          `}>
            <div className="glass rounded-2xl p-4">
              {(!sidebarCollapsed || !isDesktop) ? (
                <>
                  <p className="text-white/40 text-sm mb-1">Logado como</p>
                  <p className="text-white font-medium text-sm truncate mb-4">{user?.email}</p>

                  <div className="space-y-2">
                    <a
                      href={import.meta.env.VITE_SITE_URL || 'http://localhost:5173'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-white/10 text-white/70 hover:text-white hover:bg-white/20 transition-all text-sm"
                    >
                      <ExternalLink size={16} />
                      Ver site
                    </a>

                    <button
                      onClick={signOut}
                      className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-all text-sm"
                    >
                      <LogOut size={16} />
                      Sair
                    </button>
                  </div>
                </>
              ) : (
                <button
                  onClick={signOut}
                  className="w-full p-2 rounded-xl bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-all"
                  title="Sair da conta"
                >
                  <LogOut size={20} className="mx-auto" />
                </button>
              )}
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main
        className="lg:ml-0 min-h-screen transition-all duration-300"
        style={{ marginLeft: isDesktop ? sidebarWidth : 0 }}
      >
        <div className="pt-20 lg:pt-8 px-6 md:px-10 lg:px-16 pb-10">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  )
}

export default AdminLayout

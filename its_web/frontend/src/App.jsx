import {useState} from 'react'
import Sidebar from './components/layouts/Sidebar'
import Header from './components/layouts/Header'
import Dashboard from './components/Dashboard/Dashboard'
import SettingsPage from './components/SettingsPage/SettingsPage'
import TrafficManagement from './components/TrafficManagement/TrafficManagement'
import OfficerManagement from './components/OfficerManagement/OfficerManagement'
import HelpCenter from './components/HelpCenter/HelpCenter'


const BACKEND_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

function App() {



  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(true)

  return (
    <div className={`min-h-screen bg-gradient-br from-slate-50 via-blue-50
    to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-950
    transition-all duration-500 ${darkMode && 'dark'}`}>
      <div className='flex h-screen overflow-hidden'>
        <Sidebar collapsed={sidebarCollapsed} onToggle={()=>setSidebarCollapsed(!sidebarCollapsed)}
        currentPage={currentPage} onPageChange={setCurrentPage} />
        <div className='flex-1 flex flex-col overflow-hidden'>
          <Header sidebarCollapsed={sidebarCollapsed} onToggleSidebar={()=>setSidebarCollapsed(!sidebarCollapsed)}
          darkMode={darkMode}  toggleDarkMode={()=>setDarkMode(!darkMode)} />
          <main className={`transition-colors duration-500 flex-1 overflow-y-auto bg-slate-200 dark:bg-gray-950 backdrop-blur-2xl
             ${darkMode && 'dark'}`}>
            <div className='space-y-6'>
              {currentPage === 'dashboard' && < Dashboard />}
              {currentPage === 'settings' && < SettingsPage />}
              {currentPage === 'tickets_management' && < TrafficManagement />}
              {currentPage === 'Officer_management' && < OfficerManagement />}
              {currentPage === 'help_center' && < HelpCenter />}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

export default App

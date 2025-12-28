import {useState} from 'react'
import {
  BarChart3,
  ChevronDown,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  LucideTrainTrack,
  Paperclip,
  Settings,
  Ticket,
  User2,
  UserX2,
  Zap
} from 'lucide-react'


  const MenuItems = [
    {
      id: 'dashboard',
      icon: LayoutDashboard,
      label: 'Dashboard',
      active: true,
      badge: 'New',
    },
    {
      id: 'analytics',
      icon: BarChart3,
      label: 'Analytics',
      active: false,
      submenu: [
        {id: 'overview', label: 'Overview'},
        {id: 'reports', label: 'Reports'},
        {id: 'statistics', label: 'Statistics'},
      ],
    },
    {
      id: 'tickets_management',
      icon: Ticket,
      label: 'Tickets Management',
      active: false,
    },
    {
      id: 'Officer_management',
      icon: UserX2,
      label: 'Officer Management',
      active: false,
    },
  ]

const generalSidebarItems = [
  {
    id: 'settings',
    icon: Settings,
    label: 'Settings',
    active: false
  },
  {
    id: 'help_center',
    icon: HelpCircle,
    label: 'Help',
    active: false
  },
]


function Sidebar({ collapsed,currentPage, onPageChange }) {

  const [expandItem, setExpandItem] = useState(new Set(['']))
  const toggleExpandItem = (itemId) => {
    const newExpandedItem = new Set(expandItem)
    if (newExpandedItem.has(itemId)) {
      newExpandedItem.delete(itemId)
    } else {
      newExpandedItem.add(itemId)
    }
    setExpandItem(newExpandedItem)
  }

  return (
    <div className={`transition-normal duration-300
    bg-white/80 dark:bg-slate-950 backdrop-blur-xl border-r border-slate-200/50
    dark:border-slate-700/50 flex flex-col relative z-10 ${collapsed ? 'w-20' : 'w-70'}`}>
      {/* logo */}
      <div className='px-6 py-4 border-b border-slate-300/50 dark:border-slate-900'>
        <div className='flex items-center space-x-3'>
          <div className='w-10 h-10 bg-linear-to-r from-blue-500 to-purple-900 rounded-xl
          flex items-center justify-center shadow-lg'>
            < LucideTrainTrack className='w-6 h-6 text-white'/>
          </div>
          {/* Conditional renderer */}
         {!collapsed && (
           <div >
            <h1 className='text-xl font-bold text-slate-900 dark:text-slate-100'>ITS</h1>
            <p className='text-xs font-medium text-slate-500 dark:text-slate-400'>Admin Panel</p>
          </div>
         )}
        </div>
      </div>
      {/* navigations */}
      <nav className='flex-1 p-4 space-y-2 overflow-y-auto '>
        <p className='text-xs text-slate-700 dark:text-slate-300 p-1'>Menu</p>
        {MenuItems.map((item)=>{
          return (
            <div key={item.id}>
              <button
                className={`w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200
                  ease-in-out cursor-pointer
                  ${currentPage === item.id ? 'bg-linear-to-r from-blue-500 to-purple-700 text-white shadow-lg shadow-blue-500/50' : 'text-slate-600 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/50'}`}
                onClick={() => {
                  if (item.submenu) {
                    toggleExpandItem(item.id)
                  } else {
                    onPageChange(item.id)
                  }
                }}>
              <div className='flex items-center space-x-3'>
                <item.icon className='w-5 h-5 dark:text-white' />
                {!collapsed && (
                  <span className='text-sm font-medium text-slate-800 dark:text-white'>{item.label}</span>
                )}
                {!collapsed && item.badge && (
                    <span className={`text-xs bg-blue-100 text-blue-800 dark:bg-blue-800/20
                    dark:text-blue-400 px-2 py-0.5 rounded-full font-medium`}>
                      {item.badge}
                    </span>
                )}
              </div>
              {!collapsed && item.submenu && <ChevronDown className={`w-4 h-4 transition-transform dark:text-white`} />}
          </button>
          {/* submenu */}
      {!collapsed && item.submenu && expandItem.has(item.id) && (
        <div className='ml-6 mt-1 space-y-1'>
          {item.submenu.map((submenuItem) => (
            <button
              key={submenuItem.id}
              className={`w-full text-left transition-all duration-500 ease-in-out px-4 py-2 rounded-lg text-slate-600 dark:text-slate-200 hover:text-slate-100 hover:bg-slate-100
                dark:hover:bg-slate-800/50 text-sm ${
                currentPage === submenuItem.id
                  ? 'bg-blue-800 text-white'
                  : 'text-slate-700 dark:text-slate-200'
              }`}
              onClick={() => onPageChange(submenuItem.id)}
            >
              {submenuItem.label}
            </button>
          ))}
        </div>
      )}
            </div>
          )

        })}
        <div className='py-2'></div>
        <p className='text-xs text-slate-700 dark:text-slate-300 '>General</p>
        {generalSidebarItems.map((item)=>{
          return (
            <div key={item.id}>
              <button
                className={`w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200 ease-in-out cursor-pointer ${currentPage === item.id || item.active ? 'bg-linear-to-r from-blue-500 to-purple-700 text-white shadow-lg shadow-blue-500/25' : 'text-slate-600 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/50'}`}
                onClick={() => {
                  if (item.submenu) {
                    toggleExpandItem(item.id)
                  } else {
                    onPageChange(item.id)
                  }
                }}>
              <div className='flex items-center space-x-3'>
                <item.icon className='w-5 h-5 dark:text-white' />
                {!collapsed && (
                  <span className='text-sm font-medium text-slate-800 dark:text-white'>{item.label}</span>
                )}
                {!collapsed && item.badge && (
                    <span className={`text-xs bg-blue-100 text-blue-800 dark:bg-blue-800/20
                    dark:text-blue-400 px-2 py-0.5 rounded-full font-medium`}>
                      {item.badge}
                    </span>
                )}
              </div>
              {!collapsed && item.submenu && <ChevronDown className={`w-4 h-4 transition-transform dark:text-white`} />}
          </button>
            </div>
          )
        })}
      </nav>
      {/* user profile */}
      {!collapsed && (
        <div className='p-4 border-t border-slate-300/50 dark:border-slate-900'>
          <div className='flex items-center space-x-3 p-3 rounded-xl bg-slate-300 dark:bg-slate-900 transition-colors duration-500'>
            <img src='https://i.pravatar.cc/300' alt='user' className='w-10 h-10 rounded-full ring-2 ring-blue-400'/>
            <div className='flex-1 min-w-0'>
              <div className='flex-1 min-w-0'>
                <p className='text-sm font-medium text-slate-800 dark:text-white truncate'>Matheus Nelago</p>
                <p className='text-xs text-slate-500 dark:text-slate-500 truncate'>Administrator</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Sidebar

import {useState} from 'react'
import { Menu, Search, Filter, Sun, Bell, Settings, MoonStar} from 'lucide-react'
import Notification from '../notificationSection/Notification';
import SettingsButton from '../SettingsPage/SettingsButton';

function Header({onToggleSidebar, toggleDarkMode, darkMode, notChildren, settChildren }) {
    const [open, setOpen] = useState(false);
    const [openSettings, setOpenSettings] = useState(false);

    const handleToggle = () => {
        setOpen(!open);
    };
    const SettingsToggle = () => {
        setOpenSettings(!openSettings);
    };

  return (
    <div className={`relative bg-white/80 dark:bg-slate-950 backdrop-blur-xl border-b border-slate-200/50
    dark:border-slate-900 px-6 py-4 transition-colors duration-500 z-0 overflow-hidden ${darkMode && 'dark'}`}>
        <div className='flex items-center justify-between'>
            {/* left side */}
            <div className='flex items-center space-x-4 '>
                <button className='p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100
                dark:hover:bg-slate-800 transition-colors cursor-pointer' onClick={onToggleSidebar}>
                    <Menu className='w-5 h-5 ' />
                </button>
                <div className='hidden md:block'>
                    <h1 className='text-1xl font-black text-slate-800 dark:text-white'>Dashboard</h1>
                    <p className='text-sm text-slate-500 dark:text-slate-400'>Welcome back, Matheus!</p>
                </div>
            </div>
            {/* center */}
            <div className='flex-1 max-w-md mx-8'>
                <div className='relative'>
                    <Search className='w-3 h-4 absolute left-3 top-1/2 transform -translate-y-1/2
                    text-slate-400 '/>
                    <input type='text' placeholder='Search...' className='w-full pl-10 pr-4
                    py-2.5 bg-slate-100 dark:bg-slate-800 border-0 border-slate-200 dark:border-slate-200
                    rounded-xl text-slate-800 dark:text-white placeholder-slate-500 focus:outline-none
                    focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-500 ease-in-out h-10' />
                    <button>
                        <Filter className='absolute right-2 top-1/2 transform -translate-y-1/2 p-1.5
                        text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 cursor-pointer'/>
                    </button>
                </div>
            </div>
            {/* right side */}
            <div className='flex items-center space-x-3'>
                {/* quick actions */}

                {/* toggle light/dark */}
                <button className='p-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100
                dark:hover:bg-slate-800 transition-colors duration-500 ease-in-out cursor-pointer' onClick={toggleDarkMode}>
                    {darkMode ? < Sun className='w-5 h-5 ' /> : < MoonStar className='w-5 h-5 ' />}
                </button>
                {/* notifications */}
                <div>
                    <button className='p-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100
                    dark:hover:bg-slate-800 transition-colors ease-in-out cursor-pointer' onClick={handleToggle}>
                        < Bell className='w-5 h-5 ' />
                        <span className='absolute top-6 w-2 h-2 bg-red-600 text-white text-xs rounded-full
                        flex items-center justify-center'></span>
                    </button>
                    <div>
                        <Notification open={open} onClose={() => setOpen(false)}>
                            {notChildren}
                        </Notification>
                    </div>
                </div>


                {/* settings */}
                <div>
                    <button className='p-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100
                    dark:hover:bg-slate-800 transition-colors ease-in-out cursor-pointer' onClick={SettingsToggle}>
                        < Settings className='w-5 h-5 ' />
                    </button>
                    <div>
                        <SettingsButton open={openSettings} onCloseSettings={() => setOpenSettings(false)}>
                            {settChildren}
                        </SettingsButton>
                    </div>

                </div>

                {/* user profile */}
                <div className='flex items-center space-x-3 pl-3 border-l border-slate-300 dark:border-slate-799'>
                    <img src='https://i.pravatar.cc/300' alt='User Avatar' className='w-8 h-8 rounded-full ring-2
                    ring-blue-500'/>
                </div>

            </div>
        </div>
    </div>
  )
}

export default Header

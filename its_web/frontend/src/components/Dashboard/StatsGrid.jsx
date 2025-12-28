


import { React } from 'react'
import {
  LucideMessageSquareWarning,
  TicketCheck,
  TicketIcon,
  User } from 'lucide-react'

const mainStatsItem = [
  {
    id: 'issued_tickets',
    icon: TicketCheck,
    name: 'Issued Tickets',
    value: Math.floor(Math.random() * 100),
    color: '#ef4444',
  },
  {
    id: 'paid_tickets',
    icon: TicketCheck,
    name: 'Paid Tickets',
    value: Math.floor(Math.random() * 70),
    color: '#06b6d4',
  },
  {
    id: 'contested_tickets',
    icon: TicketCheck,
    name: 'Contested Tickets',
    value: Math.floor(Math.random() * 30),
    color: '#b820d3',
  },
  {
    id: 'active_officers',
    icon: TicketCheck,
    name: 'Active Officers',
    value: Math.floor(Math.random() * 50),
    color: '#f59e0b',
  },
]

  export default function StatsGrid() {
  return (
    <div className='bg-slate-300 dark:bg-slate-800 rounded-sm p-2'>
      <div className='p-2'>
        <h2 className='text-xl text-slate-800 dark:text-slate-300 font-bold'>System Overview</h2>
      </div>
      <div>
        <div className="grid grid-cols-1 gap-4 px-4 mt-2 sm:grid-cols-4 sm:px-2">
          {mainStatsItem.map((stats) => {
            return (
              <div key={stats.id} className="flex items-center bg-slate-400 dark:bg-slate-600 rounded-sm overflow-hidden shadow">
                <div className={`m-2 p-4 text-slate-800 dark:text-slate-200 ` } style={{background: stats.color}}>
                  <stats.icon className='w-fit h-fit' />
                </div>
                <div className="px-2 text-slate-800 dark:text-slate-100">
                  <h3 className="text-xs tracking-wider">{stats.name}</h3>
                  <p className="text-xl">{stats.value}</p>
                </div>
              </div>
            )
          })}
      </div>
      </div>
    </div>

  )
}


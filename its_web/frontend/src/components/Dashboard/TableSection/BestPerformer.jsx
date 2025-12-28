import React from 'react'
import {ArrowUpRightIcon, Crown} from 'lucide-react'


function BestPerformer() {
  return (
    <div className='p-6 bg-slate-300 dark:bg-slate-800 rounded-2xl backdrop-blur-2xl transition-colors
    duration-500'>
      <div className="mb-6 flex justify-between">
        <h3 className="text-xl font-bold text-slate-700 dark:text-slate-300 transition-colors duration-500">
          Best Performer
        </h3>
        <button className='text-slate-200 dark:text-slate-100 bg-slate-500 dark:bg-cyan-600
           p-2 rounded-full backdrop-blur-3xl hover:bg-blue-400 transition-colors duration-500 ease-in-out
           cursor-pointer'>
            < ArrowUpRightIcon className='w-3 h-3' />
        </button>

      </div>
      <div className='flex flex-col md:flex-col gap-2 items-center'>
        <div>
          < Crown className='w-4 h-4 text-yellow-500 dark:text-yellow-400' />
        </div>
        <div>
          <img src='https://i.pravatar.cc/300' alt='user' className='w-40 h-40 rounded-full ring-2 ring-yellow-400 mb-4'/>
        </div>
        <div className='flex items-center justify-between gap-2'>
          <h3 className='text-xl font-semibold text-slate-700 dark:text-slate-300'>
            Matheus Nelago
          </h3>

        </div>
        <div>
          <h3 className='text-sm font-semibold text-slate-700 dark:text-slate-300'>Badge No: 2819</h3>
        </div>
        <div>
          <h3 className='text-sm font-semibold text-slate-700 dark:text-slate-300'>Tickets Issued: 53</h3>
        </div>
      </div>
    </div>
  )
}

export default BestPerformer

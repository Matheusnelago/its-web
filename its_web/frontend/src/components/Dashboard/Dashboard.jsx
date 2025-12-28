import React from 'react'
import StatsGrid from './StatsGrid'
import ChartStats from './ChartStats/ChartStats'
import Table from './TableSection/Table'
import BestPerformer from './TableSection/BestPerformer'

export default function Dashboard() {
  return (
    <div className='space-y-6 p-6'>
      {/* Stats Grid */}
      < StatsGrid />
      < ChartStats />

      <div className='grid grid-cols-1 xl:grid-cols-3 gap-6'>
        <div className='xl:col-span-2'>
          < Table />
        </div>
        <div className='space-y-6'>
          < BestPerformer />
        </div>
      </div>
    </div>
  )
}


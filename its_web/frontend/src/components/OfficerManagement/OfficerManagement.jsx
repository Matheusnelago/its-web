import {useState, useEffect} from 'react'
import axios from 'axios'
import {
  Search, Filter,
  Table, ListFilter,
  Plus, Settings2,
  List, SearchIcon,
  UserCircle2, Orbit,
  LucideSatelliteDish,
  Calendar1Icon, Badge,
  ChevronDown,
  ArrowLeft,
  ArrowRight, } from 'lucide-react'



  function OfficerManagement() {
  const endpoint = 'http://localhost:8000/api/officers/'
  const [officerData, setOfficerData] = useState([])
  const fetchData = async() => {
    console.log(fetchData)
    const response = await axios.get(endpoint)
    const {data} = response
    setOfficerData(data)
    return data
  }

    useEffect(() => {
      fetchData()
    }, );
  return (
    <div className='bg-slate-300 dark:bg-slate-800 p-4 transition-colors duration-500 ease-in-out'>
      <div className='flex items-center justify-between'>
        <div className='flex-1 flex-col gap-2'>
          <h3 className='text-xl font-bold text-slate-700 dark:text-slate-300'>User Management</h3>
          <p className='text-xs text-slate-700 dark:text-slate-300'>Manage users data and permissions</p>
        </div>
      </div>
      <div className='mt-10 pb-3 border-b border-slate-400 dark:border-slate-700'>
        <div className='flex flex-row justify-between'>
          <div className='flex items-center justify-between gap-4'>
            <button className='py-0.5 px-4 border border-slate-400 dark:border-slate-700 text-xs font-semibold text-slate-700
            dark:text-slate-300 rounded-2xl flex items-center justify-between gap-2 bg-linear-to-r hover:from-blue-500 hover:to-purple-500
            transition-colors duration-500 ease-in-out'>
              <span className='text-slate-700 dark:text-slate-300'>
                < Table className='w-3 h-3' />
              </span>
              Table
            </button>
            <button className='py-0.5 px-4 border border-slate-400 dark:border-slate-700 text-xs font-semibold text-slate-700
            dark:text-slate-300 rounded-2xl flex items-center justify-between gap-2 bg-linear-to-r hover:from-blue-500 hover:to-purple-500
            transition-colors duration-500 ease-in-out'>
              <span className='text-slate-700 dark:text-slate-300'>
                < List className='w-3 h-3' />
              </span>
              List
            </button>
          </div>

          <div className='flex items-center justify-between gap-4'>
            <button className='py-0.5 px-4 border border-slate-400 dark:border-slate-700 text-xs font-semibold text-slate-700
            dark:text-slate-300 rounded-2xl flex items-center justify-between gap-2 bg-linear-to-r hover:from-blue-500 hover:to-purple-500
            transition-colors duration-500 ease-in-out'>
              <span className='text-slate-700 dark:text-slate-300'>
                < Settings2 className='w-3 h-3' />
              </span>
              Hide
            </button>
            <div className='py-0.5 px-4 text-xs font-semibold text-slate-700
            dark:text-slate-300 rounded-2xl flex items-center justify-between'>
              <div className='relative'>
                <Search className='w-3 h-3 absolute left-3 top-1/2 transform -translate-y-1/2
                text-slate-400 '/>
                <input type='text' placeholder='Search' className='w-25 pl-10 pr-4
                py-2 bg-slate-200 dark:bg-slate-800 border border-slate-400 dark:border-slate-700
                rounded-xl text-slate-700 dark:text-slate-300 placeholder-slate-500 focus:outline-none
                focus:ring-1 focus:ring-blue-500 focus:border-transparent transition-all duration-500 ease-in-out h-5.5' />
              </div>
            </div>

            <button className='py-0.5 px-4 border border-slate-400 dark:border-slate-700 text-xs font-semibold text-slate-700
            dark:text-slate-300 rounded-2xl flex items-center justify-between gap-2 bg-linear-to-r hover:from-blue-500 hover:to-purple-500
            transition-colors duration-500 ease-in-out'>
              <span className='text-slate-700 dark:text-slate-200'>
                < Plus className='w-3 h-3' />
              </span>
              Add User
            </button>
          </div>
        </div>
      </div>
      <div className=''>
        <table className='w-full table-fixed'>
          <thead>
            <tr className="border-b  border-slate-700/50 dark:border-slate-200/50">
                <th className="w-1/4 py-3 px-6 border-r border-slate-700/50 dark:border-slate-200/50 text-left text-slate-600
                dark:text-slate-200 font-semibold text-sm">
                  <span className='flex items-center gap-3'>
                    <h3>Full name</h3>
                  </span>
                </th>
                <th className="w-1/4 py-3 px-6 border-r border-slate-700/50 dark:border-slate-200/50 text-left text-slate-600
                 dark:text-slate-200 font-semibold text-sm">
                  <span className='flex items-center gap-3'>
                    < Badge className='w-4 h-4' />
                    <h3>Badge</h3>
                  </span>
                 </th>
                <th className="w-1/4 py-3 px-6 border-r border-slate-700/50 dark:border-slate-200/50 text-left text-slate-600
                 dark:text-slate-200 font-semibold text-sm">
                  <span className='flex items-center gap-3'>
                    < UserCircle2 className='w-4 h-4' />
                    <h5>Roles</h5>
                    < ChevronDown className='w-4 h-4' />
                  </span>
                </th>
                <th className="w-1/4 py-3 px-6 border-r border-slate-700/50 dark:border-slate-200/50 text-left text-slate-600
                 dark:text-slate-200 font-semibold text-sm">
                  <span className='flex items-center gap-3'>
                    < Orbit className='w-4 h-4' />
                    <h3>Actions</h3>
                  </span>
                 </th>
                <th className="w-1/4 py-3 px-6 border-r border-slate-700/50 dark:border-slate-200/50 text-left text-slate-600
                 dark:text-slate-200 font-semibold text-sm">
                  <span className='flex items-center gap-3'>
                    < LucideSatelliteDish className='w-4 h-4' />
                    <h3>Status</h3>
                  </span>
                 </th>
                <th className="w-1/4 py-3 px-6 text-left text-slate-600  dark:text-slate-200 font-semibold text-sm">
                  <span className='flex items-center gap-3'>
                    < Calendar1Icon className='w-4 h-4' />
                    <h3>Joined Date</h3>
                  </span>
                </th>
            </tr>
        </thead>
        <tbody className="text-slate-200">
              {officerData.map((value) => {
                return (
                  <tr className='' key={value.id}>
                    <td className="py-3 px-2 text-xs text-slate-700 dark:text-slate-200  border-b border-r border-slate-600
                    dark:border-slate-600">
                      <span className='flex items-center'>
                        <img src='https://i.pravatar.cc/300' alt='User Avatar' className='w-4 h-4 rounded-full ring-2
                    ring-blue-500 mr-2'/>
                        {value.name}
                      </span>
                    </td>
                    <td className="py-3 px-6 text-xs text-slate-700 dark:text-slate-200  border-b border-r border-slate-600
                    dark:border-slate-600 truncate">{value.badge}</td>
                    <td className="py-3 px-6 text-xs text-slate-700 dark:text-slate-200  border-b border-r border-slate-600
                    dark:border-slate-600 truncate">{value.role}</td>
                    <td className="py-3 px-6 text-xs text-slate-700 dark:text-slate-200  border-b border-r border-slate-600
                    dark:border-slate-600 truncate">{value.action}</td>
                    <td className="py-3 px-6 text-xs text-slate-700 dark:text-slate-200  border-b border-r border-slate-600
                    dark:border-slate-600">
                        <span className={`py-1 px-2 rounded-full text-white ${value.active == true ? 'bg-green-500' : 'bg-slate-500/80'}`}>
                          {value.active ? 'active' : 'inactive'}
                        </span>
                    </td>
                    <td className="py-3 px-6 text-xs text-slate-700 dark:text-slate-300  border-b border-slate-600
                    dark:border-slate-600">{value.date}</td>
                  </tr>
                )
              })}

        </tbody>
        </table>
      </div>

      {/*Pagenation*/}

      <div className='flex items-center justify-between mt-8 border-t border-slate-400 dark:border-slate-600 py-2'>
        <div className='text-slate-700 dark:text-slate-300 bg-gray-400 dark:bg-gray-600
        bg-linear-to-r hover:from-blue-500 hover:to-purple-500 transition-colors duration-500 ease-in-out rounded-sm'>
          <span className='flex items-center justify-between gap-4 py-2 px-4'>
            < ArrowLeft className='w-4 h-4' />
            <p className='text-sm'>Previous</p>
          </span>
        </div>
        <div className='flex items-center justify-between gap-2'>
          <div className='bg-gray-400 dark:bg-gray-600 rounded-sm px-2'>
            <span className='text-slate-700 dark:text-slate-300 text-xs'>1</span>
          </div>
          <span className='text-slate-700 dark:text-slate-300'>/</span>
          <div className='bg-gray-400 dark:bg-gray-600 rounded-sm px-2'>
            <span className='text-slate-700 dark:text-slate-300 text-xs'>1</span>
          </div>

        </div>
        <div className='text-slate-700 dark:text-slate-300 bg-gray-400 dark:bg-gray-600 rounded-sm
        bg-linear-to-r hover:from-blue-500 hover:to-purple-500 transition-colors duration-500 ease-in-out gap-2'>
          <span className='flex items-center justify-between gap-4 py-2 px-4'>
            <p className='text-sm'>Next</p>
            < ArrowRight className='w-4 h-4' />
          </span>
        </div>
      </div>
    </div>
  )
}

export default OfficerManagement

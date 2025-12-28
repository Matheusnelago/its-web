import React from 'react'
import {
    Search,
    Filter,
    BookOpen,
    Plus,
    Minus
} from 'lucide-react'

import {
  Accordion,
  AccordionHeader,
  AccordionBody,
} from "@material-tailwind/react";


const accordionItems = [
    {id: '0', title: 'What is your refund policy?', content: 'none'},
    {id: '1', title: 'How do I change my subscription plan?', content: 'why'},

]




function HelpCenter() {
    const [expanded, setExpand] = React.useState(false);


  return (
    <div className='space-y-4 p-6'>
        <div className='bg-slate-300 dark:bg-gray-900 rounded-xl p-4 transition-colors duration-500'>
            <div className='flex-1 items-center justify-items-center py-4'>
                <div className='p-4 rounded-full transition-colors duration-500 bg-slate-600 dark:bg-slate-950  shadow-lg shadow-purple-800 dark:shadow-blue-700
                 mb-6'>
                    < BookOpen className='w-5 h-5 text-slate-100' />
                </div>
                <h3 className='text-3xl text-slate-700 dark:text-slate-300 font-semibold mb-2 text-shadow-blue-950'>
                    How can we help you?
                </h3>
                <p className='text-sm text-slate-700 dark:text-slate-200'>
                    Discover the road with us, my god that was cringe af, you need to get a slogen asap?
                </p>
                <div className='mt-10'>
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
                </div>
                <p className='text-xs text-blue-600 mt-4'>Not sure what to search?</p>
            </div>
        </div>

        <div className='space-y-6 p-6'>
            <div className='flex-1 items-center justify-items-center'>
                <h2 className='text-4xl font-bold text-slate-700 dark:text-slate-300 mb-2'>FAQ</h2>
                <p className='text-sm text-slate-700 dark:text-slate-300 '>Frequently Asked Questions</p>
            </div>

            <div className='mt-8'>
                {accordionItems.map((item) =>{
                    return (
                        <div key={item.id} className='flex items-center justify-center m-4'>
                            <div className="transition-colors duration-500 shadow-sm cursor-pointer bg-slate-300 dark:bg-slate-800 w-1/2 " onClick={()=>setExpand(!expanded)}>
                                <div className="px-6  text-left items-center h-10 select-none flex justify-between flex-row">
                                    <h5 className="flex-1 text-sm font-semibold text-slate-700 dark:text-slate-300">
                                    {item.title}
                                    </h5>
                                    <div className="flex-none pl-2">{expanded && item.id ? <Minus className='w-4 h-4 text-slate-700 dark:text-slate-300'/> :
                                    <Plus className='w-4 h-4 text-slate-700 dark:text-slate-300'/>}</div>
                                </div>
                                <div className={`px-6 pt-0 overflow-hidden transition-all
                                    duration-500 ease-in-out ${expanded ? "max-h-50 border-t border-t-slate-300" : "max-h-0"}`}>
                                    <p className="py-4 text-left text-slate-700 dark:text-slate-300">
                                    {item.content}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>

        </div>
    </div>
  )
}

export default HelpCenter

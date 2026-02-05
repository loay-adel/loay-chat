import Image from 'next/image'
import React from 'react'
import { MessageSquareMore,Bell,Search } from 'lucide-react';
import { Input } from "@/components/ui/input"
const Header = () => {
  return (
    <div className='dark:bg-slate-50 text-gray-800  p-4'>
        <div className="flex justify-between">
        <div className='flex items-center gap-2.5'>

        <Image src="/mylogo.png" alt="" width={40} height={40} className='rounded-full' />
        <h1 className='text-2xl font-bold'>Loay</h1>
        </div>
        <div className='flex items-center gap-4'>
            <div className='relative'>
            <Input className="bg-gray-400 border-2 border-red-500 " />
            <Search className='absolute top-2.5 left-2 w-4 h-4'/>
            </div>
            <Bell />
            <MessageSquareMore />
            <Image src="/avatar.jpg" alt="" width={40} height={40} className='rounded-full' />
        </div>
        </div>
    </div>
  )
}

export default Header
"use client"
import useAuth from '@/data/hooks/useAuth'
import MenuItem from './MenuItem'
import { IconBrandGoogle } from '@tabler/icons-react'

export default function Menu() {

  const {loginGoogle} = useAuth()

  return (
    <div className='flex gap-2'>
      <MenuItem url='#inicio' className='hidden sm:flex select-none'>Início</MenuItem>
      <MenuItem url='#vantagens' className='hidden sm:flex select-none'>Vantagens</MenuItem>
      <MenuItem url='#depoimentos' className='hidden sm:flex select-none'>Depoimentos</MenuItem>
      <MenuItem className='bg-linear-to-r from-emerald-500 to-cyan-600 select-none' onClick={loginGoogle}>
      <div className='flex items-center gap-2 text-zinc-100'>
        <IconBrandGoogle size={18}/>
        <span>Login</span>
      </div>
      </MenuItem>
    </div>
  )
}

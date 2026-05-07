'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { RiSearchLine } from 'react-icons/ri';

export default function MiddleNav() {
  const [query, setQuery] = useState('');

  return (
    <div className='relative overflow-hidden border-b border-white/10 bg-[linear-gradient(to_right,#001219,#003566,#005f73,#14532d,#001219)]'>
      {/* Glow fundo */}
      <div className='absolute left-0 top-0 h-52 w-52 rounded-full bg-green-500/20 blur-3xl'></div>

      <div className='absolute right-0 top-0 h-52 w-52 rounded-full bg-blue-500/20 blur-3xl'></div>

      <div className='absolute left-1/2 top-0 h-40 w-40 -translate-x-1/2 rounded-full bg-yellow-400/10 blur-3xl'></div>

      {/* Linha brilho */}
      <div className='absolute top-0 h-[1px] w-full bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-60'></div>

      {/* Conteúdo */}
      <div className='relative z-10 flex items-center justify-between gap-6 px-[6%] py-5 lg:px-[10%]'>
        {/* Logo */}
        <Link
          href='/'
          className='text-3xl font-black tracking-wider text-white transition duration-300 hover:scale-105 lg:text-4xl'
        >
          Copa
          <span className='text-yellow-400 drop-shadow-[0_0_8px_rgba(255,255,0,0.8)]'>
            Brasil
          </span>
        </Link>

        {/* Search */}
        <div className='mx-4 hidden flex-1 lg:flex lg:max-w-xl'>
          <div className='relative flex w-full items-center overflow-hidden rounded-xl border border-white/10 bg-white/10 backdrop-blur-xl transition duration-300 hover:border-yellow-400/40'>
            <input
              type='text'
              placeholder='Buscar produtos ou marcas...'
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className='w-full bg-transparent px-4 py-3 text-sm text-white placeholder:text-gray-300 outline-none'
            />

            <button className='px-4 text-xl text-yellow-400 transition hover:scale-110'>
              <RiSearchLine />
            </button>
          </div>
        </div>

        {/* Suporte */}
        <div className='hidden items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-3 py-1.5 backdrop-blur-xl transition duration-300 hover:border-yellow-400/30 lg:flex'>
          <div className='flex h-10 w-10 items-center justify-center rounded-full bg-yellow-400/20'>
            <Image
              src='/suporte.png'
              alt='Suporte'
              width={20}
              height={20}
              className='object-contain'
            />
          </div>

          <div className='flex flex-col leading-tight'>
            <span className='text-[10px] font-semibold tracking-[2px] text-yellow-400'>
              SUPORTE 24H
            </span>

            <h1 className='text-sm font-bold text-white'>
              12 99999-5555
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
}
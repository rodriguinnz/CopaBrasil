'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  RiArrowDownSLine,
  RiCloseLine,
  RiMenuLine,
} from 'react-icons/ri';
import { BsCart3 } from 'react-icons/bs';
import {
  BsInstagram,
  BsFacebook,
  BsWhatsapp,
} from 'react-icons/bs';

type NavLink = {
  label: string;
  href: string;
  dropdown?: { label: string; href: string }[];
};

const navLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Loja', href: '/' },
  { label: 'Blog', href: '/' },

  {
    label: 'Produtos',
    href: '/',
    dropdown: [
      { label: 'Roupas', href: '/roupas' },
      { label: 'Acessórios', href: '/acessorios' },
    ],
  },

  { label: 'Fale Conosco', href: '/' },
];

export default function BottomNav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [openDropdowns, setOpenDropdowns] = useState<
    Record<string, boolean>
  >({});

  const [isFixed, setIsFixed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsFixed(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleDropdown = (label: string) => {
    setOpenDropdowns((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setOpenDropdowns({});
  };

  return (
    <div
     className={`w-full bg-white/95 py-2 shadow-sm backdrop-blur-xl transition-all duration-500 ${
        isFixed ? 'fixed left-0 top-0 z-50' : ''
      }`}
    >
      <div className='flex w-full items-center justify-between px-[8%] text-gray-700 lg:px-[16%]'>
        {/* Logo Mobile */}
        <Link
          href='/'
          className='text-3xl font-bold text-blue-700 lg:hidden'
        >
          Copa<span className='text-yellow-400'>Brasil</span>
        </Link>

        {/* Logo Desktop */}
        <Link
          href='/'
          className={`text-4xl font-bold text-blue-900 ${
            isFixed ? 'hidden lg:block' : 'hidden'
          }`}
        >
          Copa<span className='text-yellow-400'>Brasil</span>
        </Link>

        {/* Menu Desktop */}
        <div className='hidden justify-center lg:flex'>
          <nav className='flex items-center gap-5'>
            {navLinks.map((link) =>
              link.dropdown ? (
                <div key={link.label} className='group relative'>
                  <Link
                    href={link.href}
                    className='flex items-center gap-1 font-bold text-black transition hover:text-green-900'
                  >
                    {link.label}

                    <RiArrowDownSLine size={16} />
                  </Link>

                  <div className='absolute left-0 top-full hidden min-w-[180px] rounded-lg border border-gray-100 bg-white p-2 shadow-xl group-hover:block'>
                    {link.dropdown.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className='block rounded-md px-4 py-2 text-black transition hover:bg-yellow-200 hover:text-lime-800'
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className='flex items-center gap-1 text-sm font-semibold text-black transition hover:text-lime-700'
                >
                  {link.label}

                  <RiArrowDownSLine size={16} />
                </Link>
              ),
            )}
          </nav>
        </div>

        {/* Desktop Right */}
        <div className='hidden items-center gap-6 lg:flex'>
          <Link
            href='/login'
            className='text-sm font-semibold text-black transition hover:text-lime-700'
          >
            Login / Cadastro
          </Link>

          <Link
            href='/carrinho'
            className='relative text-2xl text-black transition hover:text-lime-700'
          >
            <BsCart3 />

            <span className='absolute -right-2 -top-2 flex h-3 w-3 items-center justify-center rounded-full bg-black text-xs text-white'>
              2
            </span>
          </Link>
        </div>

        {/* Mobile */}
        <div className='flex items-center justify-end gap-4 lg:hidden'>
          <Link
            href='/carrinho'
            className='relative text-2xl text-black'
          >
            <BsCart3 />

            <span className='absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-black text-xs text-white'>
              2
            </span>
          </Link>

          <button
            type='button'
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className='text-2xl text-black'
          >
            {mobileMenuOpen ? (
              <RiCloseLine />
            ) : (
              <RiMenuLine />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className='mt-3 border-t border-gray-200 bg-white lg:hidden'>
          <nav className='flex flex-col px-[6%] py-4'>
            <Link
              href='/'
              onClick={closeMobileMenu}
              className='border-b border-gray-100 px-2 py-3 font-semibold text-black transition hover:text-pink-500'
            >
              Login / Cadastro
            </Link>

            {navLinks.map((link) =>
              link.dropdown ? (
                <div
                  key={link.label}
                  className='border-b border-gray-100 py-1'
                >
                  <button
                    type='button'
                    onClick={() => toggleDropdown(link.label)}
                    className='flex w-full items-center justify-between rounded-md px-2 py-3 text-left font-semibold text-black transition hover:text-pink-500'
                  >
                    {link.label}

                    <RiArrowDownSLine
                      className={`transition duration-300 ${
                        openDropdowns[link.label]
                          ? 'rotate-180'
                          : ''
                      }`}
                    />
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      openDropdowns[link.label]
                        ? 'max-h-60'
                        : 'max-h-0'
                    }`}
                  >
                    <div className='flex flex-col gap-2 bg-pink-50 p-2'>
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={closeMobileMenu}
                          className='rounded-md bg-white px-3 py-2 text-sm text-black hover:bg-gray-100'
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className='border-b border-gray-100 px-2 py-3 font-semibold text-black transition hover:text-pink-500'
                >
                  {link.label}
                </Link>
              ),
            )}

            {/* Redes sociais */}
            <div className='mt-4 flex items-center gap-4 px-2 text-2xl text-black'>
              <Link href='https://instagram.com'>
                <BsInstagram className='transition hover:text-pink-500' />
              </Link>

              <Link href='https://facebook.com'>
                <BsFacebook className='transition hover:text-pink-500' />
              </Link>

              <Link href='https://wa.me/5512999995555'>
                <BsWhatsapp className='transition hover:text-pink-500' />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
import Image from 'next/image';
import neymar from '../../../../public/neymar.png';

export default function Hero() {
  return (
    <section className='relative overflow-hidden bg-[radial-gradient(circle_at_top,#2563eb_0%,#0f172a_35%,#052e16_70%,#000000_100%)] px-[8%] py-16 lg:px-[10%]'>
      {/* Glow fundo */}
      <div className='absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-green-500 via-yellow-400 to-blue-600 opacity-20 blur-3xl'></div>

      {/* Bolinhas decorativas */}
      <div className='absolute left-10 top-20 h-6 w-6 animate-bounce rounded-full bg-yellow-400'></div>

      <div className='absolute bottom-20 right-20 h-5 w-5 animate-ping rounded-full bg-green-400'></div>

      <div className='absolute right-10 top-1/3 h-8 w-8 rounded-full bg-blue-500 opacity-70 blur-sm'></div>

      <div className='relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-between gap-16 lg:flex-row'>
        {/* Texto */}
        <div className='w-full lg:w-1/2'>
          <div>
            <p className='mb-4 text-lg font-semibold uppercase tracking-[4px] text-yellow-400'>
              Copa Brasil 2026
            </p>

            <h1 className='text-5xl font-black leading-[1.05] text-white md:text-6xl lg:text-[5.5rem]'>
              Aqui tem tudo
              <br />

              <span className='text-yellow-400'>
                Para Você
              </span>

              <br />
              Ser Campeão
            </h1>

            <p className='mt-6 max-w-[600px] text-lg text-gray-300 md:text-xl'>
              Frete grátis nas compras acima de{' '}
              <span className='font-bold text-yellow-400'>
                R$399,00
              </span>
            </p>

            <div className='mt-10 flex flex-wrap gap-4'>
              <button className='rounded-xl bg-yellow-400 px-8 py-4 font-bold text-black transition-all duration-300 hover:scale-105'>
                Comprar Agora
              </button>

              <button className='rounded-xl border border-white/20 bg-white/10 px-8 py-4 font-bold text-white backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-black'>
                Ver Detalhes
              </button>
            </div>
          </div>
        </div>

        {/* Neymar */}
        <div className='relative flex w-full justify-center lg:w-1/2'>
          {/* Glow atrás */}
          <div className='absolute h-[500px] w-[500px] rounded-full bg-gradient-to-r from-green-500 via-yellow-400 to-blue-600 opacity-30 blur-3xl'></div>

          {/* Círculo */}
          <div className='absolute h-[420px] w-[420px] animate-pulse rounded-full border-[8px] border-yellow-400'></div>

          {/* Radial */}
          <div className='absolute h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,_rgba(255,255,255,0.35)_0%,_transparent_70%)]'></div>

          {/* Neymar */}
          <Image
            src={neymar}
            alt='Neymar'
            className='relative z-10 w-[420px] drop-shadow-[0_0_40px_rgba(255,255,0,0.7)]'
          />

          {/* Card esquerda */}
          <div className='absolute bottom-10 left-0 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-xl'>
            <p className='text-sm text-gray-300'>
              Melhor jogador
            </p>

            <h2 className='text-2xl font-black text-yellow-400'>
              Neymar Jr
            </h2>
          </div>

          {/* Card direita */}
          <div className='absolute right-0 top-10 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-xl'>
            <p className='text-sm text-gray-300'>
              Nova coleção
            </p>

            <h2 className='text-2xl font-black text-green-400'>
              2026
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
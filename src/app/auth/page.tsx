import { AuthForm } from '@/components/auth/AuthForm';
import { Spinner } from '@/components/ui/spinner';
import Image from 'next/image';
import { Suspense } from 'react';

export default function Auth() {
  return (
    <div className='flex items-center justify-between'>
      <div className='w-full max-w-120'>
        <div className='max-w-110 px-8 m-auto'>
          <div className='mb-12'>
            <h1 className='font-semibold text-[26px] leading-8'>
              Seja bem vindo de volta ao HOJI YA HENDA EXPRESS
            </h1>
            <p className='text-xs font-medium text-text-primary mt-3 max-w-60'>
              Faça o seu login para entrar na sua conta de gestão
            </p>
          </div>
          <Suspense fallback={<Spinner></Spinner>}>
            <AuthForm />
          </Suspense>
        </div>
      </div>

      <div className='h-dvh w-[65%] relative'>
        <div className='absolute p-8.5 w-full h-full flex flex-col justify-between'>
          <Image
            src='/logo-white.svg'
            alt='logo'
            width={257.00006103515625}
            height={57.59375}
            className='object-cover'
          />

          <div className='max-w-110.25 flex flex-col gap-6'>
            <h1 className='text-[28px] font-bold text-white leading-10.5'>
              Mergulhe no mundo do Hoji Ya Henda Express
            </h1>
            <p className='font-medium text-white leading-5.2'>
              Cadastre-se em poucos passos e acesse fornecedores e
              compradores verificados em toda Angola
            </p>

            <div className='flex items-center justify-center gap-1 w-fit'>
              {[0, 1, 2, 3].map((dot, index) => (
                <span
                  key={index}
                  className={`rounded-full h-2.5 bg-white transition-all duration-300 ${
                    index === 1 ? 'w-11.25' : 'w-2.5 bg-white/70'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
        <Image
          src='/auth-image.png'
          alt='Auth'
          width={940}
          height={1024}
          loading='eager'
          className='h-full w-full object-cover'
        />
      </div>
    </div>
  );
}

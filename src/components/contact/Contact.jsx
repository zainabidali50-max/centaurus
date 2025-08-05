import Image from 'next/image'
import React from 'react'
import logo14 from '../../../public/images/logo14.jpg'

const Contact = () => {
  return (
    <>
      <section>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='py-10'>
            <h1 className='text-[40px] sm:text-[50px] md:text-[60px] lg:text-[70px] xl:text-[80px] font-bold'>Become Artisan!</h1>
            <p className='text-[20px] sm:text-[26px] md:text-[30px] lg:text-[35px] xl:text-[40px] max-w-3xl pt-4'>
              Explore anything you're curious about: watch Artisan Academy courses for free!
            </p>
          </div>
        </div>
      </section>

      <section className='flex flex-col lg:flex-row justify-around items-center gap-8 my-10 px-4 sm:px-6 lg:px-8'>
        <div className='flex flex-col gap-y-4 bg-[#D6B3B11A] w-full max-w-2xl px-6 sm:px-10 py-6 rounded-xl'>
          {[1, 2, 3].map((_, i) => (
            <div key={i} className='flex items-start gap-4'>
              <Image src={logo14} alt='logo14' className='w-10 h-10 object-cover' />
              <p className='pt-1 text-sm sm:text-base'>Free access to all courses on Artisan Academy Online</p>
            </div>
          ))}
        </div>

        <div className='bg-[#517A77] px-6 sm:px-10 py-10 text-white rounded-2xl w-full max-w-sm text-center'>
          <h1 className='text-[30px] sm:text-[40px] md:text-[45px] lg:text-[50px] font-semibold mb-4'>$17.99 USD/month</h1>
          <button className='bg-[#C4928F] text-white px-6 py-3 rounded-2xl text-sm sm:text-base'>Become Artisan!</button>
        </div>
      </section>
    </>
  )
}

export default Contact

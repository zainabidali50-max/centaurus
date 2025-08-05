import Link from 'next/link'
import React from 'react'
import banner9 from '../../public/images/banner9.svg'
import Image from 'next/image'

const Footer = () => {
  return (
    <>
      <section className='bg-[#517A77] lg:h-[603px] w-full'>
        <div className=' flex flex-col px-4 py-10 gap-y-10 lg:flex-row  justify-between lg:p-30'>
          <div>
            <h1 className='text-[28px] font-semibold text-white w-[204px]'>
              Centaurus Academy
            </h1>
          </div>
          <div className='flex flex-col text-white space-y-3'>
            <h1 className='text-[28px] font-semibold text-white'>Quick Links</h1>
            <Link href='/'>Online Courses</Link>
            <Link href='/'>On-site Courses </Link>
            <Link href='/'>Entrepreneurship</Link>

          </div>
          <div className='flex flex-col text-white space-y-3'>
            <h1 className='text-[28px] font-semibold text-white'>Community</h1>
            <Link href='/'>Blog</Link>
            <Link href='/'>Alumni</Link>
            <Link href='/'>Testimonials</Link>
            <Link href='/'>Instructors</Link>
            <Link href='/'>Customer Support</Link>

          </div>
          <div className='flex flex-col text-white space-y-3'>
            <h1 className='text-[28px] font-semibold text-white'>About Us</h1>
            <Link href='/'>About Centaurus Academy</Link>
            <Link href='/'>Terms and Conditions</Link>
            <Link href='/'>Refund Policy</Link>

          </div>
          <div className=' text-white h-fit '>
            <h1 className='text-[28px] text-white font-semibold'>Social Links</h1>
            <div className='flex flex-row'>
              <Image src={banner9} alt='banner9' />
              <Image src={banner9} alt='banner9' />
              <Image src={banner9} alt='banner9' />
              <Image src={banner9} alt='banner9' />
            </div>


          </div>
       

        </div>
           <div className='text-white px-4 lg:px-30 '>
            <p>@2025 |  Artisan Academy. All rights reserved. </p>
          </div>


      </section>
    </>
  )
}

export default Footer
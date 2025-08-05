import Image from 'next/image'
import React from 'react'
import banner1 from '../../../public/images/banner1.png'
import banner2 from '../../../public/images/banner2.svg'
import banner3 from '../../../public/images/banner3.svg'
import banner5 from '../../../public/images/banner5.png'
import banner6 from '../../../public/images/banner6.svg'
import banner7 from '../../../public/images/banner7.svg'
import banner8 from '../../../public/images/banner8.svg'
import banner10 from '../../../public/images/banner10.png'



const Landing = () => {
    const courses = [
        {
            id: 1,
            title: "Color and Lighting Techniques with Acrylic Paint",
            author: "Paintyourlife",
            duration: "60 Hours",
            price: "$17.99",
            image: banner10,
            description: "Learn to work with color harmoniously to create the perfect mood in your illustrations"
        },
        {
            id: 2,
            title: "Color and Lighting Techniques with Acrylic Paint",
            author: "Paintyourlife",
            duration: "60 Hours",
            price: "$17.99",
            image: banner10,
            description: "Learn to work with color harmoniously to create the perfect mood in your illustrations"
        },
        {
            id: 3,
            title: "Color and Lighting Techniques with Acrylic Paint",
            author: "Paintyourlife",
            duration: "60 Hours",
            price: "$17.99",
            image: banner10,
            description: "Learn to work with color harmoniously to create the perfect mood in your illustrations"
        },
        {
            id: 1,
            title: "Color and Lighting Techniques with Acrylic Paint",
            author: "Paintyourlife",
            duration: "60 Hours",
            price: "$17.99",
            image: banner10,
            description: "Learn to work with color harmoniously to create the perfect mood in your illustrations"
        },
        {
            id: 2,
            title: "Color and Lighting Techniques with Acrylic Paint",
            author: "Paintyourlife",
            duration: "60 Hours",
            price: "$17.99",
            image: banner10,
            description: "Learn to work with color harmoniously to create the perfect mood in your illustrations"
        },
        {
            id: 3,
            title: "Color and Lighting Techniques with Acrylic Paint",
            author: "Paintyourlife",
            duration: "60 Hours",
            price: "$17.99",
            image: banner10,
            description: "Learn to work with color harmoniously to create the perfect mood in your illustrations"
        }
    ];

    return (
        <>
            {/* Hero Section */}
            <section className="px-4 md:px-10 py-10">
                <div className='flex flex-col lg:flex-row justify-between items-center gap-10'>
                    <div className="max-w-xl">
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight mb-4">
                            Achieve Excellence, Elevate Your Future!
                        </h1>
                        <p className="text-lg sm:text-xl mb-6">
                            Centaurus Academy stands as a leading educational institution in the UAE and KSA because of its unwavering commitment to excellence and student success.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 mb-6">
                            <button className="text-white bg-purple-600 px-6 py-3 text-lg rounded-md hover:bg-purple-700 transition">
                                Explore Courses
                            </button>
                            <button className="text-white bg-green-600 px-6 py-3 text-lg rounded-md hover:bg-green-700 transition">
                                Explore Faculty
                            </button>
                        </div>
                        <div className='flex gap-6'>
                            <div>
                                <h1 className='text-pink-700 text-2xl sm:text-4xl font-semibold'>560+</h1>
                                <p>Students</p>
                            </div>
                            <div>
                                <h1 className='text-pink-700 text-2xl sm:text-4xl font-semibold'>20</h1>
                                <p>Courses</p>
                            </div>
                            <div>
                                <h1 className='text-pink-700 text-2xl sm:text-4xl font-semibold'>99%</h1>
                                <p>Positive Reviews</p>
                            </div>
                        </div>
                    </div>
                    <div>
                        <Image src={banner1} alt='banner1' className="w-full max-w-md" />
                    </div>
                </div>
            </section>

            {/* Instructors */}
            <section className='px-4 md:px-20 py-10 flex flex-col md:flex-row justify-between items-center gap-8'>
                <p className='text-center md:text-left text-lg'>Learn from Top instructors and course providers</p>
                <div className='flex flex-wrap justify-center gap-4'>
                    {[...Array(4)].map((_, i) => (
                        <Image key={i} src={banner2} alt={`banner2-${i}`} className="w-16 h-16" />
                    ))}
                </div>
            </section>

            {/* Features Section */}
            <section className='bg-[#C4928F] p-10 mt-10 text-white'>
                <div className='flex flex-col lg:flex-row gap-10 justify-around'>
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className='flex gap-6 items-start'>
                            <div className='bg-white h-16 w-16 p-3 flex justify-center items-center rounded'>
                                <Image src={banner3} alt={`banner3-${i}`} />
                            </div>
                            <div>
                                <h1 className='text-xl font-semibold'>
                                    {['Top Faculty', 'Regular Quizzes & Tests', 'Fully Functional LMS Support'][i]}
                                </h1>
                                <p>
                                    {['We monitor and choose the instructors with best skills',
                                        'High Quality Online courses are crafted with help of our production team',
                                        'Mano LMS integration helps learners, parents and teachers to stay connected 24/7'][i]}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Tutor Profiles */}
            <section className='bg-[#FBEDE0] py-16'>
                <h1 className='text-black text-3xl md:text-5xl font-semibold text-center mb-12'>Tutor Profiles</h1>
                <div className='flex flex-wrap justify-center gap-6 px-4'>
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className='bg-gray-400 w-[260px] flex flex-col items-center p-4 rounded-xl'>
                            <Image src={banner5} alt={`banner5-${i}`} className='-translate-y-10' />
                            <div className='-mt-4 text-center'>
                                <h1 className='text-xl font-semibold'>IGCSE</h1>
                                <p>28 Courses</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className='mt-12 text-center'>
                    <button className='text-white text-xl font-semibold bg-pink-700 px-6 py-2 rounded-xl'>Explore More</button>
                </div>
            </section>

            {/* Featured Boards */}
            <section className='px-4 py-16'>
                <div className='text-center mb-8'>
                    <h1 className='text-3xl md:text-5xl font-semibold'>Featured Boards</h1>
                    <p className='text-lg md:text-2xl mt-4'>Browse through the selection of Boards we Offer!</p>
                </div>
                <div className='flex flex-wrap justify-center gap-4 mb-10'>
                    <button className='bg-gray-500 text-white px-4 py-2 rounded'>Online Courses</button>
                    <button className='bg-purple-500 text-white px-4 py-2 rounded'>On-site Courses</button>
                    <button className='bg-blue-500 text-white px-4 py-2 rounded'>Entrepreneurship Courses</button>
                </div>
                <div className='grid gap-8 md:grid-cols-2 place-items-center'>
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className='bg-green-400 rounded-2xl p-6 shadow-xl max-w-lg w-full'>
                            <div className='flex justify-between mb-4'>
                                <Image src={banner7} alt={`banner7-${i}`} />
                                <Image src={banner6} alt={`banner6-${i}`} />
                            </div>
                            <h1 className='text-xl font-semibold mb-2'>Creating Your First Ceramic Vessel</h1>
                            <p className='text-base mb-6'>Learn the entire process of working with clay at home, from the initial design to the final glaze</p>
                            <div className='flex justify-between items-center'>
                                <p className='text-lg'>400 Students Enrolled</p>
                                <button className='bg-black text-white py-2 px-3 rounded'>Enroll Now</button>
                            </div>
                        </div>
                    ))}
                </div>
                <div className='mt-10 text-center'>
                    <button className='text-xl font-semibold bg-gray-400 px-6 py-2 rounded'>Explore More</button>
                </div>
            </section>

            {/* Testimonials */}
            <section className="text-center bg-pink-300 py-20 px-4">
                <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-16">Testimonials</h1>
                <div className="flex flex-wrap justify-center gap-10">
                    {[...Array(2)].map((_, i) => (
                        <div key={i} className="relative bg-pink-400 rounded-2xl shadow-lg px-6 sm:px-8 pt-20 pb-10 w-full max-w-md">
                            <div className="absolute top-[-60px] left-1/2 transform -translate-x-1/2">
                                <Image src={banner8} alt="banner8" className="w-28 h-28 rounded-full border-4 border-white shadow-md" />
                            </div>
                            <div className="absolute top-6 right-6 opacity-70">
                                <Image src={banner7} alt="banner7" className="w-12 h-12" />
                            </div>
                            <div className="text-white">
                                <h2 className="text-xl font-semibold">Nino</h2>
                                <p className="text-base mt-1">Alumna of Sewing Course by Rviani</p>
                                <p className="mt-4 text-sm">This course was an empowering journey that equipped me with essential techniques and knowledge to bring my creative ideas to life through beautifully crafted garments and textile projects.</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
            <section>
                <div>
                    <div>
                        <h1 className="text-[28px]">Online Handcraft Courses</h1>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {courses.map((course , index) => (
                            <div key={index} className="max-w-[420px]">
                                <div className="relative">
                                    <Image src={course.image} alt={course.title} />
                                    <p className="bg-white w-fit absolute top-2 right-2">{course.duration}</p>
                                </div>
                                <h1 className="text-[22px]">{course.title}</h1>
                                <h2>A course by {course.author}</h2>
                                <p>{course.description}</p>
                                <h1 className="text-[22px] bg-blue-600 px-6 py-2.5 border w-fit text-white">
                                    Enroll for {course.price}
                                </h1>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

        </>
    )
}

export default Landing;
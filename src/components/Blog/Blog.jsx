'use client'
import Image from 'next/image'
import React from 'react'
import logo5 from '../../../public/images/logo5.png'
import logo6 from '../../../public/images/logo6.png'
import logo7 from '../../../public/images/logo7.png'
import logo8 from '../../../public/images/logo8.png'
import logo9 from '../../../public/images/logo9.png'
import logo10 from '../../../public/images/logo10.png'
import logo11 from '../../../public/images/logo11.png'
import logo13 from '../../../public/images/logo13.png'
import Link from 'next/link'

const Blog = ({ }) => {
    const courses = [
        {
            id: 1,
            title: "Color and Lighting Techniques with Acrylic Paint",
            author: "Paintyourlife",
            description:
                "Learn to work with color harmoniously to create the perfect mood in your illustrations",
            duration: "60 Hours",
            students: 250,
            rating: 98,
            image: logo13,
        },
        {
            id: 2,
            title: "Painting Atmospheric Landscapes with Gouache",
            author: "Artistry",
            description:
                "Learn how to paint layered landscapes with a magical atmosphere using Gouache",
            duration: "35 Hours",
            students: 540,
            rating: 95,
            image: logo13,
        },
    ];

    return (
        <>
            <section className="px-4 md:px-6 lg:px-10 py-8">
                <div className="p-4 md:p-6 lg:p-10">
                    <div>
                        <h1 className="text-[28px] md:text-[34px] font-medium">
                            Learning to Create a Woven Ceiling Lampshade
                        </h1>
                    </div>

                    <div className="flex flex-col md:flex-row md:justify-between w-full max-w-[900px] pt-5">
                        <p>A course by Panter</p>

                        <div className="flex flex-row gap-x-4">
                            <p>875 Students</p>
                            <p>93% Satisfaction</p>
                        </div>
                    </div>

                    <div className="flex flex-col lg:flex-row mt-6 gap-6">
                        <div>
                            <Image src={logo6} alt="logo6" />
                        </div>
                        <div className="flex flex-col gap-y-6 px-3 lg:-mt-20">
                            <Image src={logo5} alt="logo5" />
                            <div className="px-0 md:px-6">
                                <h1 className="text-pink-500">Free for Artisans!</h1>
                                <p className="max-w-md">
                                    Get a monthly Artisan Membership subscription for $17.99 USD
                                    and watch 1000+ courses for free, including this one!
                                </p>
                                <button className="bg-pink-500 px-10 py-3 rounded-2xl text-white mt-2">
                                    Subscribe
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section>
                <div className="p-4 md:p-10">
                    <div className="flex flex-col gap-5">
                        <h1 className="text-[28px] md:text-[34px] font-bold max-w-[1191px]">
                            Learn how to create a contemporary circular lampshade woven with
                            thick rope and tufted wool
                        </h1>
                        <p className="text-[20px] md:text-[28px] max-w-[1191px]">
                            Want to immerse yourself in a creative universe full of softness
                            and cozy wool? Discover artisanal weaving techniques using so much
                            more than a standard loom and create a dazzling lampshade to
                            brighten up any room. The possibilities are endless!
                        </p>
                        <p className="text-[20px] md:text-[28px] max-w-[1191px] pt-4 md:pt-10">
                            In this online course, develop elaborate designs and master
                            circular weaving techniques using thick rope and tufting wool to
                            create a beautiful ceiling lampshades.
                        </p>
                    </div>
                    <div className="mt-10">
                        <Image src={logo7} alt="logo7" />
                    </div>
                </div>
            </section>

            <section>
                <div className="p-4 md:p-10 space-y-7">
                    <div>
                        <h1 className="text-[28px] md:text-[34px] font-bold">
                            Who is this online course for?
                        </h1>
                        <p className="text-[20px] md:text-[28px] max-w-[1191px]">
                            This course is suitable for everyone. Whether you are a specialist
                            or have never woven in your life, Julie has something to teach
                            you!
                        </p>
                    </div>

                    <div className="space-y-5">
                        <h1 className="text-[28px] md:text-[34px] font-bold">Requirements and Materials</h1>
                        <div className="flex flex-col gap-y-2">
                            <p>1. A bare lampshade</p>
                            <p>2. A yarn needle</p>
                            <p>3. A colored electrical cable</p>
                            <p>4. A lamp socket</p>
                            <p>5. A light bulb</p>
                            <p>
                                6. Different types of yarn, rope, cotton, or any other fiber
                                that inspires you
                            </p>
                        </div>

                        <div className="mt-10">
                            <Image src={logo8} alt="logo8" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="p-4 md:p-10">
                <Image src={logo9} alt="logo9" />
            </section>

            <section className="p-4 md:p-10">
                <Image src={logo10} alt="logo10" />
            </section>

            <section className="p-4 md:p-10">
                <div className="space-y-7">
                    <h1 className="text-[28px] md:text-[34px] font-bold">Comments</h1>

                    {[1, 2, 3].map((_, index) => (
                        <div
                            key={index}
                            className="bg-[#B5E5CF80] flex flex-col md:flex-row items-start gap-4 w-full max-w-[1180px] p-4 rounded-lg"
                        >
                            <Image className="h-[80px] w-[80px]" src={logo11} alt="logo11" />
                            <div>
                                <h1 className="text-[28px] md:text-[34px] font-bold">Nini</h1>
                                <p className="text-[20px] md:text-[28px] max-w-[1017px]">
                                    This course has allowed me to start my own business of Woven
                                    handmades. Totally recommend it!
                                </p>
                                <p>This Student is Ambassador Alumni for this course.</p>
                                <Link href="/" className="text-[#C4928F]">
                                    Ask questions directly
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="px-4 md:px-6 lg:px-10 py-10">
                <h2 className="text-xl md:text-2xl font-semibold mb-6">Similar courses for you</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {courses.map((course) => (
                        <div key={course.id} className="bg-white rounded-xl shadow overflow-hidden">
                            <div className="relative">
                                <Image
                                    src={course.image}
                                    alt={course.title}
                                    className="w-full h-[240px] object-cover"
                                />
                                <span className="absolute top-3 right-3 bg-white text-sm font-semibold px-3 py-1 rounded shadow">
                                    {course.duration}
                                </span>
                            </div>
                            <div className="p-4 space-y-2">
                                <h3 className="text-[17px] font-semibold leading-5">{course.title}</h3>
                                <p className="text-sm text-gray-600">
                                    A course by <span className="font-medium">{course.author}</span>
                                </p>
                                <p className="text-sm text-gray-700">{course.description}</p>
                                <div className="flex justify-start gap-4 text-sm pt-2 text-gray-600">
                                    <p>👥 {course.students}</p>
                                    <p>⭐ {course.rating}%</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}

export default Blog;

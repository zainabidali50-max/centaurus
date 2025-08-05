import React, { useState } from 'react';

const Sidebar = ({ courseType, setcourseType }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <section className="">
                {/* Mobile Toggle Button */}
                <div className="px-4 pt-4 md:hidden">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="text-blue-600 font-semibold border border-blue-600 px-4 py-2 rounded"
                    >
                        {isOpen ? 'Hide Menu' : 'Show Menu'}
                    </button>
                </div>

                {/* Sidebar Content */}
                <div className={`${isOpen ? 'block' : 'hidden'} md:block w-full md:w-64 px-4 md:px-10 mt-6 md:mt-10 space-y-10`}>
                    <div className='flex flex-col gap-y-5'>
                        <h1 className="text-[22px]">Courses</h1>
                        <div className='flex flex-col gap-y-2'>
                            <button className={`${courseType === "all" ? 'text-blue-600' : ""}`} onClick={() => setcourseType("all")}>All Courses</button>
                            <button className={`${courseType === "online" ? 'text-blue-600 cursor-pointer' : ""}`} onClick={() => setcourseType("online")}>Online Courses</button>
                        </div>
                    </div>

                    <div className='flex flex-col gap-y-5'>
                        <h1 className='text-[22px]'>On-Site Courses</h1>
                        <div className='flex flex-col gap-y-2'>
                            <button className={`${courseType === "enter" ? 'text-blue-600 cursor-pointer' : ""}`} onClick={() => setcourseType("enter")}>Entrepreneurship Courses</button>
                            <button className={`${courseType === "newdata" ? 'text-blue-600 cursor-pointer' : ""}`} onClick={() => setcourseType("newdata")}>New Course</button>
                            <button className={`${courseType === "top" ? 'text-blue-600 cursor-pointer' : ""}`} onClick={() => setcourseType("top")}>Top Rated Courses</button>
                        </div>
                    </div>

                    <div className='flex flex-col gap-y-5'>
                        <h1 className='text-[22px]'>Categories</h1>
                        <div className='flex flex-col gap-y-2'>
                            <button>All Ceramics</button>
                            <button>Tufting</button>
                            <button>Crocheting</button>
                            <button>Sewing</button>
                            <button>Painting</button>
                            <button>Drawing</button>
                        </div>
                    </div>

                    <div className='flex flex-col gap-y-5'>
                        <h1 className='text-[22px]'>Courses</h1>
                        <div className='flex flex-col gap-y-2'>
                            <button>All Courses</button>
                            <button>Online Courses</button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Sidebar;

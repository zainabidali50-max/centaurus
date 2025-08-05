'use client'
import React, { useState } from 'react'
import Landing from '@/components/courses/Landing'
import Navbar from '@/commonComponents/Navbar'
import logo2 from '../../../public/images/logo2.png'
import Sidebar from '@/commonComponents/Sidebar'

const page = () => {
    const [ courseType, setcourseType] =useState( "all"); 
    return (
        <>
            <Navbar image1={logo2} />
            <div className='flex flex-row'>
                <Sidebar courseType={courseType} setcourseType={setcourseType}/>
                <Landing courseType={courseType} />
            </div>

        </>
    );
};

export default page
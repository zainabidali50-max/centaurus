import Image from 'next/image';
import React from 'react';
import logo3 from '../../../public/images/logo3.png'
import logo4 from '../../../public/images/logo4.png'


const CourseCards = ({ courseType }) => {

    const courses = [
        {
            title: 'Color and Lighting Techniques with Acrylic Paint',
            subtitle: 'A course by Painyouriuk',
            students: 230,
            time: '6h 45m',
            price: '$90.99',
            image: logo3,
        },
        {
            title: 'Painting Atmospheric Landscapes with Gouache',
            subtitle: 'A course by Artistry',
            students: 400,
            time: '8h 10m',
            price: '$85.99',
            image: logo4,
        },
        {
            title: 'Hand-Painted Ceramics',
            subtitle: 'A course by Glimmeria',
            students: 145,
            time: '4h 55m',
            price: '$72.99',
            image: logo3,
        },
        {
            title: 'Color and Lighting Techniques with Acrylic Paint',
            subtitle: 'A course by Painyouriuk',
            students: 230,
            time: '6h 45m',
            price: '$90.99',
            image: logo4,
        },
        {
            title: 'Painting Atmospheric Landscapes with Gouache',
            subtitle: 'A course by Artistry',
            students: 400,
            time: '8h 10m',
            price: '$85.99',
            image: logo3,
        },
        {
            title: 'Hand-Painted Ceramics',
            subtitle: 'A course by Glimmeria',
            students: 145,
            time: '4h 55m',
            price: '$72.99',
            image: logo3,
        },
    ];

    const online = [
        {
            title: 'zain',
            subtitle: 'A course by Painyouriuk',
            students: 230,
            time: '6h 45m',
            price: '$90.99',
            image: logo3,
        },
        {
            title: 'Painting Atmospheric Landscapes with Gouache',
            subtitle: 'A course by Artistry',
            students: 400,
            time: '8h 10m',
            price: '$85.99',
            image: logo4,
        },
        {
            title: 'Hand-Painted Ceramics',
            subtitle: 'A course by Glimmeria',
            students: 145,
            time: '4h 55m',
            price: '$72.99',
            image: logo3,
        },
    ]
    const enter = [
        {
            title: 'zain',
            subtitle: 'A course by Painyouriuk',
            students: 230,
            time: '6h 45m',
            price: '$90.99',
            image: logo3,
        },
        {
            title: 'Painting Atmospheric Landscapes with Gouache',
            subtitle: 'A course by Artistry',
            students: 400,
            time: '8h 10m',
            price: '$85.99',
            image: logo3,
        },
        {
            title: 'Hand-Painted Ceramics',
            subtitle: 'A course by Glimmeria',
            students: 145,
            time: '4h 55m',
            price: '$72.99',
            image: logo3,
        },
    ]
    const newdata = [
        {
            title: 'zain',
            subtitle: 'A course by Painyouriuk',
            students: 230,
            time: '6h 45m',
            price: '$90.99',
            image: logo3,
        },
        {
            title: 'Painting Atmospheric Landscapes with Gouache',
            subtitle: 'A course by Artistry',
            students: 400,
            time: '8h 10m',
            price: '$85.99',
            image: logo3,
        },
        {
            title: 'Hand-Painted Ceramics',
            subtitle: 'A course by Glimmeria',
            students: 145,
            time: '4h 55m',
            price: '$72.99',
            image: logo3,
        },
    ]
     const top = [
        {
            title: 'zain',
            subtitle: 'A course by Painyouriuk',
            students: 230,
            time: '6h 45m',
            price: '$90.99',
            image: logo3,
        },
        {
            title: 'Painting Atmospheric Landscapes with Gouache',
            subtitle: 'A course by Artistry',
            students: 400,
            time: '8h 10m',
            price: '$85.99',
            image: logo4,
        },
        {
            title: 'Hand-Painted Ceramics',
            subtitle: 'A course by Glimmeria',
            students: 145,
            time: '4h 55m',
            price: '$72.99',
            image: logo3,
        },
    ]
    


    const displaydata =
        courseType === 'all'
            ? courses
            : courseType === 'online'
                ? online 
                : courseType === 'enter'
                    ? enter
                         : courseType === 'newdata'
                            ? newdata
                                : courseType === 'top'
                            ? top 



                            : '' ;


    console.log(displaydata, "my display");


    return (
        
        <div className="bg-gray-50 p-6">
            <h2 className="text-2xl font-semibold mb-6 ">On-Site Handcraft Courses</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {displaydata?.map((course, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-xl shadow-sm hover:shadow-lg transition duration-300 overflow-hidden border border-gray-200"
                    >
                        <Image
                            src={course.image}
                            alt={course.image}
                            className="w-full h-48 object-cover"
                        />
                        <div className="p-4 space-y-2">
                            <h3 className="text-lg font-semibold line-clamp-1">{course.title}</h3>
                            <p className="text-sm text-gray-500">{course.subtitle}</p>

                            <div className="flex justify-between text-xs text-gray-500 pt-2">
                                <span>👥 {course.students} students</span>
                                <span>⏱ {course.time}</span>
                            </div>

                            <button className="mt-4 w-full py-2 bg-green-100 text-green-900 font-medium rounded-md hover:bg-green-200 transition">
                                Enroll for {course.price}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CourseCards;

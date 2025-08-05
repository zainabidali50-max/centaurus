
"use client"

import React, { useState } from 'react'

const Form = () => {
    const [formData, setFormData] = useState(
        {
            fName: "",
            lName: "",
            email: "",
            password: "",
            pNumber: "",

        }
    )

    const formValueChanged = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    }

    const handleSubmit = (e) => {

         e.preventDefault();
        console.log(formData);

    }
    return (
        <>
            <section>
                <div>
                    <form className="max-w-md mx-auto mt-10 p-8 bg-white shadow-md rounded-md" onSubmit={handleSubmit}>
                        <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">Register User</h1>

                        <div className="space-y-4">
                            <input
                                type="text"
                                name='fName'
                                value={formData.fName}
                                onChange={formValueChanged}
                                placeholder="Enter First Name"
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <input
                                type="text"
                                name='lName'

                                value={formData.lName}
                                onChange={formValueChanged}

                                placeholder="Enter Last Name"
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <input
                                type="email"
                                name='email'
                                value={formData.email}
                                onChange={formValueChanged}
                                placeholder="Enter Email"
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <input
                                type="password"
                                name='password'
                                value={formData.password}
                                onChange={formValueChanged}
                                placeholder="Enter Password..."
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <input
                                type="number"
                                name='pNumber'
                                value={formData.pNumber}
                                onChange={formValueChanged}
                                placeholder="Enter Age"
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />

                            <button
                                type="submit"
                                className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors duration-200"
                            >
                                Submit
                            </button>
                        </div>
                    </form>

                </div>
            </section>
        </>
    )
}

export default Form
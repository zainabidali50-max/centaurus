'use client'
import React, { useState } from 'react'

const SignUp = () => {

   const [formData, setFormData] = useState({});
   const signUpFields = [
  { name: "firstName", label: "First Name", type: "text", placeholder: "Enter your first name" },
  { name: "lastName", label: "Last Name", type: "text", placeholder: "Enter your last name" },
  { name: "email", label: "Email", type: "email", placeholder: "Enter your email" },
  { name: "password", label: "Password", type: "password", placeholder: "Create a password" },
  { name: "confirmPassword", label: "Confirm Password", type: "password", placeholder: "Re-enter password" },
];
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted Data:", formData);
    // You can add validation or API calls here
  };



  return (
    <div>
         <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-center">Sign Up</h2>

      {signUpFields.map((field) => (
        <div key={field.name} className="mb-4">
          <label htmlFor={field.name} className="block text-gray-700 font-semibold mb-1">
            {field.label}
          </label>
          <input
            type={field.type}
            name={field.name}
            id={field.name}
            placeholder={field.placeholder}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>
      ))}

      <button
        type="submit"
        className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition duration-200"
      >
        Create Account
      </button>
    </form>
      


    </div>
  )
}

export default SignUp
import React from "react";

export default function EmployerSignup() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-lg">
        <h2 className="text-2xl font-bold mb-4">Employer Sign Up</h2>
        <form className="space-y-4">
          <div className="flex space-x-2">
            <input type="text" placeholder="First Name" className="w-1/2 p-2 border rounded" />
            <input type="text" placeholder="Last Name" className="w-1/2 p-2 border rounded" />
          </div>
          <input type="text" placeholder="Company Name" className="w-full p-2 border rounded" />
          <input type="text" placeholder="Company Website" className="w-full p-2 border rounded" />
          <input type="text" placeholder="Job Title" className="w-full p-2 border rounded" />
          <input type="email" placeholder="Work Email Address" className="w-full p-2 border rounded" />
          <input type="password" placeholder="Password" className="w-full p-2 border rounded" />
          <div className="flex items-center">
            <input type="checkbox" id="newsletter" className="mr-2" />
            <label htmlFor="newsletter">Subscribe to monthly Employer Newsletter</label>
          </div>
          <button className="w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600">
            Sign Up Today!
          </button>
        </form>
      </div>
    </div>
  );
}

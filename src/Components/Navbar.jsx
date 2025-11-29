import React from "react";
export default function Navbar() {
return (
<div className="w-full bg-white shadow-sm fixed top-0 left-0 z-50">
<div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-4">
<h1 className="text-2xl font-bold text-yellow-600">S</h1>
<ul className="hidden md:flex gap-6 text-gray-700">
<li>Home</li>
<li>Courses</li>
<li>About</li>
<li>Pricing</li>
<li>Contact</li>
</ul>
<div className="flex gap-3">
<button className="px-4 py-1 border rounded-lg">Sign Up</button>
<button className="px-4 py-1 bg-yellow-500 text-white rounded-lg">Login</button>
</div>
</div>
</div>
);
}
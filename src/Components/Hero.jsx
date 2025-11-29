import React from "react";
import heroImg from "../assets/hero.png"; // rasm nomini o'zing o'zgartirasan


export default function Hero() {
return (
<div className="max-w-7xl mx-auto mt-24 px-4">
<h2 className="text-3xl font-bold mb-2">UI/UX Design Course</h2>
<p className="text-gray-600 max-w-2xl">
Welcome to our UI/UX Design Course! This course has been designed to equip
you with essential skills and knowledge to become a proficient UI/UX
designer.
</p>


<div className="mt-6">
<img src={heroImg} alt="hero" className="rounded-xl w-full object-cover" />
</div>
</div>
);
}
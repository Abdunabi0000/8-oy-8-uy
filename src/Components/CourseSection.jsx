import React from "react";
import menu from "../assets/Container.png"
function CourseSection() {
  return (
    <section className="max-w-6xl mx-auto px-4 pt-10">
      <div className="grid md:grid-cols-2 gap-8 items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">UI/UX Design Course</h1>
        </div>
        <div>
          <p className="text-gray-600 leading-relaxed">
            Welcome to SkillBridge's UI/UX Design course. This comprehensive program will equip you with design thinking,
            interaction design, prototyping and usability testing skills. Follow modules below to progress step-by-step.
          </p>
        </div>
      </div>

      <div className="mt-8">
        <div className="relative rounded-lg overflow-hidden shadow-md">
          <img src={menu} alt="course hero"
            className="w-full h-56 md:h-80 object-cover" />
         
        </div>
      </div>
    </section>
  );
}
export default CourseSection
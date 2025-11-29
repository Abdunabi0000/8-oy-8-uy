import ModuleCard from "./ModuleCard";

function Modules() {
  const modules = [
    {
      title: "Introduction to UI/UX Design",
      items: [
        { title: "Understanding UI/UX Design Principles", meta: "Lesson 01", time: "45 Minutes" },
        { title: "Importance of User-Centered Design", meta: "Lesson 02", time: "1 Hour" },
        { title: "Role of UI/UX in Product Development", meta: "Lesson 03", time: "30 Minutes" },
      ],
    },
    {
      title: "User Research and Analysis",
      items: [
        { title: "Conducting User Research and Interviews", meta: "Lesson 04", time: "1 Hour" },
        { title: "Analyzing User Needs and Behavior", meta: "Lesson 05", time: "40 Minutes" },
        { title: "Creating User Personas and Scenarios", meta: "Lesson 06", time: "45 Minutes" },
      ],
    },
    {
      title: "Wireframing and Prototyping",
      items: [
        { title: "Intro to Wireframing Tools", meta: "Lesson 07", time: "35 Minutes" },
        { title: "Creating Low-Fidelity Wireframes", meta: "Lesson 08", time: "45 Minutes" },
        { title: "Prototyping and Interactive Mockups", meta: "Lesson 09", time: "50 Minutes" },
      ],
    },
    {
      title: "Visual Design and Branding",
      items: [
        { title: "Color Theory and Typography", meta: "Lesson 10", time: "40 Minutes" },
        { title: "Visual Hierarchy and Layout Design", meta: "Lesson 11", time: "1 Hour" },
        { title: "Creating a Strong Brand Identity", meta: "Lesson 12", time: "55 Minutes" },
      ],
    },
    {
      title: "Usability Testing and Iteration",
      items: [
        { title: "Usability Testing Methods", meta: "Lesson 13", time: "45 Minutes" },
        { title: "Analyzing Usability Test Results", meta: "Lesson 14", time: "40 Minutes" },
        { title: "Iterating and Improving UI Designs", meta: "Lesson 15", time: "50 Minutes" },
      ],
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <div className="grid md:grid-cols-2 gap-6">
        {modules.slice(0, 4).map((m, idx) => (
          <ModuleCard key={idx} index={idx + 1} title={m.title} items={m.items} />
        ))}
      </div>

      <div className="mt-6 grid md:grid-cols-2 gap-6">
        <div className="md:col-span-1">
          <ModuleCard index={5} title={modules[4].title} items={modules[4].items} />
        </div>
        <div className="hidden md:block" />
      </div>
    </section>
  );
}
export default  Modules

export default function Skills() {
  const skills = [
    "HTML5", "CSS3", "JavaScript (ES6+)", "React", "Tailwind CSS", 
    "Responsive Design", "Git & GitHub", "REST APIs", "Accessibility"
  ];

  return (
    <section id="skills" className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-2xl md:text-3xl font-bold mb-2 flex items-center">
          <span className="w-8 h-0.5 bg-primary mr-4"></span>
          WHAT I USE
        </h2>
        <h3 className="text-3xl md:text-4xl font-bold mb-12">Skills</h3>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {skills.map((skill, index) => (
            <div key={index} className="p-4 bg-muted rounded-md text-center hover:bg-accent transition-colors">
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
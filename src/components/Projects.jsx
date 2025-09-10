export default function Projects() {
  const projects = [
    {
      title: "Devfolio – Personal Portfolio",
      description: "A responsive single page portfolio built with React and Tailwind, featuring smooth scrolling, dark mode, and accessible components.",
      tags: ["React", "Tailwind", "Vite", "SPA"],
      codeLink: "#",
      liveLink: "#"
    },
    {
      title: "SkyCast - Weather Widget",
      description: "A minimal weather widget consuming a public API with skeleton loading, error states, and movable UI elements.",
      tags: ["React", "API", "Fetch API"],
      codeLink: "#",
      liveLink: "#"
    },
    {
      title: "TailwRiot – Todo App",
      description: "A clean todo app with local storage, drag & drop reordering, and filterable views. Built to practice state management and UI patterns.",
      tags: ["React", "Tailwind", "Zustand"],
      codeLink: "#",
      liveLink: "#"
    }
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-muted">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-2xl md:text-3xl font-bold mb-2 flex items-center">
          <span className="w-8 h-0.5 bg-primary mr-4"></span>
          SELECTED WORK
        </h2>
        <h3 className="text-3xl md:text-4xl font-bold mb-12">Projects</h3>
        
        <div className="space-y-12">
          {projects.map((project, index) => (
            <div key={index} className="p-6 bg-background rounded-lg border border-border">
              <h4 className="text-2xl font-bold mb-3">{project.title}</h4>
              <p className="text-muted-foreground mb-4">{project.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag, tagIndex) => (
                  <span key={tagIndex} className="px-3 py-1 bg-muted text-sm rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="flex gap-4">
                <a href={project.codeLink} className="flex items-center gap-2 text-primary hover:underline">
                  <span>Code</span>
                </a>
                <a href={project.liveLink} className="flex items-center gap-2 text-primary hover:underline">
                  <span>Live</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
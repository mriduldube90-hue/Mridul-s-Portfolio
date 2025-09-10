export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4">
      <div className="container mx-auto max-w-3xl text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Hi, I'm <span className="text-primary">Mridul Dubey</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
          I build clean, responsive web interfaces using HTML, CSS, JavaScript, React, and Tailwind CSS. 
          I'm focused on learning fast, writing accessible UI, and shipping polished experiences.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#projects" className="px-6 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:opacity-90 transition-opacity">
            View Projects
          </a>
          <a href="#contact" className="px-6 py-3 border border-border rounded-md font-medium hover:bg-accent transition-colors">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  )
}
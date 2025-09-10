export default function About() {
  return (
    <section id="about" className="py-20 px-4 bg-muted">
      <div className="container mx-auto max-w-3xl">
        <h2 className="text-2xl md:text-3xl font-bold mb-2 flex items-center">
          <span className="w-8 h-0.5 bg-primary mr-4"></span>
          GET TO KNOW ME
        </h2>
        <h3 className="text-3xl md:text-4xl font-bold mb-8">About</h3>
        <p className="text-lg text-muted-foreground leading-relaxed">
          I enjoy transforming ideas into elegant, performant interfaces. My strengths are semantic HTML, 
          modern CSS, and React with Tailwind CSS. I love component-driven development and clean, 
          readable patterns.
        </p>
      </div>
    </section>
  )
}
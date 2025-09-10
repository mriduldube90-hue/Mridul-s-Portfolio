export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4">
      <div className="container mx-auto max-w-3xl">
        <h2 className="text-2xl md:text-3xl font-bold mb-2 flex items-center">
          <span className="w-8 h-0.5 bg-primary mr-4"></span>
          LET'S WORK TOGETHER
        </h2>
        <h3 className="text-3xl md:text-4xl font-bold mb-8">Contact</h3>
        
        <p className="text-lg text-muted-foreground mb-12">
          Have a project in mind or want to collaborate? I'm open to full-time, freelance, and contract roles.
        </p>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <p className="mb-4">
              <strong>Email:</strong> hello@mriduldubey.dev
            </p>
            <p>
              <strong>Location:</strong> Remote / India
            </p>
          </div>
          
          <form className="space-y-4">
            <div>
              <label htmlFor="name" className="block mb-2">Your Name</label>
              <input 
                type="text" 
                id="name" 
                className="w-full p-3 bg-muted border border-border rounded-md" 
                placeholder="John Doe" 
              />
            </div>
            <div>
              <label htmlFor="email" className="block mb-2">Your Email</label>
              <input 
                type="email" 
                id="email" 
                className="w-full p-3 bg-muted border border-border rounded-md" 
                placeholder="john@example.com" 
              />
            </div>
            <div>
              <label htmlFor="message" className="block mb-2">Message</label>
              <textarea 
                id="message" 
                rows="4" 
                className="w-full p-3 bg-muted border border-border rounded-md" 
                placeholder="Tell me a bit about your project..."
              ></textarea>
            </div>
            <button type="submit" className="px-6 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:opacity-90 transition-opacity">
              Send email
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
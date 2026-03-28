export default function Hero() {{
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-purple-700 text-white">
      <div className="text-center px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-4">Yasin Sarigul</h1>
        <p className="text-xl md:text-2xl opacity-90 mb-8">
          Software Engineer | AI & Computer Vision | Cybersecurity
        </p>
        <div className="flex gap-4 justify-center">
          <a href="#projects" className="bg-white text-blue-700 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition">
            View Projects
          </a>
          <a href="#contact" className="border-2 border-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-700 transition">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  )
}}

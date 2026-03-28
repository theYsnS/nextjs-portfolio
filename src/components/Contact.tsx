export default function Contact() {{
  return (
    <section id="contact" className="py-20 px-4 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8">Get In Touch</h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
          Open to opportunities in Germany. Let's build something great together.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a href="mailto:sarigulyasin0332@gmail.com"
            className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition">
            Email Me
          </a>
          <a href="https://www.linkedin.com/in/yasin-sarig%C3%BCl-4b3b28271/" target="_blank"
            className="bg-gray-800 dark:bg-gray-600 text-white px-8 py-3 rounded-full font-semibold hover:opacity-90 transition">
            LinkedIn
          </a>
          <a href="https://github.com/theYsnS" target="_blank"
            className="border-2 border-gray-800 dark:border-gray-300 px-8 py-3 rounded-full font-semibold hover:bg-gray-800 hover:text-white dark:hover:bg-gray-300 dark:hover:text-gray-900 transition">
            GitHub
          </a>
        </div>
      </div>
    </section>
  )
}}

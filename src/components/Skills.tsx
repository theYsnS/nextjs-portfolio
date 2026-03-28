const skillGroups = [
  {{ title: 'Languages', skills: ['Python', 'C/C++', 'Java', 'TypeScript', 'Dart', 'Go', 'Rust', 'C#'] }},
  {{ title: 'AI/ML', skills: ['TensorFlow', 'OpenCV', 'YOLOv8', 'Keras', 'scikit-learn'] }},
  {{ title: 'Backend', skills: ['FastAPI', 'Spring Boot', 'ASP.NET', 'Node.js', 'Docker'] }},
  {{ title: 'Frontend', skills: ['React', 'Next.js', 'Flutter', 'Tailwind CSS'] }},
  {{ title: 'Security', skills: ['Penetration Testing', 'SIEM', 'Network Security', 'Cisco CCNA'] }},
]

export default function Skills() {{
  return (
    <section id="skills" className="py-20 px-4 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center">Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {{skillGroups.map(group => (
            <div key={{group.title}} className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-sm">
              <h3 className="font-bold text-lg mb-4">{{group.title}}</h3>
              <div className="flex flex-wrap gap-2">
                {{group.skills.map(skill => (
                  <span key={{skill}} className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-sm">
                    {{skill}}
                  </span>
                ))}}
              </div>
            </div>
          ))}}
        </div>
      </div>
    </section>
  )
}}

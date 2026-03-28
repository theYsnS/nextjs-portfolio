const projects = [
  {{ name: 'AI Object Detection', desc: 'YOLOv8 real-time surveillance', tech: 'Python, OpenCV', url: 'https://github.com/theYsnS/ai-object-detection' }},
  {{ name: 'Deepfake Detector', desc: 'EfficientNet with Grad-CAM', tech: 'TensorFlow, Python', url: 'https://github.com/theYsnS/deepfake-detector' }},
  {{ name: 'Drone Defense Sim', desc: 'Counter-UAS with Kalman tracking', tech: 'Python, NumPy', url: 'https://github.com/theYsnS/drone-defense-simulator' }},
  {{ name: 'Security Dashboard', desc: 'Real-time monitoring', tech: 'ASP.NET, C#', url: 'https://github.com/theYsnS/dotnet-security-dashboard' }},
  {{ name: 'Flutter Security App', desc: 'Mobile surveillance app', tech: 'Flutter, Dart', url: 'https://github.com/theYsnS/flutter-security-app' }},
  {{ name: 'Threat Dashboard', desc: 'Cyber threat intelligence', tech: 'React, TypeScript', url: 'https://github.com/theYsnS/react-threat-dashboard' }},
]

export default function Projects() {{
  return (
    <section id="projects" className="py-20 px-4 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-12 text-center">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {{projects.map(p => (
          <a key={{p.name}} href={{p.url}} target="_blank" rel="noopener noreferrer"
            className="block bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-md transition border dark:border-gray-700">
            <h3 className="font-bold text-lg mb-2">{{p.name}}</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">{{p.desc}}</p>
            <span className="text-sm text-blue-600 dark:text-blue-400">{{p.tech}}</span>
          </a>
        ))}}
      </div>
    </section>
  )
}}

import React, { useState, useEffect } from 'react';
import { ChevronDown, Mail, Phone, MapPin, Github, Linkedin, Code, Database, Server, Palette, Camera, Music, Book, Coffee, Calendar, Award } from 'lucide-react';

export default function Portfolio() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    setIsVisible(true);
    
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'experience', 'hobbies', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const skills = [
    { name: 'JavaScript', icon: <Code className="w-6 h-6" />, level: 90 },
    { name: 'React', icon: <Code className="w-6 h-6" />, level: 85 },
    { name: 'Node.js', icon: <Server className="w-6 h-6" />, level: 80 },
    { name: 'Python', icon: <Code className="w-6 h-6" />, level: 75 },
    { name: 'SQL', icon: <Database className="w-6 h-6" />, level: 85 },
    { name: 'UI/UX Design', icon: <Palette className="w-6 h-6" />, level: 70 }
  ];

  const hobbies = [
    { name: 'Fotografía', icon: <Camera className="w-8 h-8" />, description: 'Capturando momentos únicos' },
    { name: 'Música', icon: <Music className="w-8 h-8" />, description: 'Piano y guitarra' },
    { name: 'Lectura', icon: <Book className="w-8 h-8" />, description: 'Tecnología y ficción' },
    { name: 'Café', icon: <Coffee className="w-8 h-8" />, description: 'Barista amateur' }
  ];

  const experience = [
    {
      title: 'Desarrollador Full Stack Senior',
      company: 'Tech Solutions Inc.',
      period: '2022 - Presente',
      description: 'Desarrollo de aplicaciones web escalables usando React, Node.js y MongoDB.'
    },
    {
      title: 'Desarrollador Frontend',
      company: 'Digital Agency Co.',
      period: '2020 - 2022',
      description: 'Creación de interfaces de usuario modernas y responsivas para diversos clientes.'
    },
    {
      title: 'Desarrollador Junior',
      company: 'StartUp Innovation',
      period: '2019 - 2020',
      description: 'Primeros pasos en el desarrollo web, trabajando con HTML, CSS y JavaScript.'
    }
  ];

  const scrollTo = (elementId) => {
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-gray-900/95 backdrop-blur-sm z-50 transition-all duration-300">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Tu Nombre
            </div>
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'skills', 'experience', 'hobbies', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollTo(section)}
                  className={`capitalize transition-colors duration-300 hover:text-blue-400 ${
                    activeSection === section ? 'text-blue-400' : 'text-gray-300'
                  }`}
                >
                  {section === 'about' ? 'Sobre mí' : 
                   section === 'skills' ? 'Habilidades' :
                   section === 'experience' ? 'Experiencia' :
                   section === 'hobbies' ? 'Hobbies' :
                   section === 'contact' ? 'Contacto' : 'Inicio'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent animate-pulse">
              TU NOMBRE
            </h1>
            <h2 className="text-2xl md:text-3xl text-gray-400 mb-8 font-light">
              Desarrollador Full Stack & Diseñador
            </h2>
            <p className="text-xl text-gray-300 mb-10 leading-relaxed">
              Apasionado por crear experiencias digitales excepcionales que combinen 
              funcionalidad y estética. Especializado en tecnologías modernas y 
              soluciones innovadoras.
            </p>
            <div className="flex space-x-4">
              <button 
                onClick={() => scrollTo('contact')}
                className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
              >
                Contáctame
              </button>
              <button 
                onClick={() => scrollTo('about')}
                className="border-2 border-gray-600 px-8 py-4 rounded-lg font-semibold hover:border-blue-400 hover:text-blue-400 transition-all duration-300 transform hover:scale-105"
              >
                Conoce más
              </button>
            </div>
          </div>
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="relative">
              <div className="w-80 h-80 mx-auto bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center shadow-2xl animate-pulse">
                <div className="w-80 h-80 mx-auto bg-gradient-to-br from-blue-400 to-purple-400 rounded-full p-2 shadow-2xl">
                <img 
                  src="/yo.jpg" 
                  alt="Tu Nombre - Desarrollador Full Stack"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              </div>
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur opacity-1 animate-pulse"></div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-gray-400" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gray-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Sobre Mí
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                Soy un desarrollador full stack con más de 4 años de experiencia creando 
                soluciones web innovadoras. Mi pasión por la tecnología me impulsa a estar 
                siempre actualizado con las últimas tendencias y mejores prácticas.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Me especializo en JavaScript, React, Node.js y bases de datos, pero siempre 
                estoy dispuesto a aprender nuevas tecnologías que me permitan crear mejores 
                productos.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Cuando no estoy programando, disfruto de la fotografía, tocar música y 
                explorar nuevos lugares para tomar el mejor café de la ciudad.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gray-700 p-6 rounded-lg transform hover:scale-105 transition-transform duration-300">
                <Award className="w-12 h-12 text-blue-400 mb-4" />
                <h3 className="text-xl font-semibold mb-2">4+ Años</h3>
                <p className="text-gray-400">Experiencia profesional</p>
              </div>
              <div className="bg-gray-700 p-6 rounded-lg transform hover:scale-105 transition-transform duration-300">
                <Code className="w-12 h-12 text-purple-400 mb-4" />
                <h3 className="text-xl font-semibold mb-2">50+ Proyectos</h3>
                <p className="text-gray-400">Completados exitosamente</p>
              </div>
              <div className="bg-gray-700 p-6 rounded-lg transform hover:scale-105 transition-transform duration-300">
                <Calendar className="w-12 h-12 text-green-400 mb-4" />
                <h3 className="text-xl font-semibold mb-2">24/7</h3>
                <p className="text-gray-400">Disponibilidad</p>
              </div>
              <div className="bg-gray-700 p-6 rounded-lg transform hover:scale-105 transition-transform duration-300">
                <Mail className="w-12 h-12 text-red-400 mb-4" />
                <h3 className="text-xl font-semibold mb-2">100%</h3>
                <p className="text-gray-400">Clientes satisfechos</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Habilidades
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <div 
                key={skill.name} 
                className="bg-gray-800 p-6 rounded-lg hover:bg-gray-700 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center mb-4">
                  <div className="text-blue-400 mr-4">{skill.icon}</div>
                  <h3 className="text-xl font-semibold">{skill.name}</h3>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-3 mb-2">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
                <p className="text-gray-400 text-sm">{skill.level}% Competencia</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6 bg-gray-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Experiencia
          </h2>
          <div className="space-y-8">
            {experience.map((exp, index) => (
              <div 
                key={index} 
                className="bg-gray-700 p-8 rounded-lg transform hover:scale-102 transition-all duration-300 hover:shadow-xl border-l-4 border-blue-500"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{exp.title}</h3>
                    <h4 className="text-xl text-blue-400 font-semibold">{exp.company}</h4>
                  </div>
                  <div className="text-gray-400 font-medium">{exp.period}</div>
                </div>
                <p className="text-gray-300 leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hobbies Section */}
      <section id="hobbies" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Mis Hobbies
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {hobbies.map((hobby, index) => (
              <div 
                key={hobby.name} 
                className="bg-gray-800 p-8 rounded-lg text-center hover:bg-gray-700 transition-all duration-300 transform hover:scale-105 hover:shadow-xl group"
              >
                <div className="text-blue-400 mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300">
                  {hobby.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{hobby.name}</h3>
                <p className="text-gray-400">{hobby.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gray-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Contacto
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <h3 className="text-2xl font-semibold mb-6">¡Hablemos!</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                Estoy siempre interesado en nuevas oportunidades y proyectos emocionantes. 
                Si tienes una idea o simplemente quieres conectar, no dudes en contactarme.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Mail className="w-6 h-6 text-blue-400" />
                  <span className="text-gray-300">tu.email@ejemplo.com</span>
                </div>
                <div className="flex items-center space-x-4">
                  <Phone className="w-6 h-6 text-blue-400" />
                  <span className="text-gray-300">+57 123 456 7890</span>
                </div>
                <div className="flex items-center space-x-4">
                  <MapPin className="w-6 h-6 text-blue-400" />
                  <span className="text-gray-300">Bogotá, Colombia</span>
                </div>
              </div>
              <div className="flex space-x-6">
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 transform hover:scale-110">
                  <Github className="w-8 h-8" />
                </a>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 transform hover:scale-110">
                  <Linkedin className="w-8 h-8" />
                </a>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <label className="block text-gray-300 mb-2">Nombre</label>
                <input 
                  type="text" 
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-400 transition-colors duration-300"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-400 transition-colors duration-300"
                  placeholder="tu@email.com"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Mensaje</label>
                <textarea 
                  rows="4" 
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-400 transition-colors duration-300 resize-none"
                  placeholder="Tu mensaje..."
                ></textarea>
              </div>
              <button 
                onClick={() => alert('¡Mensaje enviado! (Funcionalidad de ejemplo)')}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
              >
                Enviar Mensaje
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-8 px-6 text-center text-gray-400">
        <div className="max-w-6xl mx-auto">
          <p>&copy; 2025 Tu Nombre. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
import { Heart, Award, Users, Clock, Sparkles, Cookie } from 'lucide-react';

export default function About({setCurrentPage}) {
  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Pasión por Hornear",
      description: "Cada galleta y roll es horneado con amor y dedicación, usando recetas tradicionales perfeccionadas a lo largo de los años."
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Calidad Premium",
      description: "Seleccionamos cuidadosamente los mejores ingredientes para garantizar el sabor más auténtico y delicioso."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Comunidad",
      description: "Más que clientes, somos una familia que comparte el amor por los dulces momentos de la vida."
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Innovación",
      description: "Combinamos tradición con creatividad, creando sabores únicos que sorprenden en cada bocado."
    }
  ];

  const team = [
    {
      name: "María González",
      role: "Chef Pastelera",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop",
      description: "15 años de experiencia en repostería artesanal"
    },
    {
      name: "Carlos Martínez",
      role: "Maestro Panadero",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
      description: "Especialista en masas y fermentación"
    },
    {
      name: "Ana Silva",
      role: "Gerente de Calidad",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop",
      description: "Garantiza la excelencia en cada producto"
    }
  ];

  const stats = [
    { number: "10+", label: "Años de Experiencia" },
    { number: "50k+", label: "Clientes Felices" },
    { number: "100+", label: "Recetas Únicas" },
    { number: "5★", label: "Calificación Promedio" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-cyan-400 to-blue-600 text-white py-20">
        <div className="absolute inset-0 overflow-hidden opacity-10">
          <div className="absolute top-10 left-20 text-6xl animate-float">🍪</div>
          <div className="absolute top-32 right-32 text-4xl animate-float-slow animation-delay-1000">🍪</div>
          <div className="absolute bottom-20 left-40 text-8xl animate-float-reverse animation-delay-2000">🍪</div>
          <div className="absolute top-1/2 right-20 text-5xl animate-float animation-delay-3000">🍪</div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <div className="inline-block mb-6">
              <div className="w-24 h-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center backdrop-blur-sm animate-bounce-slow">
                <Cookie className="w-12 h-12" />
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Nuestra Historia
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Horneando felicidad desde 2013, una galleta a la vez
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-900">
                Todo Comenzó con una
                <span className="block text-blue-600">Receta de la Abuela</span>
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                En 2013, María González decidió compartir la receta secreta de galletas de su abuela con el mundo. Lo que comenzó como un pequeño emprendimiento en su cocina, se transformó en Sweet Bakery, el lugar favorito de miles de personas para encontrar las galletas y rolls más deliciosos.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Cada producto que sale de nuestro horno lleva consigo la misma dedicación y amor con la que la abuela de María horneaba para su familia. Creemos que los mejores momentos de la vida se comparten alrededor de buenos dulces.
              </p>
              <div className="flex items-center space-x-4 pt-4">
                <Clock className="w-6 h-6 text-blue-600" />
                <span className="text-gray-700 font-medium">Horneamos frescos todos los días desde las 6:00 AM</span>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-3xl transform rotate-3"></div>
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&h=600&fit=crop"
                alt="Panadería"
                className="relative rounded-3xl shadow-2xl w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center transform hover:scale-110 transition-transform duration-300"
              >
                <div className="text-5xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nuestros Valores
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Los principios que guían cada paso de nuestro proceso
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-2xl flex items-center justify-center mb-6 text-blue-600 group-hover:scale-110 transition-transform">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-b from-white to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Conoce a Nuestro Equipo
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Los maestros detrás de cada delicia
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative overflow-hidden group">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-blue-600 font-semibold mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600">
                    {member.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-600 opacity-5"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="bg-white rounded-3xl shadow-2xl p-10 md:p-16 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-8">
              <Heart className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Nuestra Misión
            </h2>
            <p className="text-xl text-gray-700 leading-relaxed">
              Crear momentos de felicidad y conexión a través de productos horneados excepcionales. Cada galleta y roll que preparamos está diseñado para endulzar tu día y crear recuerdos inolvidables con las personas que amas.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-cyan-400 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            ¿Listo para Probar Nuestras Delicias?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Visítanos hoy y descubre por qué somos la pastelería favorita de la ciudad
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-blue-600 rounded-full font-semibold text-lg hover:shadow-xl transform hover:-translate-y-1 transition-all">
              Ver Nuestro Menú
            </button>
            <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold text-lg hover:bg-white hover:text-blue-600 transition-all">
              Contáctanos
            </button>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-30px) rotate(180deg);
          }
        }

        @keyframes floatSlow {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-40px) rotate(-180deg);
          }
        }

        @keyframes floatReverse {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(40px) rotate(360deg);
          }
        }

        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        .animate-float {
          animation: float 8s ease-in-out infinite;
        }

        .animate-float-slow {
          animation: floatSlow 12s ease-in-out infinite;
        }

        .animate-float-reverse {
          animation: floatReverse 10s ease-in-out infinite;
        }

        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }

        .animation-delay-1000 {
          animation-delay: 1s;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-3000 {
          animation-delay: 3s;
        }
      `}</style>
    </div>
  );
}
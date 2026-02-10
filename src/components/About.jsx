import React from 'react';
import { Star } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="py-20 bg-blue-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
                    <div className="relative">
                        <div className="relative rounded-lg overflow-hidden shadow-xl aspect-w-4 aspect-h-3">
                            <img
                                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                alt="Equipo médico"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        {/* Experience badge */}
                        <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-lg border border-gray-100 hidden sm:block">
                            <div className="flex items-center gap-4">
                                <div className="bg-yellow-100 p-3 rounded-full text-yellow-600">
                                    <Star size={24} fill="currentColor" />
                                </div>
                                <div>
                                    <p className="text-3xl font-bold text-gray-900">10+</p>
                                    <p className="text-sm text-gray-500 font-medium">Años de Experiencia</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 lg:mt-0">
                        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl mb-6">
                            Comprometidos con tu Salud Oral
                        </h2>
                        <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                            En DentalCare+, creemos que una visita al dentista debe ser una experiencia positiva y cómoda. Nuestro equipo de especialistas altamente calificados utiliza las últimas tecnologías para garantizar diagnósticos precisos y tratamientos efectivos.
                        </p>
                        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                            Nos especializamos en crear sonrisas saludables y hermosas, brindando atención personalizada a cada paciente en un ambiente relajado y moderno.
                        </p>

                        <div className="grid grid-cols-2 gap-6">
                            {[
                                'Equipo Especializado',
                                'Tecnología 3D',
                                'Atención Personalizada',
                                'Ambiente Relajante'
                            ].map((item) => (
                                <div key={item} className="flex items-center text-gray-700 font-medium">
                                    <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                                    {item}
                                </div>
                            ))}
                        </div>

                        <div className="mt-10">
                            <a href="#contact" className="text-blue-600 font-semibold hover:text-blue-700 flex items-center group">
                                Conoce a nuestro equipo
                                <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;

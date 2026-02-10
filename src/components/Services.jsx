import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Stethoscope, Smile, ShieldCheck, Clock, Heart } from 'lucide-react';

const services = [
    {
        title: 'Odontología General',
        description: 'Limpiezas, revisiones y tratamientos preventivos para mantener tu salud oral.',
        icon: Stethoscope,
    },
    {
        title: 'Estética Dental',
        description: 'Blanqueamientos y carillas para que luzcas una sonrisa radiante y perfecta.',
        icon: Sparkles,
    },
    {
        title: 'Ortodoncia',
        description: 'Alineación dental con brackets convencionales o invisibles para todas las edades.',
        icon: Smile,
    },
    {
        title: 'Implantes Dentales',
        description: 'Soluciones permanentes y naturales para reemplazar dientes perdidos.',
        icon: ShieldCheck,
    },
    {
        title: 'Endodoncia',
        description: 'Tratamientos de conducto sin dolor para salvar tus dientes naturales.',
        icon: Heart,
    },
    {
        title: 'Atención de Urgencias',
        description: 'Disponibilidad inmediata para atender dolor o accidentes dentales.',
        icon: Clock,
    },
];

const Services = () => {
    return (
        <section id="services" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                        Nuestros Servicios
                    </h2>
                    <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
                        Ofrecemos una amplia gama de tratamientos especializados para cubrir todas tus necesidades dentales.
                    </p>
                </div>

                <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            whileHover={{ y: -5 }}
                            className="relative p-8 bg-gray-50 border border-gray-100 rounded-2xl hover:shadow-xl transition-all duration-300"
                        >
                            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-blue-50 rounded-full opacity-50 blur-xl"></div>
                            <div className="relative">
                                <div className="inline-flex items-center justify-center p-3 bg-blue-100 rounded-xl text-blue-600 mb-5">
                                    <service.icon size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                                <p className="text-gray-500 leading-relaxed">
                                    {service.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;

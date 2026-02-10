import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="mb-6 md:mb-0">
                        <span className="text-2xl font-bold text-white">DentalCare+</span>
                        <p className="mt-2 text-gray-400 text-sm">Cuidando tu sonrisa cada día.</p>
                    </div>

                    <div className="flex space-x-6 mb-6 md:mb-0">
                        <a href="#" className="text-gray-400 hover:text-white transition-colors">
                            <Facebook size={24} />
                        </a>
                        <a href="#" className="text-gray-400 hover:text-white transition-colors">
                            <Instagram size={24} />
                        </a>
                        <a href="#" className="text-gray-400 hover:text-white transition-colors">
                            <Twitter size={24} />
                        </a>
                    </div>

                    <div className="text-gray-400 text-sm">
                        &copy; {new Date().getFullYear()} DentalCare+. All rights reserved.
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

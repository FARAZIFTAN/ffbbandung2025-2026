import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Mail, MapPin, Phone, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-gradient-to-r from-orange-500 to-red-600 p-2 rounded-lg">
                <Users className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl">Komunitas Flobamora</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Wadah persatuan putra-putri Indonesia Timur untuk mempererat tali persaudaraan, 
              melestarikan budaya, dan membangun solidaritas sesama anak bangsa.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-orange-500 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-orange-500 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-orange-500 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Tautan Cepat</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-gray-300 hover:text-orange-500 transition-colors">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link to="/news" className="text-gray-300 hover:text-orange-500 transition-colors">
                  Berita & Artikel
                </Link>
              </li>
              <li>
                <Link to="/events" className="text-gray-300 hover:text-orange-500 transition-colors">
                  Acara & Kegiatan
                </Link>
              </li>
              <li>
                <Link to="/members" className="text-gray-300 hover:text-orange-500 transition-colors">
                  Direktori Anggota
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Kontak</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-orange-500" />
                <span className="text-gray-300 text-sm">
                  Jakarta, Indonesia
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-orange-500" />
                <span className="text-gray-300 text-sm">
                  info@flobamora.org
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-orange-500" />
                <span className="text-gray-300 text-sm">
                  +62 812-3456-7890
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 Komunitas Flobamora. Seluruh hak cipta dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
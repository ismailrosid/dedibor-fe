import React from 'react';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';
import { CompanyProfile } from '../../types';

interface TopBarProps {
  company: CompanyProfile;
}

export const TopBar: React.FC<TopBarProps> = ({ company }) => {
  return (
    <div className="bg-brand-dark text-slate-300 text-xs py-2.5 border-b border-slate-800/80 hidden md:block">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <MapPin className="w-3.5 h-3.5 text-sky-400" />
            <span>Gunung Putri, Bogor, Cibubur, Bekasi, Depok & Sekitarnya</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="w-3.5 h-3.5 text-sky-400" />
            <span>{company.operatingHours.weekday}</span>
          </div>
        </div>
        <div className="flex items-center space-x-5">
          <a
            href={`tel:${company.phoneRaw}`}
            className="hover:text-white transition flex items-center space-x-1.5"
          >
            <Phone className="w-3.5 h-3.5 text-sky-400" />
            <span>{company.phoneDisplay}</span>
          </a>
          <a
            href={`mailto:${company.email}`}
            className="hover:text-white transition flex items-center space-x-1.5"
          >
            <Mail className="w-3.5 h-3.5 text-sky-400" />
            <span>{company.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default TopBar;

import { DollarSign, Globe } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary-100 rounded-xl">
              <DollarSign className="w-8 h-8 text-primary-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dólar Bolivia Hoy</h1>
              <p className="text-gray-600">Tasas de cambio en tiempo real</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 text-gray-600">
              <Globe className="w-5 h-5" />
              <span className="font-medium">Bolivia (BOB)</span>
            </div>
            <div className="text-sm text-gray-500">
              <span className="font-medium">Fuente:</span> dolarboliviahoy.com
            </div>
          </div>
        </div>
        
        <div className="mt-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full">
            <span className="text-sm font-medium text-gray-700">Actualizado automáticamente cada 2 horas</span>
            <div className="w-2 h-2 bg-success-500 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
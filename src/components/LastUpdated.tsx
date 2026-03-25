import { Clock, RefreshCw, Info } from 'lucide-react';

interface LastUpdatedProps {
  lastUpdated: Date | null;
  lastRefresh: Date | null;
}

const LastUpdated = ({ lastUpdated, lastRefresh }: LastUpdatedProps) => {
  const formatTime = (date: Date | null) => {
    if (!date) return 'N/A';
    
    return date.toLocaleString('es-BO', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  return (
    <footer className="bg-gray-900 text-gray-300 py-8 mt-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5" />
              <h3 className="text-lg font-semibold">Información de Actualización</h3>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-400">Último scraping:</span>
                <span className="font-medium">{formatTime(lastUpdated)}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-400">Última recarga:</span>
                <span className="font-medium">
                  {lastRefresh ? formatTime(lastRefresh) : 'No recargado'}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-400">Próximo scraping:</span>
                <span className="font-medium">
                  {lastUpdated 
                    ? new Date(lastUpdated.getTime() + 2 * 60 * 60 * 1000).toLocaleTimeString('es-BO')
                    : 'N/A'}
                </span>
              </div>
            </div>
          </div>
          
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Info className="w-5 h-5" />
              <h3 className="text-lg font-semibold">Acerca del Sistema</h3>
            </div>
            
            <div className="space-y-3 text-gray-400">
              <p>
                Este sistema obtiene datos de <strong>dolarboliviahoy.com</strong> automáticamente cada 2 horas.
              </p>
              <p>
                Los datos incluyen tasas oficiales, paralelas y de los principales bancos de Bolivia.
              </p>
              <p>
                <span className="inline-flex items-center gap-1">
                  <RefreshCw className="w-4 h-4" />
                  <strong>Nota:</strong> Los datos se actualizan automáticamente en la página.
                </span>
              </p>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-gray-800 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Dólar Bolivia Hoy - Clon Local Funcional</p>
          <p className="mt-1">Sistema desarrollado con NestJS, React, TypeScript y Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};

export default LastUpdated;
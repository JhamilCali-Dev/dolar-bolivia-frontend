import { useEffect, useState } from 'react';
import { DollarSign, RefreshCw, TrendingUp, Banknote, Clock, ArrowUpDown } from 'lucide-react';
import RateCard from './components/RateCard';
import Header from './components/Header';
import LastUpdated from './components/LastUpdated';
import { useRates } from './hooks/useRates';
import type { Rate } from './types/rate';

function App() {
  const { rates, lastUpdated, loading, error, refreshRates } = useRates();
  const [lastRefresh, setLastRefresh] = useState<Date | null>(null);

  const handleRefresh = async () => {
    await refreshRates();
    setLastRefresh(new Date());
  };

  // Group rates by type
  const officialRates = rates.filter(rate => rate.type === 'oficial');
  const parallelRates = rates.filter(rate => rate.type === 'paralelo');
  const bankRates = rates.filter(rate => rate.type.startsWith('banco_'));

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Stats Bar */}
        <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-6 shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Tipos</p>
                <p className="text-3xl font-bold text-gray-800">{rates.length}</p>
              </div>
              <DollarSign className="w-10 h-10 text-primary-600" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Bancos</p>
                <p className="text-3xl font-bold text-gray-800">{bankRates.length}</p>
              </div>
              <Banknote className="w-10 h-10 text-success-600" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Última Actualización</p>
                <p className="text-lg font-semibold text-gray-800">
                  {lastUpdated ? new Date(lastUpdated).toLocaleTimeString('es-BO') : 'N/A'}
                </p>
              </div>
              <Clock className="w-10 h-10 text-gray-600" />
            </div>
          </div>
        </div>

        {/* Refresh Button */}
        <div className="flex justify-end mb-6">
          <button
            onClick={handleRefresh}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            {loading ? 'Actualizando...' : 'Actualizar Tasas'}
          </button>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700">Error: {error}</p>
          </div>
        )}

        {/* Official Rates */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-6 h-6 text-primary-600" />
            <h2 className="text-2xl font-bold text-gray-800">Dólar Oficial</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {officialRates.map((rate) => (
              <RateCard key={rate.id} rate={rate} />
            ))}
          </div>
        </section>

        {/* Parallel Rates */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <ArrowUpDown className="w-6 h-6 text-orange-600" />
            <h2 className="text-2xl font-bold text-gray-800">Dólar Paralelo</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {parallelRates.map((rate) => (
              <RateCard key={rate.id} rate={rate} />
            ))}
          </div>
        </section>

        {/* Bank Rates */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <Banknote className="w-6 h-6 text-success-600" />
            <h2 className="text-2xl font-bold text-gray-800">Bancos</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bankRates.map((rate) => (
              <RateCard key={rate.id} rate={rate} />
            ))}
          </div>
        </section>
      </main>

      <LastUpdated lastUpdated={lastUpdated} lastRefresh={lastRefresh} />
    </div>
  );
}

export default App;
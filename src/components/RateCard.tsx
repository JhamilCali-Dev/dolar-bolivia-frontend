import { TrendingUp, TrendingDown, Banknote, Building } from 'lucide-react';
import type { Rate } from '../types/rate';

interface RateCardProps {
  rate: Rate;
}

const RateCard = ({ rate }: RateCardProps) => {
  const getIcon = () => {
    if (rate.type.includes('banco')) {
      return <Building className="w-6 h-6" />;
    }
    return <Banknote className="w-6 h-6" />;
  };

  const getCardColor = () => {
    switch (rate.type) {
      case 'oficial':
        return 'border-primary-200 bg-gradient-to-br from-primary-50 to-white';
      case 'paralelo':
        return 'border-orange-200 bg-gradient-to-br from-orange-50 to-white';
      default:
        return 'border-success-200 bg-gradient-to-br from-success-50 to-white';
    }
  };

  const getTypeLabel = () => {
    switch (rate.type) {
      case 'oficial':
        return 'Oficial';
      case 'paralelo':
        return 'Paralelo';
      default:
        return 'Banco';
    }
  };

  const getTypeColor = () => {
    switch (rate.type) {
      case 'oficial':
        return 'bg-primary-100 text-primary-800';
      case 'paralelo':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-success-100 text-success-800';
    }
  };

  const spread = rate.sell - rate.buy;
  const spreadPercentage = ((spread / rate.buy) * 100).toFixed(2);

  return (
    <div className={`rounded-xl border-2 p-6 shadow-card hover:shadow-card-hover transition-shadow duration-300 ${getCardColor()}`}>
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${getTypeColor()}`}>
            {getIcon()}
          </div>
          <div>
            <h3 className="font-bold text-lg text-gray-900">{rate.name}</h3>
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${getTypeColor()}`}>
              {getTypeLabel()}
            </span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-500">Spread</div>
          <div className="text-lg font-bold text-gray-800">{spread.toFixed(4)} Bs</div>
          <div className="text-sm text-gray-600">{spreadPercentage}%</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600 text-sm">Compra</span>
            <TrendingDown className="w-4 h-4 text-success-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{rate.buy.toFixed(4)}</div>
          <div className="text-sm text-gray-500">Bs por USD</div>
        </div>
        
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600 text-sm">Venta</span>
            <TrendingUp className="w-4 h-4 text-red-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{rate.sell.toFixed(4)}</div>
          <div className="text-sm text-gray-500">Bs por USD</div>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-200">
        <div className="flex justify-between items-center text-sm text-gray-600">
          <span>Última actualización:</span>
          <span className="font-medium">
            {new Date(rate.lastUpdated).toLocaleTimeString('es-BO', {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </span>
        </div>
        <div className="mt-2 text-xs text-gray-500">
          {rate.currency || 'USD'} • ID: {rate.id}
        </div>
      </div>
    </div>
  );
};

export default RateCard;
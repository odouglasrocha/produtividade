import { Clock, Activity, Target, Plus, Award } from 'lucide-react';

interface ResultsProps {
  results: {
    elapsedHours: number;
    productionRate: number;
    remainingHours: number;
    additionalProduction: number;
    totalEstimated: number;
  };
}

function formatNumber(value: number): string {
  return value.toFixed(2).replace('.', ',');
}

export function ResultsDisplay({ results }: ResultsProps) {
  const metrics = [
    {
      icon: Clock,
      label: 'Tempo Decorrido',
      value: `${formatNumber(results.elapsedHours)} horas`,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      icon: Activity,
      label: 'Taxa de Produção',
      value: `${formatNumber(results.productionRate)} ton/hora`,
      color: 'text-green-600',
      bg: 'bg-green-50',
    },
    {
      icon: Target,
      label: 'Tempo Restante',
      value: `${formatNumber(results.remainingHours)} horas`,
      color: 'text-orange-600',
      bg: 'bg-orange-50',
    },
    {
      icon: Plus,
      label: 'Produção Adicional',
      value: `${formatNumber(results.additionalProduction)} toneladas`,
      color: 'text-purple-600',
      bg: 'bg-purple-50',
    },
  ];

  return (
    <div className="mt-8 space-y-6">
      <div className="grid md:grid-cols-2 gap-4">
        {metrics.map((metric, index) => (
          <div
            key={index}
            className={`${metric.bg} rounded-xl p-5 border-2 border-transparent hover:border-gray-200 transition-all`}
          >
            <div className="flex items-start gap-3">
              <div className={`${metric.color} mt-1`}>
                <metric.icon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600 mb-1">
                  {metric.label}
                </p>
                <p className={`text-xl font-bold ${metric.color}`}>
                  {metric.value}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-2">
          <Award className="w-7 h-7 text-white" />
          <h3 className="text-lg font-bold text-white">
            Produção Total Estimada
          </h3>
        </div>
        <p className="text-4xl font-bold text-white">
          {formatNumber(results.totalEstimated)} toneladas
        </p>
      </div>
    </div>
  );
}

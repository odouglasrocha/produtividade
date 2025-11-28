import { useState, useEffect } from 'react';
import { Clock, TrendingUp } from 'lucide-react';
import { calculateProduction } from '../utils/calculations';
import { TimeInput } from './TimeInput';
import { ResultsDisplay } from './ResultsDisplay';

export function Calculator() {
  const [startTime, setStartTime] = useState('');
  const [currentTime, setCurrentTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [currentProduction, setCurrentProduction] = useState('');
  const [results, setResults] = useState<ReturnType<typeof calculateProduction> | null>(null);

  useEffect(() => {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const parts = formatter.formatToParts(now);
    const hour = parts.find(p => p.type === 'hour')?.value || '00';
    const minute = parts.find(p => p.type === 'minute')?.value || '00';
    setCurrentTime(`${hour}:${minute}`);
  }, []);

  const handleCalculate = () => {
    if (!startTime || !currentTime || !endTime || !currentProduction) {
      return;
    }

    const result = calculateProduction(
      startTime,
      currentTime,
      endTime,
      parseFloat(currentProduction)
    );

    setResults(result);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-white" />
            <h1 className="text-2xl font-bold text-white">
              Calculadora de Produtividade Industrial
            </h1>
          </div>
          <p className="text-blue-100 mt-2">
            Estime a produção futura com base no desempenho atual
          </p>
        </div>

        <div className="p-8">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <TimeInput
              label="Horário Inicial"
              value={startTime}
              onChange={setStartTime}
              icon={Clock}
            />
            <TimeInput
              label="Horário Atual"
              value={currentTime}
              onChange={setCurrentTime}
              icon={Clock}
            />
            <TimeInput
              label="Horário Final"
              value={endTime}
              onChange={setEndTime}
              icon={Clock}
            />
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Produção Atual (toneladas)
              </label>
              <input
                type="number"
                step="0.01"
                value={currentProduction}
                onChange={(e) => setCurrentProduction(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                placeholder="Ex: 24.52"
              />
            </div>
          </div>

          <button
            onClick={handleCalculate}
            disabled={!startTime || !currentTime || !endTime || !currentProduction}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            Calcular Estimativa
          </button>

          {results && <ResultsDisplay results={results} />}
        </div>
      </div>
    </div>
  );
}

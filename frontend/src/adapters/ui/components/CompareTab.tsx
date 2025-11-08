import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { GetComparisonUseCase } from '../../../core/application/getComparisonUseCase';
import { ApiClient } from '../../infrastructure/api/apiClient';
import type { ComparisonResult } from '../../../core/domain/comparison';
import { TARGET_GHG_INTENSITY } from '../../../core/domain/comparison';

const CompareTab = () => {
  const [comparisons, setComparisons] = useState<ComparisonResult[]>([]);
  const [loading, setLoading] = useState(false);

  const comparisonUseCase = new GetComparisonUseCase(new ApiClient());

  useEffect(() => {
    fetchComparisons();
  }, []);

  const fetchComparisons = async () => {
    setLoading(true);
    try {
      const data = await comparisonUseCase.getComparison();
      setComparisons(data);
    } catch (error) {
      console.error('Error fetching comparisons:', error);
    } finally {
      setLoading(false);
    }
  };

  const chartData = comparisons.map((comp) => ({
    routeId: comp.routeId,
    baseline: comp.baselineGhgIntensity,
    comparison: comp.comparisonGhgIntensity,
    target: TARGET_GHG_INTENSITY,
  }));

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-gray-800">📊 GHG Intensity Comparison</h2>

      <div className="mb-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
        <p className="text-lg font-semibold text-blue-800">
          Target GHG Intensity: <span className="font-mono text-xl">{TARGET_GHG_INTENSITY} gCO₂e/MJ</span>
        </p>
        <p className="text-sm text-blue-600 mt-1">
          (2% below 91.16 gCO₂e/MJ baseline)
        </p>
      </div>

      {loading ? (
        <div className="loading-spinner"></div>
      ) : (
        <>
          <div className="table-container mb-8">
            <table className="table">
              <thead>
                <tr>
                  <th>Route ID</th>
                  <th>Baseline GHG Intensity</th>
                  <th>Comparison GHG Intensity</th>
                  <th>% Difference</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {comparisons.map((comp) => (
                  <tr key={comp.routeId}>
                    <td className="font-medium">{comp.routeId}</td>
                    <td className="font-mono">{comp.baselineGhgIntensity.toFixed(2)}</td>
                    <td className="font-mono">{comp.comparisonGhgIntensity.toFixed(2)}</td>
                    <td className={`font-mono font-semibold ${comp.percentDiff >= 0 ? 'text-red-600' : 'text-green-600'}`}>
                      {comp.percentDiff >= 0 ? '+' : ''}{comp.percentDiff.toFixed(2)}%
                    </td>
                    <td>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        comp.compliant
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {comp.compliant ? '✅ Compliant' : '❌ Non-compliant'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="chart-container">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">GHG Intensity Comparison Chart</h3>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis
                  dataKey="routeId"
                  tick={{ fontSize: 12 }}
                  axisLine={{ stroke: '#cbd5e1' }}
                />
                <YAxis
                  tick={{ fontSize: 12 }}
                  axisLine={{ stroke: '#cbd5e1' }}
                  label={{ value: 'GHG Intensity (gCO₂e/MJ)', angle: -90, position: 'insideLeft' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}
                />
                <Legend />
                <Bar dataKey="baseline" fill="#3b82f6" name="Baseline" radius={[4, 4, 0, 0]} />
                <Bar dataKey="comparison" fill="#10b981" name="Comparison" radius={[4, 4, 0, 0]} />
                <Bar dataKey="target" fill="#ef4444" name="Target" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  );
};

export default CompareTab;

import { useState, useEffect } from 'react';
import { BankingUseCase } from '../../../core/application/bankingUseCase';
import { ApiClient } from '../../infrastructure/api/apiClient';
import type { ComplianceBanking, BankingAction } from '../../../core/domain/compliance';

const BankingTab = () => {
  const [compliance, setCompliance] = useState<ComplianceBanking | null>(null);
  const [year, setYear] = useState(2024);
  const [loading, setLoading] = useState(false);

  const bankingUseCase = new BankingUseCase(new ApiClient());

  useEffect(() => {
    fetchCompliance();
  }, [year]);

  const fetchCompliance = async () => {
    setLoading(true);
    try {
      const data = await bankingUseCase.getComplianceBanking(year);
      setCompliance(data);
    } catch (error) {
      console.error('Error fetching compliance:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBankSurplus = async () => {
    if (!compliance || compliance.cbBefore <= 0) return;
    const action: BankingAction = { year, amount: compliance.cbBefore };
    try {
      await bankingUseCase.bankSurplus(action);
      alert('Surplus banked successfully');
      fetchCompliance();
    } catch (error) {
      console.error('Error banking surplus:', error);
      alert('Error banking surplus');
    }
  };

  const handleApplyBanked = async () => {
    if (!compliance || compliance.cbBefore >= 0) return;
    const action: BankingAction = { year, amount: Math.abs(compliance.cbBefore) };
    try {
      await bankingUseCase.applyBanked(action);
      alert('Banked amount applied successfully');
      fetchCompliance();
    } catch (error) {
      console.error('Error applying banked:', error);
      alert('Error applying banked');
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Banking</h2>
      <div className="mb-4">
        <label className="block mb-2">Year:</label>
        <input
          type="number"
          value={year}
          onChange={(e) => setYear(parseInt(e.target.value))}
          className="border p-2 rounded"
        />
      </div>
      {loading ? (
        <p>Loading...</p>
      ) : compliance ? (
        <div>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-100 p-4 rounded">
              <h3 className="font-bold">CB Before</h3>
              <p className="text-2xl">{compliance.cbBefore}</p>
            </div>
            <div className="bg-green-100 p-4 rounded">
              <h3 className="font-bold">Applied</h3>
              <p className="text-2xl">{compliance.applied}</p>
            </div>
            <div className="bg-yellow-100 p-4 rounded">
              <h3 className="font-bold">CB After</h3>
              <p className="text-2xl">{compliance.cbAfter}</p>
            </div>
          </div>
          <div className="flex gap-4">
            <button
              onClick={handleBankSurplus}
              disabled={compliance.cbBefore <= 0}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:bg-gray-300"
            >
              Bank Surplus
            </button>
            <button
              onClick={handleApplyBanked}
              disabled={compliance.cbBefore >= 0}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 disabled:bg-gray-300"
            >
              Apply Banked
            </button>
          </div>
        </div>
      ) : (
        <p>No data available</p>
      )}
    </div>
  );
};

export default BankingTab;

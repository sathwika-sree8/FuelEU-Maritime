import { useState, useEffect } from 'react';
import { PoolingUseCase } from '../../../core/application/poolingUseCase';
import { ApiClient } from '../../infrastructure/api/apiClient';
import type { PoolMember, CreatePoolRequest, Pool } from '../../../core/domain/pool';

const PoolingTab = () => {
  const [members, setMembers] = useState<PoolMember[]>([]);
  const [year, setYear] = useState(2024);
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [pool, setPool] = useState<Pool | null>(null);
  const [loading, setLoading] = useState(false);

  const poolingUseCase = new PoolingUseCase(new ApiClient());

  useEffect(() => {
    fetchMembers();
  }, [year]);

  const fetchMembers = async () => {
    setLoading(true);
    try {
      const data = await poolingUseCase.getAdjustedCb(year);
      setMembers(data);
    } catch (error) {
      console.error('Error fetching members:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePool = async () => {
    if (selectedMembers.length === 0) return;
    const request: CreatePoolRequest = { members: selectedMembers };
    try {
      const newPool = await poolingUseCase.createPool(request);
      setPool(newPool);
      alert('Pool created successfully');
    } catch (error) {
      console.error('Error creating pool:', error);
      alert('Error creating pool');
    }
  };

  const totalAdjustedCb = members.reduce((sum, member) => sum + member.adjustedCbBefore, 0);
  const isValid = totalAdjustedCb >= 0;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Pooling</h2>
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
      ) : (
        <>
          <table className="w-full border-collapse border border-gray-300 mb-6">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 p-2">Select</th>
                <th className="border border-gray-300 p-2">Ship ID</th>
                <th className="border border-gray-300 p-2">Adjusted CB Before</th>
                <th className="border border-gray-300 p-2">Adjusted CB After</th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => (
                <tr key={member.shipId}>
                  <td className="border border-gray-300 p-2">
                    <input
                      type="checkbox"
                      checked={selectedMembers.includes(member.shipId)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedMembers([...selectedMembers, member.shipId]);
                        } else {
                          setSelectedMembers(selectedMembers.filter(id => id !== member.shipId));
                        }
                      }}
                    />
                  </td>
                  <td className="border border-gray-300 p-2">{member.shipId}</td>
                  <td className="border border-gray-300 p-2">{member.adjustedCbBefore}</td>
                  <td className="border border-gray-300 p-2">{member.adjustedCbAfter}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mb-4">
            <p className={`text-lg font-bold ${isValid ? 'text-green-600' : 'text-red-600'}`}>
              Pool Sum: {totalAdjustedCb}
            </p>
          </div>
          <button
            onClick={handleCreatePool}
            disabled={!isValid || selectedMembers.length === 0}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:bg-gray-300"
          >
            Create Pool
          </button>
          {pool && (
            <div className="mt-6">
              <h3 className="text-xl font-bold mb-2">Created Pool</h3>
              <p>Pool ID: {pool.poolId}</p>
              <p>Total Adjusted CB: {pool.totalAdjustedCb}</p>
              <p>Valid: {pool.isValid ? 'Yes' : 'No'}</p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default PoolingTab;

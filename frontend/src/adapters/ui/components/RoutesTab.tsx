import { useState, useEffect } from 'react';
import { GetRoutesUseCase } from '../../../core/application/getRoutesUseCase';
import { ApiClient } from '../../infrastructure/api/apiClient';
import type { Route, RouteFilters } from '../../../core/domain/route';

const RoutesTab = () => {
  const [routes, setRoutes] = useState<Route[]>([]);
  const [filters, setFilters] = useState<RouteFilters>({});
  const [loading, setLoading] = useState(false);

  const routesUseCase = new GetRoutesUseCase(new ApiClient());

  useEffect(() => {
    fetchRoutes();
  }, [filters]);

  const fetchRoutes = async () => {
    setLoading(true);
    try {
      const data = await routesUseCase.getRoutes(filters);
      setRoutes(data);
    } catch (error) {
      console.error('Error fetching routes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSetBaseline = async (routeId: string) => {
    try {
      await routesUseCase.setBaseline(routeId);
      alert('Baseline set successfully');
      fetchRoutes(); // Refresh data
    } catch (error) {
      console.error('Error setting baseline:', error);
      alert('Error setting baseline');
    }
  };

  const handleFilterChange = (key: keyof RouteFilters, value: string | number | undefined) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-gray-800">📍 Routes Management</h2>

      <div className="mb-6 flex flex-wrap gap-4">
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Vessel Type</label>
          <select
            value={filters.vesselType || ''}
            onChange={(e) => handleFilterChange('vesselType', e.target.value)}
            className="select-field w-48"
          >
            <option value="">All Vessel Types</option>
            <option value="Container">Container</option>
            <option value="BulkCarrier">BulkCarrier</option>
            <option value="Tanker">Tanker</option>
            <option value="RoRo">RoRo</option>
          </select>
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Fuel Type</label>
          <select
            value={filters.fuelType || ''}
            onChange={(e) => handleFilterChange('fuelType', e.target.value)}
            className="select-field w-48"
          >
            <option value="">All Fuel Types</option>
            <option value="HFO">HFO</option>
            <option value="LNG">LNG</option>
            <option value="MGO">MGO</option>
          </select>
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Year</label>
          <input
            type="number"
            placeholder="Year"
            value={filters.year || ''}
            onChange={(e) => handleFilterChange('year', e.target.value ? parseInt(e.target.value) : undefined)}
            className="input-field w-48"
          />
        </div>
      </div>

      {loading ? (
        <div className="loading-spinner"></div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Route ID</th>
                <th>Vessel Type</th>
                <th>Fuel Type</th>
                <th>Year</th>
                <th>GHG Intensity (gCO₂e/MJ)</th>
                <th>Fuel Consumption (t)</th>
                <th>Distance (km)</th>
                <th>Total Emissions (t)</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {routes.map((route) => (
                <tr key={route.routeId}>
                  <td className="font-medium">{route.routeId}</td>
                  <td>{route.vesselType}</td>
                  <td>{route.fuelType}</td>
                  <td>{route.year}</td>
                  <td className="font-mono">{route.ghgIntensity.toFixed(2)}</td>
                  <td className="font-mono">{route.fuelConsumption.toLocaleString()}</td>
                  <td className="font-mono">{route.distance.toLocaleString()}</td>
                  <td className="font-mono">{route.totalEmissions.toLocaleString()}</td>
                  <td>
                    <button
                      onClick={() => handleSetBaseline(route.routeId)}
                      className="btn-primary text-sm"
                    >
                      Set Baseline
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default RoutesTab;

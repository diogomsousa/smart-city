import React, { useState, useEffect } from 'react';
import { fetchConnectorTypes } from '../../services/connectorTypes';

export default function ChargingStationForm({ chargingStation, updateChargingStation, selectedConnectorTypes, setSelectedConnectorTypes }) {

  const { locationType, zipCode, city, chargingStandard, voltageSupported, energyDelivered, minPowerRange, maxPowerRange, paymentModel, longitude, latitude } = chargingStation;

  const [connectorTypes, setConnectorTypes] = useState([]);

  useEffect(() => {
    const getCurrentData = async () => {
      const currentConnectorTypes = (await fetchConnectorTypes()).map((type, index) => ({
        id: index,
        name: type,
      }));

      setConnectorTypes(currentConnectorTypes);
    };

    getCurrentData();
  }, []);

  useEffect(() => {
    if (
      chargingStation.connectorTypeList?.length > 0 &&
      connectorTypes?.length > 0
    ) {
      const connTypeArr = connectorTypes.filter(conn =>
        chargingStation.connectorTypeList.includes(conn.name)
      );

      setSelectedConnectorTypes(connTypeArr);
    }
  }, [chargingStation.connectorTypeList, connectorTypes]);


  const handleChangeChargingStation = (e) => {
    const { name, value } = e.target;
    updateChargingStation({
      ...chargingStation,
      [name]: value,
    });
  };

  const handleSelectConnectorType = (e) => {
    const selectedId = parseInt(e.target.value, 10);
    const connectorType = connectorTypes.find(c => c.id === selectedId);

    if (connectorType && !selectedConnectorTypes.some(c => c.id === connectorType.id)) {
      setSelectedConnectorTypes([...selectedConnectorTypes, connectorType]);
    }

  }

  const handleRemoveConnectorType = (id) => setSelectedConnectorTypes(selectedConnectorTypes.filter(c => c.id !== id));


  return (
    <div>
      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="locationType">
          Location Type
        </label>
        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          type="text"
          placeholder="Location Type"
          name='locationType'
          onChange={handleChangeChargingStation}
          value={locationType} />
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="zipCode">
          Zip Code
        </label>
        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          type="text"
          placeholder="Zip Code (ex: 4654-323)"
          name='zipCode'
          onChange={handleChangeChargingStation}
          value={zipCode} />
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="city">
          City
        </label>
        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          type="text"
          placeholder="City"
          name='city'
          onChange={handleChangeChargingStation}
          value={city} />
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="chargingStandard">
          Charging Standard
        </label>
        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          type="text"
          placeholder="Charging Standard"
          name='chargingStandard'
          onChange={handleChangeChargingStation}
          value={chargingStandard} />
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="voltageSupported">
          Voltage Supported V
        </label>
        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          type="text"
          placeholder="Voltage "
          name='voltageSupported'
          onChange={handleChangeChargingStation}
          value={voltageSupported} />
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="energyDelivered">
          Energy Delivered kwh
        </label>
        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          type="text"
          placeholder="Energy Delivered"
          name='energyDelivered'
          onChange={handleChangeChargingStation}
          value={energyDelivered} />
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="minPowerRange">
          Min Power Range (W)
        </label>
        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          type="text"
          placeholder="Min Power Range"
          name='minPowerRange'
          onChange={handleChangeChargingStation}
          value={minPowerRange} />
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="maxPowerRange">
          Max Power Range (W)
        </label>
        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          type="text"
          placeholder=" Max Power Range"
          name='maxPowerRange'
          onChange={handleChangeChargingStation}
          value={maxPowerRange} />
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="solarPanels">
          Select Connector Types Available
        </label>
        <select
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          onChange={handleSelectConnectorType}
          defaultValue="">
          <option value="" disabled>Select a connector type available</option>
          {connectorTypes.map((connectorType) => (
            <option key={connectorType.id} value={connectorType.id}>
              {connectorType.name}
            </option>
          ))}
        </select>
      </div>

      {/* Chips vehicles display */}
      <div className="mb-4 flex flex-wrap gap-2">
        {selectedConnectorTypes?.map((connectorType) => (
          <div className="flex items-center bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
            key={connectorType.id}>
            {connectorType.name}
            <button onClick={() => handleRemoveConnectorType(connectorType.id)}
              className="ml-2 text-red-500 hover:text-red-700 font-bold">
              &times;
            </button>
          </div>
        ))}
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="paymentModel">
          Payment Model
        </label>
        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          type="text"
          placeholder="Payment Model"
          name='paymentModel'
          onChange={handleChangeChargingStation}
          value={paymentModel} />
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="latitude">
          Latitude
        </label>
        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          type="text"
          placeholder="Latitude"
          name='latitude'
          onChange={handleChangeChargingStation}
          value={latitude} />
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="longitude">
          Longitude
        </label>
        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          type="text"
          placeholder="Longitude"
          name='longitude'
          onChange={handleChangeChargingStation}
          value={longitude} />
      </div>
    </div>
  )
}
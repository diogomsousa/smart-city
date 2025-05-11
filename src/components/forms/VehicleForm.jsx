import React, { useState, useEffect } from 'react';
import '../../styles/forms/VehicleForm.css';
import { fetchConnectorTypes } from '../../services/connectorTypes';

export default function VehicleForm({ vehicle, updateVehicle }) {


    const { brand, registration, model, portLocation, batteryCapacity, thermalSystem, connectorType, chargingBehavior, longitude, latitude } = vehicle;

    const [connectorTypeList, setConnectorTypeList] = useState([]);

    useEffect(() => {
        const getCurrentData = async () => {
            const currentConnectorTypes = (await fetchConnectorTypes()).map((type, index) => ({
                id: index,
                name: type,
            }));

            setConnectorTypeList(currentConnectorTypes);
        };

        getCurrentData();
    }, []);


    const handleChangeVehicle = (e) => {
        const { name, value } = e.target;
        updateVehicle({
            ...vehicle,
            [name]: value,
        });
    };

    return (

        <div>
            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="brand">
                    Brand
                </label>
                <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    type="text"
                    placeholder="Brand"
                    name="brand"
                    onChange={handleChangeVehicle}
                    value={brand}
                />
            </div>

            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="registration">
                    Registration
                </label>
                <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    type="text"
                    placeholder="Registration"
                    name="registration"
                    onChange={handleChangeVehicle}
                    value={registration}
                />
            </div>

            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="model">
                    Model
                </label>
                <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    type="text"
                    placeholder="Model"
                    name="model"
                    onChange={handleChangeVehicle}
                    value={model}
                />
            </div>

            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="portLocation">
                    Port Location
                </label>
                <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    type="text"
                    placeholder="Port Location"
                    name="portLocation"
                    onChange={handleChangeVehicle}
                    value={portLocation}
                />
            </div>

            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="batteryCapacity">
                    Battery Capacity
                </label>
                <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    type="text"
                    placeholder="Battery Capacity"
                    name="batteryCapacity"
                    onChange={handleChangeVehicle}
                    value={batteryCapacity}
                />
            </div>

            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="thermalSystem">
                    Thermal System
                </label>
                <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    type="text"
                    placeholder="Thermal System"
                    name="thermalSystem"
                    onChange={handleChangeVehicle}
                    value={thermalSystem}
                />
            </div>

            <div className="mb-4">
                <label htmlFor="vehicle" className="block text-gray-700 text-sm font-bold mb-2">
                    Connector Type
                </label>
                <select
                    id="connectorType"
                    name="connectorType"
                    className="shadow border border-gray-300 rounded w-full py-2 px-3 text-gray-700"
                    value={connectorType}
                    onChange={handleChangeVehicle}>
                    <option value="" disabled>Select a Connector Type</option>
                    {connectorTypeList.length > 0 &&
                        connectorTypeList.map((c) => (
                            <option key={c.id} value={c.name}>
                                {c.name}
                            </option>
                        ))}
                </select>

            </div>

            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="chargingBehavior">
                    Charging Behavior
                </label>
                <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    type="text"
                    placeholder="Charging Behavior"
                    name="chargingBehavior"
                    onChange={handleChangeVehicle}
                    value={chargingBehavior}
                />
            </div>

            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="latitude">
                    Latitude
                </label>
                <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    type="text"
                    placeholder="Latitude"
                    name='latitude'
                    onChange={handleChangeVehicle}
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
                    onChange={handleChangeVehicle}
                    value={longitude} />
            </div>
        </div>

    )
}

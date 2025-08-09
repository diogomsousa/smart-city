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

            <div className="flex gap-4">
                <div className="w-1/2">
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
                </div>
                <div className="w-1/2">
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
                </div>
            </div>

            <div className="flex gap-4">
                <div className="w-1/2">
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="registration">
                            Registration
                        </label>
                        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            type="text"
                            placeholder="00-AA-00"
                            name="registration"
                            onChange={handleChangeVehicle}
                            value={registration}
                        />
                    </div>
                </div>
                <div className="w-1/2">
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="portLocation">
                            Port Location
                        </label>
                        <select
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            onChange={handleChangeVehicle}
                            defaultValue="">
                            <option value="" disabled>Select port location</option>
                            <option value="rearLeft">Rear Left</option>
                            <option value="rearLeft">Rear Right</option>
                            <option value="rearLeft">Front Left</option>
                            <option value="rearLeft">Front Left</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="flex gap-6">
                <div className="w-1/3 mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="batteryCapacity">
                        Battery Capacity (kWh)
                    </label>
                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        type="number"
                        placeholder="000"
                        name="batteryCapacity"
                        onChange={handleChangeVehicle}
                        value={batteryCapacity}
                    />
                </div>
                <div className="w-1/3 mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="thermalSystem">
                        Thermal System
                    </label>
                    <div className='flex gap-6'>
                        <label className="flex items-center">
                            <input
                                type="radio"
                                name="thermalSystemPC"
                                value="passiveCooling"
                                checked={thermalSystem == "passiveCooling"}
                                onChange={handleChangeVehicle}
                                className="mr-2"
                            />
                            Passive Cooling
                        </label>
                        <label className="flex items-center">
                            <input
                                type="radio"
                                name="thermalSystemAC"
                                value="activeCooling"
                                checked={thermalSystem == "activeCooling"}
                                onChange={handleChangeVehicle}
                                className="mr-2"
                            />
                            Active Cooling
                        </label>
                    </div>
                </div>
                <div className="w-1/3 mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="chargingBehavior">
                        Charging Behavior
                    </label>
                    <select
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        onChange={handleChangeVehicle}
                        defaultValue="">
                        <option value="" disabled>Select charging behavior</option>
                        <option value="smallTrips">Small Trips</option>
                        <option value="longTrips">Long Trips</option>
                        <option value="bothTrips">Both</option>
                    </select>
                </div>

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

            <div className="flex gap-4">
                <div className="w-1/2 mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="latitude">
                        Latitude
                    </label>
                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        type="number"
                        placeholder="0.0"
                        name='latitude'
                        onChange={handleChangeVehicle}
                        value={latitude} />
                </div>
                <div className="w-1/2 mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="longitude">
                        Longitude
                    </label>
                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        type="number"
                        placeholder="0.0"
                        name='longitude'
                        onChange={handleChangeVehicle}
                        value={longitude} />
                </div>
            </div>
        </div>

    )
}

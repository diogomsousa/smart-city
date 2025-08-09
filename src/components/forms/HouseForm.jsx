import React, { useState, useEffect } from 'react';
import { fetchSolarPanels } from '../../services/solarPanels';
import { fetchVehicles } from '../../services/vehicles';
import { fetchConnectorTypes } from '../../services/connectorTypes';

export default function HouseForm({ house, updateHouse, selectedPanels, setSelectedPanels, selectedVehicles, setSelectedVehicles, selectedConnectorTypes, setSelectedConnectorTypes }) {

    const { doorNumber, hasVehicles, hasSolarPanel, minChargingPower, maxChargingPower, energyStored, longitude, latitude, status } = house;

    const [solarPanels, setSolarPanels] = useState([]);
    const [vehicles, setVehicles] = useState([]);
    const [connectorTypes, setConnectorTypes] = useState([]);

    useEffect(() => {
        const getCurrentData = async () => {
            const currentVehicles = await fetchVehicles();
            setVehicles(currentVehicles);

            const currentSolarPanels = await fetchSolarPanels();
            setSolarPanels(currentSolarPanels);

            const currentConnectorTypes = (await fetchConnectorTypes()).map((type, index) => ({
                id: index,
                name: type,
            }));

            setConnectorTypes(currentConnectorTypes);
        };

        getCurrentData();
    }, []);

    useEffect(() => {

        setSelectedPanels([]);
        if (house.solarPanelList?.length > 0 && solarPanels?.length > 0) {

            const solarPanelArr = [];
            for (let i = 0; i < house.solarPanelList.length; i++) {
                const solarPanel = house.solarPanelList[i];
                for (let j = 0; j < solarPanels.length; j++) {
                    const element = solarPanels[j];
                    if (element.modelNumber === solarPanel.modelNumber) {
                        solarPanelArr.push(element);
                    }
                }
            }

            setSelectedPanels(solarPanelArr);
        }

        setSelectedVehicles([]);
        if (house.authorizedVehicleList?.length > 0 && vehicles?.length > 0) {

            const authVehicleArr = [];
            for (let i = 0; i < house.authorizedVehicleList.length; i++) {
                const authVehicle = house.authorizedVehicleList[i];
                for (let j = 0; j < vehicles.length; j++) {
                    const element = vehicles[j];
                    if (element.registration === authVehicle.registration) {
                        authVehicleArr.push(element);
                    }
                }

            }

            setSelectedVehicles(authVehicleArr);
        }

        setSelectedConnectorTypes([]);
        if (house.connectorTypeList?.length > 0 && connectorTypes?.length > 0) {
            const connTypeArr = connectorTypes.filter(conn =>
                house.connectorTypeList.includes(conn.name)
            );

            setSelectedConnectorTypes(connTypeArr);
        }

    }, [connectorTypes, solarPanels, vehicles]);



    const handleChangeHouse = (e) => {
        const { name, value } = e.target;

        let parsedValue = value;

        if (name === "hasSolarPanel" || name === "hasVehicles" || name === "status") {
            parsedValue = value === "true";
        }

        updateHouse({
            ...house,
            [name]: parsedValue
        });
    };


    const handleSelectPanel = (e) => {
        const selectedId = parseInt(e.target.value, 10); // parse as number
        const panel = solarPanels.find(p => p.id === selectedId);
        console.log(selectedPanels);
        if (panel && !selectedPanels.some(p => p.id === panel.id)) {
            setSelectedPanels([...selectedPanels, panel]);
        }
    };

    const handleSelectVehicle = (e) => {
        const selectedId = parseInt(e.target.value, 10);
        const vehicle = vehicles.find(v => v.id === selectedId);

        if (vehicle && !selectedVehicles.some(v => v.id === vehicle.id)) {
            setSelectedVehicles([...selectedVehicles, vehicle]);
        }
    }

    const handleSelectConnectorType = (e) => {
        const selectedId = parseInt(e.target.value, 10);
        const connectorType = connectorTypes.find(c => c.id === selectedId);

        if (connectorType && !selectedConnectorTypes.some(c => c.id === connectorType.id)) {
            setSelectedConnectorTypes([...selectedConnectorTypes, connectorType]);
        }

    }


    const handleRemovePanel = (id) => setSelectedPanels(selectedPanels.filter(p => p.id !== id));
    const handleRemoveVehicle = (id) => setSelectedVehicles(selectedVehicles.filter(v => v.id !== id));
    const handleRemoveConnectorType = (connectorType) => {
        setSelectedConnectorTypes(selectedConnectorTypes.filter(c => c !== connectorType || c.id !== connectorType.id));

        const updatedConnTypes = selectedConnectorTypes.filter();
        console.log(selectedConnectorTypes);
    }



    return (
        <div>

            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="doorNumber">
                    Door Number
                </label>
                <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    type="number"
                    placeholder="000"
                    name="doorNumber"
                    required
                    onChange={handleChangeHouse}
                    value={doorNumber}
                />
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
                        <button onClick={() => handleRemoveConnectorType(connectorType)}
                            className="ml-2 text-red-500 hover:text-red-700 font-bold">
                            &times;
                        </button>
                    </div>
                ))}
            </div>

            <div className="flex gap-6 mb-4">
                <div className="w-1/6">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="hasVehicles">
                        Has Vehicles
                    </label>
                    <div className='flex gap-6'>
                        <label className="flex items-center">
                            <input
                                type="radio"
                                name="hasVehicles"
                                value="true"
                                checked={hasVehicles === true}
                                onChange={handleChangeHouse}
                                className="mr-2"
                            />
                            Yes
                        </label>
                        <label className="flex items-center">
                            <input
                                type="radio"
                                name="hasVehicles"
                                value="false"
                                checked={hasVehicles === false}
                                onChange={handleChangeHouse}
                                className="mr-2"
                            />
                            No
                        </label>
                    </div>
                </div>

                {hasVehicles === true && (
                    <div className="flex-1">
                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="solarPanels">
                                Select Authorized Vehicles
                            </label>
                            <select
                                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                onChange={handleSelectVehicle}
                                defaultValue="">
                                <option value="" disabled>Select an authorized vehicle</option>
                                {vehicles.map((vehicle) => (
                                    <option key={vehicle.id} value={vehicle.id}>
                                        {vehicle.brand + ' ' + vehicle.model + ' (' + vehicle.registration + ')'}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Chips vehicles display */}
                        <div className="mb-4 flex flex-wrap gap-2">
                            {selectedVehicles?.map((vehicle) => (
                                <div
                                    className="flex items-center bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                                    key={vehicle.id}>
                                    {vehicle.brand + ' ' + vehicle.model + ' (' + vehicle.registration + ')'}
                                    <button
                                        onClick={() => handleRemoveVehicle(vehicle.id)}
                                        className="ml-2 text-red-500 hover:text-red-700 font-bold">
                                        &times;
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>


            <div className="flex gap-6 mb-4">
                {/* Has Solar Panels (radio group) */}
                <div className="w-1/6 h-full flex items-center">
                    <div>
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="hasSolarPanel">
                            Has Solar Panels
                        </label>
                        <div className="flex gap-6">
                            <label className="flex items-center">
                                <input
                                    type="radio"
                                    name="hasSolarPanel"
                                    value="true"
                                    checked={hasSolarPanel === true}
                                    onChange={handleChangeHouse}
                                    className="mr-2"
                                />
                                Yes
                            </label>
                            <label className="flex items-center">
                                <input
                                    type="radio"
                                    name="hasSolarPanel"
                                    value="false"
                                    checked={hasSolarPanel === false}
                                    onChange={handleChangeHouse}
                                    className="mr-2"
                                />
                                No
                            </label>
                        </div>
                    </div>
                </div>

                {/* Select Solar Panel (only if hasSolarPanel is true) */}
                {hasSolarPanel === true && (
                    <div className="flex-1">
                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="solarPanels">
                                Select Solar Panel
                            </label>
                            <select
                                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                onChange={handleSelectPanel}
                                defaultValue="">
                                <option value="" disabled>Select a solar panel</option>
                                {solarPanels.map((panel) => (
                                    <option key={panel.id} value={panel.id}>
                                        {panel.modelNumber}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Chips display */}
                        <div className="mb-4 flex flex-wrap gap-2">
                            {selectedPanels?.map((panel) => (
                                <div
                                    className="flex items-center bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                                    key={panel.id}>
                                    {panel.modelNumber}
                                    <button
                                        onClick={() => handleRemovePanel(panel.id)}
                                        className="ml-2 text-red-500 hover:text-red-700 font-bold">
                                        &times;
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>



            <div className="flex gap-6">
                {/* Min Charging Power */}
                <div className="w-1/3 mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="minChargingPower">
                        Min Charging Power (kWh)
                    </label>
                    <input
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        type="number"
                        placeholder="000 kWh"
                        name="minChargingPower"
                        onChange={handleChangeHouse}
                        value={minChargingPower}
                    />
                </div>

                {/* Max Charging Power */}
                <div className="w-1/3 mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="maxChargingPower">
                        Max Charging Power (kWh)
                    </label>
                    <input
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        type="number"
                        placeholder="000 kWh"
                        name="maxChargingPower"
                        onChange={handleChangeHouse}
                        value={maxChargingPower}
                    />
                </div>

                {/* Energy Stored */}
                <div className="w-1/3 mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="energyStored">
                        Energy Stored (kWh)
                    </label>
                    <input
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        type="number"
                        placeholder="000 kWh"
                        name="energyStored"
                        onChange={handleChangeHouse}
                        value={energyStored}
                    />
                </div>
            </div>

            <div className='mb-4'>
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="hasSolarPanel">
                    Status
                </label>
                <div className="flex gap-6">
                    <label className="flex items-center">
                        <input
                            type="radio"
                            name="statusActive"
                            value="true"
                            checked={status === true}
                            onChange={handleChangeHouse}
                            className="mr-2"
                        />
                        Active
                    </label>
                    <label className="flex items-center">
                        <input
                            type="radio"
                            name="statusInactive"
                            value="false"
                            checked={status === false}
                            onChange={handleChangeHouse}
                            className="mr-2"
                        />
                        Inactive
                    </label>
                </div>
            </div>


            <div className="flex gap-4">
                {/* Latitude */}
                <div className="w-1/2">
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="latitude">
                            Latitude
                        </label>
                        <input
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            type="number"
                            placeholder="0.0"
                            name="latitude"
                            onChange={handleChangeHouse}
                            value={latitude}
                        />
                    </div>
                </div>

                {/* Longitude */}
                <div className="w-1/2">
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="longitude">
                            Longitude
                        </label>
                        <input
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            type="number"
                            placeholder="0.0"
                            name="longitude"
                            onChange={handleChangeHouse}
                            value={longitude}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

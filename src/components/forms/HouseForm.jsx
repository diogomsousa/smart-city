import React, { useState, useEffect } from 'react';
import { fetchSolarPanels } from '../../services/solarPanels';


export default function HouseForm({ house, updateHouse, selectedPanels, setSelectedPanels }) {

    const { doorNumber, connectorType, hasSolarPanel, minChargingPower, maxChargingPower, energyStored, longitude, latitude } = house;

    const [solarPanels, setSolarPanels] = useState([]);


    useEffect(() => {
        const getCurrentSolarPanels = async () => {
            const currentSolarPanels = await fetchSolarPanels();
            setSolarPanels(currentSolarPanels);
        };

        getCurrentSolarPanels();

        console.log(solarPanels);
    }, []);

    useEffect(() => {
        if (house.solarPanelList && house.solarPanelList.length > 0) {
            setSelectedPanels(house.solarPanelList);
        }


    }, [house.solarPanelList]);



    const handleChangeHouse = (e) => {
        const { name, value } = e.target;

        updateHouse({
            ...house,
            [name]: name === "hasSolarPanel" ? value === "true" : value,
        });
    };


    const handleSelectPanel = (e) => {
        const selectedId = parseInt(e.target.value, 10); // parse as number

        const panel = solarPanels.find(p => p.id === selectedId);

        if (panel && !selectedPanels.some(p => p.id === panel.id)) {
            setSelectedPanels([...selectedPanels, panel]);
        }
    };


    const handleRemovePanel = (id) => {
        setSelectedPanels(selectedPanels.filter(p => p.id !== id));
    };



    return (
        <div>

            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="doorNumber">
                    Door Number
                </label>
                <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    type="text"
                    placeholder="Door Number"
                    name="doorNumber"
                    onChange={handleChangeHouse}
                    value={doorNumber}
                />
            </div>

            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="connectorType">
                    Connector Type
                </label>
                <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    type="text"
                    placeholder="Connector Type"
                    name="connectorType"
                    onChange={handleChangeHouse}
                    value={connectorType}
                />
            </div>

            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="hasSolarPanel">
                    Has Solar Panel
                </label>
                <select
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    name="hasSolarPanel"
                    onChange={handleChangeHouse}
                    value={hasSolarPanel}>
                    <option value="">Select an option</option>
                    <option value="true">Yes</option>
                    <option value="false">No</option>
                </select>
            </div>


            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="minChargingPower">
                    Min Charging Power (kwH)
                </label>
                <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    type="text"
                    placeholder="Min Charging Power"
                    name="minChargingPower"
                    onChange={handleChangeHouse}
                    value={minChargingPower}
                />
            </div>
            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="maxChargingPower">
                    Max Charging Power (kwH)
                </label>
                <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    type="text"
                    placeholder="Max Charging Power"
                    name="maxChargingPower"
                    onChange={handleChangeHouse}
                    value={maxChargingPower}
                />
            </div>
            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="energyStored">
                    Energy Stored (kwH)
                </label>
                <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    type="text"
                    placeholder="Energy Stored"
                    name="energyStored"
                    onChange={handleChangeHouse}
                    value={energyStored}
                />
            </div>

            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="solarPanels">
                    Select Solar Panel
                </label>
                <select
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    onChange={handleSelectPanel}
                    defaultValue=""
                >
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
                {selectedPanels.map((panel) => (
                    <div className="flex items-center bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                        key={panel.id}>
                        {panel.modelNumber}
                        <button onClick={() => handleRemovePanel(panel.id)}
                            className="ml-2 text-red-500 hover:text-red-700 font-bold">
                            &times;
                        </button>
                    </div>
                ))}
            </div>


            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="latitude">
                    Latitude
                </label>
                <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    type="text"
                    placeholder="Latitude"
                    name="latitude"
                    onChange={handleChangeHouse}
                    value={latitude}
                />
            </div>
            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="longitude">
                    Longitude
                </label>
                <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    type="text"
                    placeholder="longitude"
                    name="longitude"
                    onChange={handleChangeHouse}
                    value={longitude}
                />
            </div>

        </div>
    )
}

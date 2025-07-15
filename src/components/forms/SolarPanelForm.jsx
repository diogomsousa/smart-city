import React from 'react'

export default function SolarPanelForm({ solarPanel, updateSolarPanel }) {

    const { modelNumber, generationCapacity, azimuth, minVoltage, maxVoltage, minPowerRange, maxPowerRange, conversionEfficiency, status, latitude, longitude } = solarPanel;

    const handleChangeSolarPanel = (e) => {
        const { name, value } = e.target;
        updateSolarPanel({
            ...solarPanel,
            [name]: value,
        });
    };


    return (
        <div>
            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="modelNumber">
                    Model Number
                </label>
                <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    type="text"
                    placeholder="Model Number"
                    name="modelNumber"
                    onChange={handleChangeSolarPanel}
                    value={modelNumber}
                />
            </div>

            <div className="flex gap-4">
                <div className="w-1/2 mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="minVoltage">
                        Min Voltage (V)
                    </label>
                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        type="number"
                        placeholder="000"
                        name="minVoltage"
                        onChange={handleChangeSolarPanel}
                        value={minVoltage}
                    />
                </div>
                <div className="w-1/2 mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="maxVoltage">
                        Max Voltage (V)
                    </label>
                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        type="number"
                        placeholder="000"
                        name="maxVoltage"
                        onChange={handleChangeSolarPanel}
                        value={maxVoltage}
                    />
                </div>
            </div>

            <div className="flex gap-6">
                <div className="w-1/3 mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="minPowerRange">
                        Min Power Range(kWh)
                    </label>
                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        type="number"
                        placeholder="000"
                        name="minPowerRange"
                        onChange={handleChangeSolarPanel}
                        value={minPowerRange} />
                </div>
                <div className="w-1/3 mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="maxPowerRange">
                        Max Power Range(kWh)
                    </label>
                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        type="number"
                        placeholder="000"
                        name="maxPowerRange"
                        onChange={handleChangeSolarPanel}
                        value={maxPowerRange} />
                </div>
                <div className="w-1/3 mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="generationCapacity">
                        Generation Capacity (kWh)
                    </label>
                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        type="number"
                        placeholder="000"
                        name="generationCapacity"
                        onChange={handleChangeSolarPanel}
                        value={generationCapacity} />
                </div>
            </div>

            <div className="flex gap-6">
                <div className="w-1/3 mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="azimuth">
                        Azimuth (°)
                    </label>
                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        type="number"
                        placeholder="000"
                        name="azimuth"
                        onChange={handleChangeSolarPanel}
                        value={azimuth} />
                </div>
                <div className="w-1/3 mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="conversionEfficiency">
                        Conversion Efficiency (%)
                    </label>
                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        type="text"
                        placeholder="Conversion Efficiency"
                        name="conversionEfficiency"
                        onChange={handleChangeSolarPanel}
                        value={conversionEfficiency} />
                </div>
                <div className="w-1/3 mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="status">
                        Status
                    </label>

                    <div className='flex gap-6'>
                        <label className="flex items-center">
                            <input
                                type="radio"
                                name="statusActive"
                                value={status}
                                checked={status == true}
                                onChange={handleChangeSolarPanel}
                                className="mr-2" />
                            Active
                        </label>
                        <label className="flex items-center">
                            <input
                                type="radio"
                                name="statusInactive"
                                value={status}
                                checked={status == false}
                                onChange={handleChangeSolarPanel}
                                className="mr-2" />
                            Inactive
                        </label>
                    </div>
                </div>
            </div>

            <div className="flex gap-4">
                <div className="w-1/2 mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="latitude">
                        Latitude
                    </label>
                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        type="number"
                        placeholder="0.0"
                        name="latitude"
                        onChange={handleChangeSolarPanel}
                        value={latitude} />
                </div>
                <div className="w-1/2 mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="longitude">
                        Longitude
                    </label>
                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        type="number"
                        placeholder="0.0"
                        name="longitude"
                        onChange={handleChangeSolarPanel}
                        value={longitude}
                    />
                </div>
            </div>
        </div>
    )
}

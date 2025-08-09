import React from 'react'

export default function BatteryForm({ battery, updateBattery }) {
    const { modelNumber, storageCapacity, stateOfCharge, minVoltage, maxVoltage, minPowerRange, maxPowerRange, status, longitude, latitude } = battery;

    const handleChangeBattery = (e) => {
        const { name, value } = e.target;
        updateBattery({
            ...battery,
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
                    onChange={handleChangeBattery}
                    value={modelNumber}
                />
            </div>

            <div className="flex gap-4">
                <div className="w-1/2 mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="storageCapacity">
                        Storage Capacity (kWh)
                    </label>
                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        type="number"
                        placeholder="000"
                        name="storageCapacity"
                        onChange={handleChangeBattery}
                        value={storageCapacity}
                    />
                </div>
                <div className="w-1/2 mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="stateOfCharge">
                        State of Charge (%)
                    </label>
                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        type="number"
                        placeholder="00"
                        name="stateOfCharge"
                        onChange={handleChangeBattery}
                        value={stateOfCharge}
                    />
                </div>
            </div>

            <div className="flex gap-4">
                <div className="w-1/2 mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="minVoltage">
                        Min Voltage Supported (V)
                    </label>
                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        type="number"
                        placeholder="000"
                        name="minVoltage"
                        onChange={handleChangeBattery}
                        value={minVoltage} />
                </div>
                <div className="w-1/2 mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="maxVoltage">
                        Max Voltage Supported (V)
                    </label>
                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        type="number"
                        placeholder="000"
                        name="maxVoltage"
                        onChange={handleChangeBattery}
                        value={maxVoltage}
                    />
                </div>
            </div>
            <div className="flex gap-4">
                <div className="w-1/2 mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="maxPowerRange">
                        Min Power Range (W)
                    </label>
                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        type="number"
                        placeholder="000"
                        name="minPowerRange"
                        onChange={handleChangeBattery}
                        value={minPowerRange}
                    />
                </div>
                <div className="w-1/2 mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="maxPowerRange">
                        Max Power Range (W)
                    </label>
                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        type="number"
                        placeholder="000"
                        name="maxPowerRange"
                        onChange={handleChangeBattery}
                        value={maxPowerRange}
                    />
                </div>
                <div className="w-1/2 mb-4">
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
                                onChange={handleChangeBattery}
                                className="mr-2"
                            />
                            Active
                        </label>
                        <label className="flex items-center">
                            <input
                                type="radio"
                                name="statusInactive"
                                value={status}
                                checked={status == false}
                                onChange={handleChangeBattery}
                                className="mr-2"
                            />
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
                        placeholder="0.00"
                        name="latitude"
                        onChange={handleChangeBattery}
                        value={latitude}
                    />
                </div>
                <div className="w-1/2 mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="longitude">
                        Longitude
                    </label>
                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        type="number"
                        placeholder="0.00"
                        name="longitude"
                        onChange={handleChangeBattery}
                        value={longitude}
                    />
                </div>
            </div>

        </div>

    )
}

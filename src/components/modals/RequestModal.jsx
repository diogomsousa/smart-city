import React, { useState, useEffect } from 'react';
import '../../styles/modals/RequestModal.css';
import { postRequest } from "../../services/requests";
import { haversineDistance } from '../../utils/graph/graphUtils';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";


const RequestModal = ({ isOpen, closeRequestModal, latestRequest, vehicles, batteries, houses, solarPanels, chargingStations, onPostSuccess, selectedNode }) => {
    if (!isOpen) return null;

    const [filter, setFilter] = useState('vehicle'); // Initialize with default filter
    const [request, setRequest] = useState({
        requestType: 'charging',
        entityType: 'vehicle',
        vehicle: null,
        battery: null,
        distance: 50,
        requestTime: new Date(),
        targetChargingStation: null,
        targetHouse: null,
        targetSolarPanel: null
    });

    useEffect(() => {
        if (selectedNode) {
            const nodeTypeId = Number(selectedNode.id.split("_")[1]);
            const entityType = selectedNode.type;

            const newRequest = {
                requestType: 'charging',
                entityType,
                vehicle: entityType === "vehicle" ? { id: nodeTypeId } : null,
                battery: entityType === "battery" ? { id: nodeTypeId } : null,
                distance: 50,
                requestTime: new Date()
            };

            setRequest(newRequest);
            setFilter(entityType);
        }
    }, [selectedNode]);




    const handleFilterChange = (e) => {
        const newFilter = e.target.value;
        setFilter(newFilter);
        setRequest((prevRequest) => ({ ...prevRequest, requestType: 'charging', entityType: newFilter, vehicle: null, battery: null }));
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === "vehicle" || name === "battery") {
            setRequest((prevRequest) => ({
                ...prevRequest,
                [name]: { id: Number(value) },
            }));
        } else {
            setRequest((prevRequest) => ({ ...prevRequest, [name]: value }));
        }
    };


    const handleDateChange = (date) => setRequest((prevRequest) => ({ ...prevRequest, requestTime: date }));

    const handleDistanceChange = (e) => {
        const distance = e.target.value;
        setRequest((prevRequest) => ({ ...prevRequest, distance }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {

            let filteredStations = [];
            let filteredHouses = [];
            let filteredSolarPanels = [];
            let requestVehicle;
            let requestBattery;

            if (request.entityType === "vehicle") {

                requestVehicle = vehicles.find(vehicle => vehicle.id === Number(request.vehicle.id));

                console.log('chargingStations: ', chargingStations);
                filteredStations = chargingStations.filter(station => {
                    const dist = haversineDistance(
                        Number(requestVehicle.latitude),
                        Number(requestVehicle.longitude),
                        Number(station.latitude),
                        Number(station.longitude)
                    );

                    const connType = station.connectorTypeList;
                    const matchesConnector = connType.some(element => element.toLowerCase() === requestVehicle.connectorType.toLowerCase());

                    return dist <= request.distance && matchesConnector;
                });

                console.log('filteredStations: ', filteredStations);

                houses.forEach(house => {
                    const dist = haversineDistance(
                        Number(requestVehicle.latitude),
                        Number(requestVehicle.longitude),
                        Number(house.latitude),
                        Number(house.longitude)
                    );
                    if (house.authorizedVehicleList.length > 0) {
                        house.authorizedVehicleList.forEach(element => {
                            if (dist <= request.distance && element.registration.toLowerCase() === requestVehicle.registration.toLowerCase()) {
                                filteredHouses.push(house);
                            }
                        });
                    }
                });



                request.vehicle = requestVehicle;

                request.targetChargingStation = filteredStations;
                request.targetHouse = filteredHouses;

            } else if (request.entityType === "battery") {

                requestBattery = batteries.find(battery => battery.id === Number(request.battery.id));
                filteredSolarPanels = solarPanels.filter(solarPanel => {
                    const dist = haversineDistance(
                        Number(requestBattery.latitude),
                        Number(requestBattery.longitude),
                        Number(solarPanel.latitude),
                        Number(solarPanel.longitude)
                    );
                    return (dist <= request.distance && requestBattery.minVoltage >= solarPanel.minVoltage && requestBattery.maxVoltage <= solarPanel.maxVoltage);
                });

                request.battery = requestBattery;

                request.targetSolarPanel = filteredSolarPanels;

            }



            await postRequest({
                vehicle: request.entityType === "vehicle" ? request.vehicle : null,
                battery: request.entityType === "battery" ? request.battery : null,
                requestType: request.requestType,
                distance: request.distance,
                entityType: request.entityType,
                requestTime: request.requestTime,
                targetChargingStation: request.targetChargingStation,
                targetHouse: request.targetHouse,
                targetSolarPanel: request.targetSolarPanel,
            });

            latestRequest(request);
            onPostSuccess();
            closeRequestModal();
        } catch (error) {
            throw new Error(`Error posting request: ${error.message}`);
        }
    };

    return (
        <div className="requestModal-overlay">
            <div className="requestModal-content">
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2">
                            Entity Type
                        </label>
                        <div className="flex items-center">
                            <label className="mr-4">
                                <input
                                    type="radio"
                                    name="filter"
                                    value="vehicle"
                                    checked={filter === 'vehicle'}
                                    onChange={handleFilterChange}
                                />{" "}
                                Vehicle
                            </label>
                            <label>
                                <input
                                    type="radio"
                                    name="filter"
                                    value="battery"
                                    checked={filter === 'battery'}
                                    onChange={handleFilterChange}
                                />{" "}
                                Battery
                            </label>
                        </div>
                    </div>

                    <div className='mb-4'>
                        <input defaultChecked id="checked-checkbox" type="checkbox" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
                        <label htmlFor="checked-checkbox" className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">{" "} Charging</label>
                    </div>

                    {/* Request Vehicle Form */}
                    {filter === 'vehicle' && (
                        <div>
                            <div className="mb-4">
                                <label htmlFor="vehicle" className="block text-gray-700 text-sm font-bold mb-2">
                                    Vehicle
                                </label>
                                <select
                                    id="vehicle"
                                    name="vehicle"
                                    className="shadow border border-gray-300 rounded w-full py-2 px-3 text-gray-700"
                                    value={request.vehicle?.id}
                                    onChange={handleChange}>
                                    {!request.vehicle && <option value="">Select a vehicle</option>}
                                    {vehicles.length > 0 &&
                                        vehicles.map((v) => (
                                            <option key={v.id} value={v.id}>
                                                {v.brand} {v.model} ({v.registration})
                                            </option>
                                        ))}
                                </select>

                            </div>
                        </div>
                    )}

                    {/* Request Battery Form */}
                    {filter === 'battery' && (
                        <div>
                            <div className="mb-4">
                                <label htmlFor="battery" className="block text-gray-700 text-sm font-bold mb-2">
                                    Battery
                                </label>
                                <select
                                    id="battery"
                                    name="battery"
                                    className="shadow border border-gray-300 rounded w-full py-2 px-3 text-gray-700"
                                    value={request.battery?.id}
                                    onChange={handleChange} >
                                    {!request.battery && <option value="">Select a battery</option>}
                                    {batteries.length > 0 &&
                                        batteries.map((b) => (
                                            <option key={b.id} value={b.id}>
                                                {b.modelNumber}
                                            </option>
                                        ))}
                                </select>

                            </div>
                        </div>
                    )}

                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="distance">
                            Distance
                        </label>
                        <input
                            type="range"
                            id="distance"
                            name="distance"
                            className="w-full accent-indigo-600 capacity-container"
                            min="1"
                            max="200"
                            value={request.distance || 0}
                            onChange={handleDistanceChange}
                        />
                        <div className="flex justify-between text-gray-500">
                            <span>{request.distance || 0} Km</span>
                            <span>200 Km</span>
                        </div>
                    </div>

                    <div className="mb-4">
                        <div className="flex flex-col">
                            <label className="text-gray-700 text-sm font-bold mb-2">Select Time</label>
                            <DatePicker
                                selected={request.requestTime}
                                onChange={handleDateChange}
                                showTimeSelect
                                timeFormat='HH:mm'
                                timeIntervals={30}
                                timeCaption='time'
                                dateFormat="dd-MM-yyyy h:mm aa"
                                className="w-full border border-gray-300 rounded-md py-2 px-3 text-gray-700 shadow-sm focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>
                    </div>


                    <div className="requestModal-buttons flex justify-end gap-4 mt-4">
                        <button
                            type="button"
                            className="cancel-requestModal bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                            onClick={closeRequestModal}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="submit-requestModal bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                        >
                            Submit
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default RequestModal;
import React, { useState, useEffect } from 'react';
import '../../styles/modals/RequestModal.css';
import { postRequest } from "../../services/requests";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";


const RequestModal = ({ isOpen, closeRequestModal, latestRequest, vehicles, batteries, onPostSuccess, selectedNode }) => {
    if (!isOpen) return null;

    const [filter, setFilter] = useState('vehicle'); // Initialize with default filter
    const [request, setRequest] = useState({
        requestType: 'charging',
        entityType: 'vehicle',
        vehicle: null,
        battery: null,
        distance: 50,
        requestTime: new Date(),
    });

    useEffect(() => {

        if (selectedNode) {
            const nodeTypeId = Number(selectedNode.id.split("_")[1]);
            setRequest(prevRequest => {
                const updatedRequest = {
                    ...prevRequest,
                    entityType: selectedNode.type,
                    vehicle: selectedNode.type === "vehicle" ? { id: nodeTypeId } : null,
                    battery: selectedNode.type === "battery" ? { id: nodeTypeId } : null,
                };
                return updatedRequest;
            });
            setFilter(selectedNode.type);
        }
    }, [selectedNode]);



    const handleFilterChange = (e) => {
        const newFilter = e.target.value;
        setFilter(newFilter);
        setRequest((prevRequest) => ({ ...prevRequest, requestType: 'charging', entityType: newFilter, vehicle: null, battery: null }));
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setRequest((prevRequest) => ({ ...prevRequest, [name]: value }));
    };

    const handleDateChange = (date) => setRequest((prevRequest) => ({ ...prevRequest, requestTime: date }));

    const handleDistanceChange = (e) => {
        const distance = e.target.value;
        setRequest((prevRequest) => ({ ...prevRequest, distance }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await postRequest({
                vehicle: request.entityType === "vehicle" ? { id: request.vehicle } : null,
                battery: request.entityType === "battery" ? { id: request.battery } : null,
                requestType: request.requestType,
                distance: request.distance,
                entityType: request.entityType,
                requestTime: request.requestTime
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
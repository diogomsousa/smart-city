import React, { useEffect, useState } from 'react';
import '../styles/pages/ViewEntities.css';
import { useNavigate } from 'react-router-dom';
import { fetchChargingStations, deleteChargingStation } from "../services/chargingStations";
import { fetchVehicles, deleteVehicle } from "../services/vehicles";
import { fetchBatteries, deleteBattery } from "../services/batteries";
import { fetchSolarPanels, deleteSolarPanel } from "../services/solarPanels";
import { fetchExperiences, deleteExperience } from "../services/experiences";
import { fetchRequests, deleteRequest } from "../services/requests";
import { fetchHouses, deleteHouse } from '../services/houses';


export default function ViewEntities() {
    const [stations, setStations] = useState([]);
    const [vehicles, setVehicles] = useState([]);
    const [batteries, setBatteries] = useState([]);
    const [solarPanels, setSolarPanels] = useState([]);
    const [houses, setHouses] = useState([]);
    const [experiences, setExperiences] = useState([]);
    const [requests, setRequests] = useState([]);

    const [selectedTable, setSelectedTable] = useState('stations'); // state to control which table to show
    const navigate = useNavigate();

    // Handle Back to Home
    const handleBackToHome = () => {
        navigate('/'); // Navigate to the home page
    };

    const loadData = async (type) => {
        try {
            let data;
            switch (type) {
                case 'stations':
                    data = await fetchChargingStations();
                    setStations(data);
                    break;
                case 'vehicles':
                    data = await fetchVehicles();
                    setVehicles(data);
                    break;
                case 'batteries':
                    data = await fetchBatteries();
                    setBatteries(data);
                    break;
                case 'solarPanels':
                    data = await fetchSolarPanels();
                    setSolarPanels(data);
                    break;
                case 'houses':
                    data = await fetchHouses();
                    console.log(data);
                    setHouses(data);
                    break;
                case 'experiences':
                    data = await fetchExperiences();
                    setExperiences(data);
                    break;
                case 'requests':
                    data = await fetchRequests();
                    setRequests(data);
                    break;
                default:
                    console.error(`Unknown type: ${type}`);
                    break;
            }
        } catch (error) {
            console.error(`Error loading ${type}:`, error);
        }
    };

    useEffect(() => {
        loadData('stations');
        loadData('vehicles');
        loadData('batteries');
        loadData('solarPanels');
        loadData('houses');
        loadData('experiences');
        loadData('requests');
    }, []);

    const handleDelete = async (id, type) => {
        try {
            // Define a mapping for experience checks
            const experienceMap = {
                vehicle: exp => exp.vehicle?.id === id,
                station: exp => exp.chargingStation?.id === id,
                battery: exp => exp.battery?.id === id,
                solarPanel: exp => exp.solarPanel?.id === id,
                house: exp => exp.house?.id === id,
            };

            // Check if the item is associated with an experience
            if (experienceMap[type] && experiences.some(experienceMap[type])) {
                alert(`This ${type} is associated with an experience. Please delete the experience first.`);
                return;
            }

            // Define a mapping for delete functions and state updates
            const deleteActions = {
                station: { deleteFunc: deleteChargingStation, setFunc: setStations, state: stations },
                vehicle: { deleteFunc: deleteVehicle, setFunc: setVehicles, state: vehicles },
                battery: { deleteFunc: deleteBattery, setFunc: setBatteries, state: batteries },
                house: { deleteFunc: deleteHouse, setFunc: setHouses, state: houses },
                solarPanel: { deleteFunc: deleteSolarPanel, setFunc: setSolarPanels, state: solarPanels },
                experience: { deleteFunc: deleteExperience, setFunc: setExperiences, state: experiences },
                request: { deleteFunc: deleteRequest, setFunc: setRequests, state: requests },
            };

            // Perform deletion if type is valid
            if (deleteActions[type]) {
                await deleteActions[type].deleteFunc(id);
                deleteActions[type].setFunc(deleteActions[type].state.filter(item => item.id !== id));
            } else {
                console.error(`Unknown type: ${type}`);
            }
        } catch (error) {
            console.error(`Error deleting ${type} with ID ${id}:`, error);
        }
    };

    const handleUpdate = async (id, type) => {
        navigate('/modify-entity', { state: { flagFormType: 'update', id, type } });
    }

    return (
        <div>
            <div>
                <button
                    onClick={handleBackToHome}
                    className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-l back-default-button">
                    Back
                </button>
            </div>



            {/* Centered Buttons */}
            <div className="flex justify-center mb-4">
                <button
                    onClick={() => setSelectedTable('stations')}
                    className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-l mx-2">
                    Stations
                </button>
                <button
                    onClick={() => setSelectedTable('vehicles')}
                    className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-l mx-2">
                    Vehicles
                </button>
                <button
                    onClick={() => setSelectedTable('batteries')}
                    className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-l mx-2">
                    Batteries
                </button>
                <button
                    onClick={() => setSelectedTable('solarPanels')}
                    className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-l mx-2">
                    Solar Panels
                </button>
                <button
                    onClick={() => setSelectedTable('houses')}
                    className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-l mx-2">
                    Houses
                </button>
                <button
                    onClick={() => setSelectedTable('experiences')}
                    className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-l mx-2">
                    Experiences
                </button>
                <button
                    onClick={() => setSelectedTable('requests')}
                    className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-l mx-2">
                    Requests
                </button>
            </div>

            <div className="relative overflow-x-auto w-full max-w-full px-4">

                {selectedTable === 'stations' && (
                    <div className="w-full overflow-x-auto px-4">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead>
                                <tr className="border bg-gray-300">
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">#</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Location Type</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Zip Code</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">City</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Charging Standard</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Voltage Supported</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Energy delivered</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Connector Types</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Payment Model</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Status</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {stations.length > 0 ? (
                                    stations.map((station, index) => (
                                        <tr key={station.id}>
                                            <td className="border px-6 py-4 whitespace-nowrap">{index + 1}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{station.locationType}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{station.zipCode}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{station.city}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{station.chargingStandard}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{station.voltageSupported}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{station.energyDelivered}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{station.connectorTypeList?.join(', ')}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{station.paymentModel}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">
                                                {station.status ? (
                                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">Active</span>
                                                ) : (
                                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">Inactive</span>
                                                )}
                                            </td>

                                            <td className="border px-6 py-4 whitespace-nowrap">
                                                <div className="flex space-x-2">
                                                    <button
                                                        className="border px-6 py-3 text-left text-xs font-medium text-white-800 font-bold py-2 px-4 uppercase tracking-wider font-medium text-white bg-blue-600 rounded-md hover:bg-blue-500 focus:outline-none focus:shadow-outline-blue active:bg-blue-600 transition duration-150 ease-in-out"
                                                        onClick={() => handleUpdate(station.id, 'chargingStation')}>
                                                        Edit
                                                    </button>
                                                    <button
                                                        className="border px-6 py-3 text-left text-xs font-medium text-white-800 font-bold py-2 px-4 uppercase tracking-wider font-medium text-white bg-red-600 rounded-md hover:bg-red-500 focus:outline-none focus:shadow-outline-red active:bg-red-600 transition duration-150 ease-in-out"
                                                        onClick={() => handleDelete(station.id, 'station')}>
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>

                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="10" className="border px-6 py-4 whitespace-nowrap text-center">No stations available</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                {selectedTable === 'vehicles' && (
                    <div className="w-full overflow-x-auto px-4">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead>
                                <tr className="border bg-gray-300">
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">#</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Id</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Registration</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Brand</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Model</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Port Location</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Battery Capacity</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Thermal System</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Connector Type</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Charging Behavior</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Status</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {vehicles.length > 0 ? (
                                    vehicles.map((vehicle, index) => (
                                        <tr key={vehicle.id}>
                                            <td className="border px-6 py-4 whitespace-nowrap">{index + 1}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{vehicle.id}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{vehicle.registration}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{vehicle.brand}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{vehicle.model}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{vehicle.portLocation}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{vehicle.batteryCapacity}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{vehicle.thermalSystem}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{vehicle.connectorType}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{vehicle.chargingBehavior}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">
                                                {vehicle.status ? (
                                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">Active</span>
                                                ) : (
                                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">Inactive</span>
                                                )}
                                            </td>
                                            <td className="border px-6 py-4 whitespace-nowrap">
                                                <div className="flex space-x-2">
                                                    <button
                                                        className="border px-6 py-3 text-left text-xs font-medium text-white-800 font-bold py-2 px-4 uppercase tracking-wider font-medium text-white bg-blue-600 rounded-md hover:bg-blue-500 focus:outline-none focus:shadow-outline-blue active:bg-blue-600 transition duration-150 ease-in-out"
                                                        onClick={() => handleUpdate(vehicle.id, 'chargingStation')}>
                                                        Edit
                                                    </button>
                                                    <button
                                                        className="border px-6 py-3 text-left text-xs font-medium text-white-800 font-bold py-2 px-4 uppercase tracking-wider font-medium text-white bg-red-600 rounded-md hover:bg-red-500 focus:outline-none focus:shadow-outline-red active:bg-red-600 transition duration-150 ease-in-out"
                                                        onClick={() => handleDelete(vehicle.id, 'station')}>
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="9" className="border px-6 py-4 whitespace-nowrap text-center">No vehicles available</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                {selectedTable === 'batteries' && (
                    <div className="w-full overflow-x-auto px-4">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead>
                                <tr className="border bg-gray-300">
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">#</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Id</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Model Number</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Storage Capacity</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">State Of Charge</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Min Voltage</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Max Voltage</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Min Power Range</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Max Power Range</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Status</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {batteries.length > 0 ? (
                                    batteries.map((battery, index) => (
                                        <tr key={battery.id}>
                                            <td className="border px-6 py-4 whitespace-nowrap">{index + 1}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{battery.id}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{battery.modelNumber}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{battery.storageCapacity}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{battery.stateOfCharge}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{battery.minVoltage}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{battery.maxVoltage}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{battery.minPowerRange}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{battery.maxPowerRange}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">
                                                {battery.status ? (
                                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">Active</span>
                                                ) : (
                                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">Inactive</span>
                                                )}
                                            </td>
                                            <td className="border px-6 py-4 whitespace-nowrap">
                                                <div className="flex space-x-2">
                                                    <button
                                                        className="border px-6 py-3 text-left text-xs font-medium text-white-800 font-bold py-2 px-4 uppercase tracking-wider font-medium text-white bg-blue-600 rounded-md hover:bg-blue-500 focus:outline-none focus:shadow-outline-blue active:bg-blue-600 transition duration-150 ease-in-out"
                                                        onClick={() => handleUpdate(battery.id, 'chargingStation')}>
                                                        Edit
                                                    </button>
                                                    <button
                                                        className="border px-6 py-3 text-left text-xs font-medium text-white-800 font-bold py-2 px-4 uppercase tracking-wider font-medium text-white bg-red-600 rounded-md hover:bg-red-500 focus:outline-none focus:shadow-outline-red active:bg-red-600 transition duration-150 ease-in-out"
                                                        onClick={() => handleDelete(battery.id, 'station')}>
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="9" className="border px-6 py-4 whitespace-nowrap text-center">No batteries available</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                {selectedTable === 'solarPanels' && (
                    <div className="w-full overflow-x-auto px-4">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead>
                                <tr className="border bg-gray-300">
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">#</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Model Number</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Generation Capacity</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Minimum Voltage</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Maximum Voltage</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Conversion Efficiency</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Status</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {solarPanels.length > 0 ? (
                                    solarPanels.map((solarPanel, index) => (
                                        <tr key={solarPanel.id}>
                                            <td className="border px-6 py-4 whitespace-nowrap">{index + 1}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{solarPanel.modelNumber}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{solarPanel.generationCapacity}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{solarPanel.minVoltage}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{solarPanel.maxVoltage}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{solarPanel.conversionEfficiency}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">
                                                {solarPanel.status ? (
                                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">Active</span>
                                                ) : (
                                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">Inactive</span>
                                                )}
                                            </td>
                                            <td className="border px-6 py-4 whitespace-nowrap">
                                                <div className="flex space-x-2">
                                                    <button
                                                        className="border px-6 py-3 text-left text-xs font-medium text-white-800 font-bold py-2 px-4 uppercase tracking-wider font-medium text-white bg-blue-600 rounded-md hover:bg-blue-500 focus:outline-none focus:shadow-outline-blue active:bg-blue-600 transition duration-150 ease-in-out"
                                                        onClick={() => handleUpdate(solarPanel.id, 'chargingStation')}>
                                                        Edit
                                                    </button>
                                                    <button
                                                        className="border px-6 py-3 text-left text-xs font-medium text-white-800 font-bold py-2 px-4 uppercase tracking-wider font-medium text-white bg-red-600 rounded-md hover:bg-red-500 focus:outline-none focus:shadow-outline-red active:bg-red-600 transition duration-150 ease-in-out"
                                                        onClick={() => handleDelete(solarPanel.id, 'station')}>
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="9" className="border px-6 py-4 whitespace-nowrap text-center">No solar panels available</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                {selectedTable === 'houses' && (
                    <div className="w-full overflow-x-auto px-4">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead>
                                <tr className="border bg-gray-300">
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">#</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Door Number</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Connector Types</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">HasSolarPanel</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Min Charging Power</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Max Charging Power</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Energy Stored</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Solar Panels</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Authorized Vehicles</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Latitude</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Longitude</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Status</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {houses.length > 0 ? (
                                    houses.map((house, index) => (
                                        <tr key={house.id}>
                                            <td className="border px-6 py-4 whitespace-nowrap">{index + 1}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{house.doorNumber}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{house.connectorTypeList?.join(', ')}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">
                                                {house.hasSolarPanel ? "Active" : "Inactive"}
                                            </td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{house.minChargingPower}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{house.maxChargingPower}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{house.energyStored}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">
                                                {house.solarPanelList?.map(solarPanel => `${solarPanel.modelNumber}`).join(', ')}
                                            </td>
                                            <td className="border px-6 py-4 whitespace-nowrap">
                                                {house.authorizedVehicleList?.map(vehicle => `${vehicle.registration}`).join(', ')}
                                            </td>

                                            <td className="border px-6 py-4 whitespace-nowrap">{house.latitude}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{house.longitude}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">
                                                {house.status ? (
                                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">Active</span>
                                                ) : (
                                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">Inactive</span>
                                                )}
                                            </td>
                                            <td className="border px-6 py-4 whitespace-nowrap">
                                                <div className="flex space-x-2">
                                                    <button
                                                        className="border px-6 py-3 text-left text-xs font-medium text-white-800 font-bold py-2 px-4 uppercase tracking-wider font-medium text-white bg-blue-600 rounded-md hover:bg-blue-500 focus:outline-none focus:shadow-outline-blue active:bg-blue-600 transition duration-150 ease-in-out"
                                                        onClick={() => handleUpdate(house.id, 'chargingStation')}>
                                                        Edit
                                                    </button>
                                                    <button
                                                        className="border px-6 py-3 text-left text-xs font-medium text-white-800 font-bold py-2 px-4 uppercase tracking-wider font-medium text-white bg-red-600 rounded-md hover:bg-red-500 focus:outline-none focus:shadow-outline-red active:bg-red-600 transition duration-150 ease-in-out"
                                                        onClick={() => handleDelete(house.id, 'station')}>
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="9" className="border px-6 py-4 whitespace-nowrap text-center">No houses available</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                {selectedTable === 'experiences' && (
                    <div className="w-full overflow-x-auto px-4">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead>
                                <tr className="border bg-gray-300">
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">#</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Vehicle</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Charging Station</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Battery</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Solar Panel</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Feedback</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {experiences.length > 0 ? (
                                    experiences.map((experience, index) => (
                                        <tr key={experience.id}>
                                            <td className="border px-6 py-4 whitespace-nowrap">{index + 1}</td>

                                            <td className="border px-6 py-4 whitespace-nowrap">
                                                {experience.vehicle ? experience.vehicle.brand + experience.vehicle.model : 'N/A'}
                                            </td>
                                            <td className="border px-6 py-4 whitespace-nowrap">
                                                {experience.chargingStation ? experience.chargingStation.locationType : 'N/A'}
                                            </td>
                                            <td className="border px-6 py-4 whitespace-nowrap">
                                                {experience.battery ? experience.battery.modelNumber : 'N/A'}
                                            </td>
                                            <td className="border px-6 py-4 whitespace-nowrap">
                                                {experience.solarPanel ? experience.solarPanel.modelNumber : 'N/A'}
                                            </td>
                                            <td className="border px-6 py-4 whitespace-nowrap">
                                                {experience.feedback ? (
                                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">Positive</span>
                                                ) : (
                                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">Negative</span>
                                                )}
                                            </td>
                                            <td className="border px-6 py-4 whitespace-nowrap">
                                                <button
                                                    className="border px-6 py-3 text-left text-xs font-medium text-white-800 font-bold py-2 px-4 uppercase tracking-wider font-medium text-white bg-red-600 rounded-md hover:bg-red-500 focus:outline-none focus:shadow-outline-red active:bg-red-600 transition duration-150 ease-in-out"
                                                    onClick={() => handleDelete(experience.id, 'station')}>
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="9" className="border px-6 py-4 whitespace-nowrap text-center">No experiences available</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                {selectedTable === 'requests' && (
                    <div className="w-full overflow-x-auto px-4">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead>
                                <tr className="border bg-gray-300">
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">#</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Request Type</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Distance</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Battery</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Vehicle</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Request Date</th>
                                    <th className="border px-6 py-3 text-left text-xs font-medium text-gray-800 font-bold py-2 px-4 uppercase tracking-wider">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {requests.length > 0 ? (
                                    requests.map((request, index) => (
                                        <tr key={request.id}>
                                            <td className="border px-6 py-4 whitespace-nowrap">{index + 1}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{request.requestType}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">{request.distance}</td>
                                            <td className="border px-6 py-4 whitespace-nowrap">
                                                {request.battery ? request.battery.modelNumber : 'N/A'}
                                            </td>
                                            <td className="border px-6 py-4 whitespace-nowrap">
                                                {request.vehicle ? request.vehicle.brand : 'N/A'}
                                            </td>
                                            <td className="border px-6 py-4 whitespace-nowrap">
                                                {new Date(request.requestTime).toLocaleString('en-GB', {
                                                    day: '2-digit',
                                                    month: '2-digit',
                                                    year: 'numeric',
                                                    hour: '2-digit',
                                                    minute: '2-digit',
                                                    hour12: false,
                                                })}
                                            </td>
                                            <td className="border px-6 py-4 whitespace-nowrap">
                                                <button
                                                    className="border px-6 py-3 text-left text-xs font-medium text-white-800 font-bold py-2 px-4 uppercase tracking-wider font-medium text-white bg-red-600 rounded-md hover:bg-red-500 focus:outline-none focus:shadow-outline-red active:bg-red-600 transition duration-150 ease-in-out"
                                                    onClick={() => handleDelete(request.id, 'station')}>
                                                    Delete
                                                </button>
                                            </td>

                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="9" className="border px-6 py-4 whitespace-nowrap text-center">No requests available</td>
                                    </tr>
                                )}
                            </tbody>

                        </table>
                    </div>
                )}
            </div>

        </div>
    );
}

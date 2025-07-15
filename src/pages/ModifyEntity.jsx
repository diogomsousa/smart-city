import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../styles/pages/ModifyEntity.css';
import VehicleForm from '../components/forms/VehicleForm';
import ChargingStationForm from '../components/forms/ChargingStationForm';
import BatteryForm from '../components/forms/BatteryForm';
import SolarPanelForm from '../components/forms/SolarPanelForm';
import { postChargingStation, fetchChargingStationById, putChargingStation } from "../services/chargingStations";
import { postVehicle, fetchVehicleById, putVehicle } from "../services/vehicles";
import { postBattery, fetchBatteryById, putBattery } from "../services/batteries";
import { postSolarPanel, fetchSolarPanelById, putSolarPanel } from "../services/solarPanels";
import { postHouse, fetchHouseById, putHouse } from '../services/houses';
import HouseForm from '../components/forms/HouseForm';


export default function ModifyEntity() {

    const navigate = useNavigate();
    const location = useLocation();

    const flagFormType = location.state?.flagFormType;
    const entityId = location.state?.id;
    const entityType = location.state?.type;

    const [filter, setFilter] = useState(entityType || 'vehicle'); //Default as 'vehicle'

    const [selectedPanels, setSelectedPanels] = useState([]);
    const [selectedVehicles, setSelectedVehicles] = useState([]);
    const [selectedHouseConnectorTypes, setSelectedHouseConnectorTypes] = useState([]);
    const [selectedChargingStationConnectorTypes, setSelectedChargingStationConnectorTypes] = useState([]);

    const [chargingStation, setChargingStation] = useState({
        locationType: "",
        zipCode: "",
        city: "",
        chargingStandard: "",
        voltageSupported: 85,
        energyDelivered: 120,
        minPowerRange: 500,
        maxPowerRange: 700,
        connectorTypeList: [],
        paymentModel: "",
        status: true,
        longitude: 0,
        latitude: 0
    });

    const [vehicle, setVehicle] = useState({
        registration: "",
        brand: "",
        model: "",
        portLocation: "",
        batteryCapacity: 20,
        thermalSystem: "",
        connectorType: "",
        chargingBehavior: "",
        status: true,
        longitude: 0,
        latitude: 0
    });

    const [solarPanel, setSolarPanel] = useState({
        modelNumber: "",
        generationCapacity: 0,
        azimuth: 0,
        minVoltage: 40,
        maxVoltage: 100,
        minPowerRange: 500,
        maxPowerRange: 1500,
        conversionEfficiency: 20,
        status: true,
        longitude: 0,
        latitude: 0
    });

    const [battery, setBattery] = useState({
        modelNumber: "",
        storageCapacity: 100,
        stateOfCharge: 40,
        minVoltage: 40,
        maxVoltage: 60,
        minPowerRange: 500,
        maxPowerRange: 1500,
        status: true,
        longitude: 0,
        latitude: 0
    });

    const [house, setHouse] = useState({
        doorNumber: "",
        connectorTypeList: [],
        hasVehicles: true,
        hasSolarPanel: true,
        minChargingPower: 500,
        maxChargingPower: 1500,
        authorizedVehicleList: [],
        solarPanelList: [],
        energyStored: 0,
        status: true,
        longitude: 0,
        latitude: 0
    });


    useEffect(() => {

        async function fetchData() {
            if (flagFormType === 'update' && entityId) {
                if (entityType === 'battery') {
                    const batteryData = await fetchBatteryById(entityId);
                    setBattery(batteryData);
                } else if (entityType === 'solarPanel') {
                    const solarPanelData = await fetchSolarPanelById(entityId);
                    setSolarPanel(solarPanelData);
                } else if (entityType === 'chargingStation') {
                    const chargingStationData = await fetchChargingStationById(entityId);
                    setChargingStation(chargingStationData);
                } else if (entityType === 'vehicle') {
                    const vehicleData = await fetchVehicleById(entityId);
                    setVehicle(vehicleData);
                } else {
                    const houseData = await fetchHouseById(entityId);
                    setHouse(houseData);
                }
            }
        }
        fetchData();
    }, [])

    // Update functions for each entity
    const updateVehicle = (updatedVehicle) => setVehicle(updatedVehicle);
    const updateBattery = (updatedBattery) => setBattery(updatedBattery);
    const updateSolarPanel = (updatedSolarPanel) => setSolarPanel(updatedSolarPanel);
    const updateHouse = (updatedHouse) => {
        setHouse({
            ...updatedHouse,
            solarPanelList: selectedPanels,
            authorizedVehicleList: selectedVehicles,
            connectorTypeList: selectedHouseConnectorTypes
        });
    };
    const updateChargingStation = (updatedChargingStation) => {
        setChargingStation({
            ...updatedChargingStation,
            connectorTypeList: selectedChargingStationConnectorTypes
        });
    };

    const validateForm = (entity) => {
        switch (entity) {
            case 'vehicle':
                return vehicle.registration && vehicle.brand && vehicle.model && vehicle.portLocation && vehicle.connectorType && vehicle.thermalSystem && vehicle.chargingBehavior && vehicle.status;
            case 'chargingStation':
                return chargingStation.locationType && chargingStation.zipCode && chargingStation.city && chargingStation.chargingStandard && chargingStation.voltageSupported
                    && chargingStation.energyDelivered && chargingStation.minPowerRange && chargingStation.maxPowerRange && chargingStation.connectorTypeList && chargingStation.paymentModel && chargingStation.status
                    && chargingStation.longitude && chargingStation.latitude;
            case 'battery':
                return battery.modelNumber && battery.storageCapacity && battery.stateOfCharge && battery.minVoltage && battery.maxVoltage && battery.minPowerRange && battery.maxPowerRange
                    && battery.status && battery.longitude && battery.latitude;
            case 'solarPanel':
                return solarPanel.modelNumber && solarPanel.generationCapacity && solarPanel.minVoltage && solarPanel.maxVoltage && solarPanel.conversionEfficiency && solarPanel.status
                    && solarPanel.longitude && solarPanel.latitude;
            case 'house':
                return house.doorNumber && house.connectorTypeList && house.hasSolarPanel && house.minChargingPower && house.maxChargingPower && house.authorizedVehicleList
                    && house.solarPanelList && house.energyStored && house.status && house.latitude && house.longitude;
            default:
                return false;
        }
    };

    const onSubmit = async (e) => {
        e.preventDefault();

        if (filter === 'house') {
            house.solarPanelList = [];
            selectedPanels.forEach(element => {
                house.solarPanelList.push(element);
            });

            house.authorizedVehicleList = [];
            selectedVehicles.forEach(element => {
                house.authorizedVehicleList.push(element);
            });

            house.connectorTypeList = [];
            console.log(selectedHouseConnectorTypes);
            for (let index = 0; index < selectedHouseConnectorTypes.length; index++) {
                house.connectorTypeList.push(selectedHouseConnectorTypes[index].name)
            }
        }

        if (filter === 'chargingStation') {
            chargingStation.connectorTypeList = [];
            for (let index = 0; index < selectedChargingStationConnectorTypes.length; index++) {
                chargingStation.connectorTypeList.push(selectedChargingStationConnectorTypes[index].name)
            }
        }

        //Check if form is valid
        console.log(filter);
        if (!validateForm(filter)) {
            alert("Please fill out all fields before submitting.");
            return;
        }

        try {

            if (flagFormType === 'update') {
                switch (entityType) {
                    case 'vehicle':
                        await putVehicle(vehicle.id, vehicle);
                        break;
                    case 'chargingStation':
                        await putChargingStation(chargingStation.id, chargingStation);
                        break;
                    case 'battery':
                        await putBattery(battery.id, battery);
                        break;
                    case 'solarPanel':
                        await putSolarPanel(solarPanel.id, solarPanel);
                        break;
                    case 'house':
                        console.log(house);
                        await putHouse(house.id, house);
                        break;
                    default:
                        alert("Cannot update data because Entity Type was not found!");
                        break;
                }
            } else {
                switch (filter) {
                    case 'vehicle':
                        await postVehicle(vehicle);
                        break;
                    case 'chargingStation':
                        await postChargingStation(chargingStation);
                        break;
                    case 'battery':
                        await postBattery(battery);
                        break;
                    case 'solarPanel':
                        await postSolarPanel(solarPanel);
                        break;
                    case 'house':
                        await postHouse(house);
                        break;
                    default:
                        alert("Cannot post data because Entity Type was not found!");
                        break;
                }
            }

        } catch (error) {
            console.log(chargingStation);
            console.error("There was an error submiting the form!");
        }

        navigate('/');
    };

    const renderForm = () => {

        switch (filter) {
            case "vehicle":
                return <VehicleForm vehicle={vehicle} updateVehicle={updateVehicle} />;
            case "chargingStation":
                return <ChargingStationForm chargingStation={chargingStation} updateChargingStation={updateChargingStation}
                    selectedConnectorTypes={selectedChargingStationConnectorTypes} setSelectedConnectorTypes={setSelectedChargingStationConnectorTypes} />;
            case "battery":
                return <BatteryForm battery={battery} updateBattery={updateBattery} />;
            case "solarPanel":
                return <SolarPanelForm solarPanel={solarPanel} updateSolarPanel={updateSolarPanel} />;
            case "house":
                return <HouseForm house={house} updateHouse={updateHouse} selectedPanels={selectedPanels} setSelectedPanels={setSelectedPanels}
                    selectedVehicles={selectedVehicles} setSelectedVehicles={setSelectedVehicles} selectedConnectorTypes={selectedHouseConnectorTypes} setSelectedConnectorTypes={setSelectedHouseConnectorTypes} />
            default:
                return null;
        }
    };

    return (
        <div>
            {/* Back Button */}
            <div>
                <button
                    onClick={() => navigate('/')}
                    className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-l back-default-button">
                    Back
                </button>
            </div>

            {/* Filters Section */}
            {flagFormType === 'create' && (
                < div className="filters-section">
                    <div className="add-entity-filters-container">
                        <div className="flex">
                            {["house", "vehicle", "chargingStation", "battery", "solarPanel"].map((entity) => (
                                <div key={entity} className="flex items-center me-4">
                                    <input
                                        type="radio"
                                        value={entity}
                                        name="inline-radio-group"
                                        checked={filter === entity}
                                        onChange={() => setFilter(entity)}
                                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                                    />
                                    <label className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">
                                        {entity.charAt(0).toUpperCase() + entity.slice(1).replace(/([A-Z])/g, ' $1').trim()}
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )
            }


            {/* Form Section */}
            <div className="form-section">
                <div className="form-container">
                    <div className="w-full max-w-xs">
                        <form onSubmit={onSubmit} className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4 flex flex-col h-full">
                            {renderForm()}
                            <div className="button-container flex justify-center mt-4">
                                {flagFormType === 'create' && (
                                    <button className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-l button-add-form"
                                        type="submit">
                                        Add {filter.charAt(0).toUpperCase() + filter.slice(1).replace(/([A-Z])/g, ' $1').trim()}
                                    </button>
                                )}

                                {flagFormType === 'update' && (
                                    <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline button-add-form"
                                        type="submit">
                                        Update {filter.charAt(0).toUpperCase() + filter.slice(1).replace(/([A-Z])/g, ' $1').trim()}
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>
                </div>
            </div>

        </div >
    );
}
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ExperienceForm from '../components/forms/ExperienceForm';
import axios from 'axios';
import { fetchVehicles, fetchChargingStations, fetchBatteries, fetchSolarPanels, postExperience } from "../services/api";

export default function Experience() {

    const navigate = useNavigate();

    const [vehicles, setVehicles] = useState([]);
    const [chargingStations, setChargingStations] = useState([]);

    const [batteries, setBatteries] = useState([]);
    const [solarPanels, setSolarPanels] = useState([]);

    const [experience, setExperience] = useState({
        experienceType: "",
        vehicle: "",
        chargingStation: "",
        battery: "",
        solarPanel: "",
        feedback: "",
        timeAgo: "",
    });

    const [filter, setFilter] = useState('vehicle');


    useEffect(() => {
        const fetchData = async (filter) => {
            try {
                if (filter === 'battery') {
                    const batteryData = await fetchBatteries();
                    setBatteries(batteryData);

                    const solarPanelData = await fetchSolarPanels();
                    setSolarPanels(solarPanelData);
                } else {
                    const vehicleData = await fetchVehicles();
                    setVehicles(vehicleData);

                    const stationData = await fetchChargingStations();
                    setChargingStations(stationData);
                }

            } catch (error) {
                throw new Error(`Error fetching data: ${error.message}`);
            }
        };
        fetchData();
    }, []);

    const updateExperience = (updatedExperience) => {
        setExperience(updatedExperience);
    };

    const onSubmit = async (e) => {
        e.preventDefault();

        let dataToPost;

        if (experience.experienceType === "vehicle") {
            dataToPost = {
                vehicle: { id: experience.vehicle },
                chargingStation: { id: experience.chargingStation },
                feedback: experience.feedback,
                timeAgo: parseInt(experience.timeAgo, 10),
            };
        } else {
            dataToPost = {
                battery: { id: experience.battery },
                solarPanel: { id: experience.solarPanel },
                feedback: experience.feedback,
                timeAgo: parseInt(experience.timeAgo, 10),
            };
        }

        try {
            await postExperience(dataToPost);
            alert("Experience added successfully!");
            navigate("/");
        } catch (error) {
            throw new Error(`Error posting experience: ${error.message}`);
        }
    };

    return (
        <div>
            <div>
                <button
                    onClick={() => navigate('/')}
                    className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-l back-default-button">
                    Back
                </button>
            </div>

            {/* Filters Section */}
            {/* <div className="filters-section">
                <div className="add-entity-filters-container">
                    <div className="flex">
                        {["vehicle", "chargingStation", "battery", "solarPanel"].map((entity) => (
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
            </div> */}



            <div className="form-section">
                <div className="form-container">
                    <div className="w-full max-w-xs">
                        <form onSubmit={onSubmit} className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
                            <ExperienceForm
                                experience={experience}
                                updateExperience={updateExperience}
                                vehicles={vehicles}
                                chargingStations={chargingStations}
                            />

                            <div className="button-container flex justify-center mt-4">
                                <button
                                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                                    type="submit"
                                >
                                    Submit Experience
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div >
    )
}

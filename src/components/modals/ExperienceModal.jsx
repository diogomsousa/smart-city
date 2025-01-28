import React, { useState } from 'react';
import './ExperienceModal.css';
import { postExperience } from "../../services/api";

export default function ExperienceModal({ isOpen, closeExperienceModal, vehicles, batteries, chargingStations, solarPanels }) {
    if (!isOpen) return null;

    const [filter, setFilter] = useState('vehicle');

    const [experience, setExperience] = useState({
        experienceType: "vehicle",
        vehicle: null,
        chargingStation: null,
        battery: null,
        solarPanel: null,
        feedback: "",
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            let dataToPost;

            console.log(experience);

            if (experience.experienceType === "vehicle") {
                dataToPost = {
                    vehicle: { id: experience.vehicle },
                    chargingStation: { id: experience.chargingStation },
                    battery: null,
                    solarPanel: null,
                    feedback: experience.feedback,
                };
            } else {
                dataToPost = {
                    battery: { id: experience.battery },
                    solarPanel: { id: experience.solarPanel },
                    chargingStation: null,
                    vehicle: null,
                    feedback: experience.feedback,
                };
            }

            await postExperience(dataToPost);
            closeExperienceModal();

        } catch (error) {
            throw new Error(`Error posting experience: ${error.message}`);
        }
    };

    const handleFilterChange = (e) => {
        const newFilter = e.target.value;
        setFilter(newFilter);
        setExperience((prevExperience) => ({ ...prevExperience, experienceType: newFilter, vehicle: null, battery: null, chargingStation: null, solarPanel: null }));
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setExperience((prevExperience) => ({ ...prevExperience, [name]: value }));
    };

    return (
        <div className='experienceModal-overlay'>
            <div className='experienceModal-content'>
                <form onSubmit={handleSubmit}>
                    <div className='mb-4'>
                        <label className='block text-gray-700 text-sm font-bold mb-2'>
                            Experience Type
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
                    {/* Experience Vehicle Form */}
                    {filter === 'vehicle' && (
                        <div>
                            <div className="mb-4">
                                <label htmlFor="vehicle" className="block text-gray-700 text-sm font-bold mb-2">
                                    Vehicle
                                </label>
                                <select id="vehicle" name="vehicle" className="shadow border border-gray-300 rounded w-full py-2 px-3 text-gray-700"
                                    value={experience.vehicle || ""}
                                    onChange={handleChange}>
                                    <option value="">Select a vehicle</option>
                                    {vehicles.map((v) => (
                                        <option key={v.id} value={v.id}>
                                            {v.brand} {v.model}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="mb-4">
                                <label htmlFor="chargingStation" className="block text-gray-700 text-sm font-bold mb-2">
                                    Charging Stations
                                </label>
                                <select id="chargingStation" name="chargingStation" className="shadow border border-gray-300 rounded w-full py-2 px-3 text-gray-700"
                                    value={experience.chargingStation || ""}
                                    onChange={handleChange}>
                                    <option value="">Select a charging station</option>
                                    {chargingStations.map((c) => (
                                        <option key={c.id} value={c.id}>
                                            {c.locationType} ({c.zipCode})
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    )}

                    {/* Experience Battery Form */}
                    {filter === 'battery' && (
                        <div>
                            <div className="mb-4">
                                <label htmlFor="battery" className="block text-gray-700 text-sm font-bold mb-2">
                                    Battery
                                </label>
                                <select id="battery" name="battery" className="shadow border border-gray-300 rounded w-full py-2 px-3 text-gray-700"
                                    value={experience.battery || ""}
                                    onChange={handleChange}>
                                    <option value="">Select a battery</option>
                                    {batteries.map((b) => (
                                        <option key={b.id} value={b.id}>
                                            {b.modelNumber}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="mb-4">
                                <label htmlFor="solarPanel" className="block text-gray-700 text-sm font-bold mb-2">
                                    Solar Panels
                                </label>
                                <select id="solarPanel" name="solarPanel" className="shadow border border-gray-300 rounded w-full py-2 px-3 text-gray-700"
                                    value={experience.solarPanel || ""}
                                    onChange={handleChange}>
                                    <option value="">Select a solar panel</option>
                                    {solarPanels.map((s) => (
                                        <option key={s.id} value={s.id}>
                                            {s.modelNumber}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    )}

                    <div className="mb-4">
                        <label htmlFor="feedback" className="block text-gray-700 text-sm font-bold mb-2">
                            Feedback
                        </label>
                        <select id="feedback" name="feedback" className="shadow border border-gray-300 rounded w-full py-2 px-3 text-gray-700"
                            onChange={handleChange}>
                            <option value="">Select feedback</option>
                            <option value="true">Positive</option>
                            <option value="false">Negative</option>
                        </select>
                    </div>

                    <div className="experienceModal-buttons flex justify-end gap-4 mt-4">
                        <button
                            type="button"
                            className="cancel-experienceModal bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                            onClick={closeExperienceModal}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="submit-experienceModal bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                        >
                            Submit
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

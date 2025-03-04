import React, { useState, useEffect } from "react";
import "../App.css";
import './Home.css';
import { useNavigate, Route, Routes } from 'react-router-dom';
import ViewEntities from "./ViewEntities";
import LinkSidebar from "../components/sidebars/LinkSidebar";
import RequestModal from "../components/modals/RequestModal";
import ExperienceModal from "../components/modals/ExperienceModal";
import ForceGraph from "../components/ForceGraph";
import { fetchVehicles } from "../services/vehicles";
import { fetchChargingStations } from "../services/chargingStations";
import { fetchBatteries } from "../services/batteries";
import { fetchSolarPanels } from "../services/solarPanels";
import { fetchExperiences } from "../services/experiences";
import { fetchRequests } from "../services/requests";
import ModifyEntity from "./ModifyEntity";

const Home = () => {
    const [selectedNode, setSelectedNode] = useState(null);  // Track selected node
    const [selectedLink, setSelectedLink] = useState(null);  // Track selected link
    const [selectedFeedback, setSelectedFeedback] = useState({
        positive: false,
        negative: false,
    });
    const [isRequestModalOpen, setIsRequestModalOpen] = useState(false); // Modal open state
    const [isExperienceModalOpen, setIsExperienceModalOpen] = useState(false);

    const [requests, setRequests] = useState([]);
    const [latestRequest, setLatestRequest] = useState(null);
    const [selectedRequest, setSelectedRequest] = useState(null);
    const [flagRequest, setFlagRequest] = useState(false);

    const [experiences, setExperiences] = useState([]);
    const [latestExperience, setLatestExperience] = useState([]);

    const [selectedVehicle, setSelectedVehicle] = useState('');
    const [selectedDistance, setSelectedDistance] = useState('');

    const [vehicles, setVehicles] = useState([]);
    const [batteries, setBatteries] = useState([]);
    const [solarPanels, setSolarPanels] = useState([]);
    const [chargingStations, setChargingStations] = useState([]);

    const [showSidebar, setShowSidebar] = useState(true); // Controls the visibility of the sidebar

    const [refresh, setRefresh] = useState(false);

    const navigate = useNavigate();

    // Fetch data for vehicles and charging stations
    useEffect(() => {

        const fetchData = async () => {


            try {
                const vehicleData = await fetchVehicles(); // Fetch vehicles
                setVehicles(vehicleData);

                const stationData = await fetchChargingStations(); // Fetch charging stations
                setChargingStations(stationData);

                const batteriesData = await fetchBatteries();
                setBatteries(batteriesData);

                const solarPanels = await fetchSolarPanels();
                setSolarPanels(solarPanels);

                const experienceData = await fetchExperiences();
                setExperiences(experienceData);

                const requestData = await fetchRequests();
                setRequests(requestData);

            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };

        fetchData();
    }, [refresh]); // Trigger fetchData whenever `refresh` changes




    const handleFeedbackChange = (event) => {
        const { value, checked } = event.target;
        setSelectedFeedback((prevState) => ({
            ...prevState,
            [value]: checked,
        }));
    };

    const handleBackClick = () => {
        setSelectedNode(null);
        setShowSidebar(false); // Hide the sidebar when back is clicked
        setSelectedLink(null);
    };


    const handleNodeClick = (nodeData) => {

        if (nodeData.type === "battery" || nodeData.type === "vehicle") {
            setSelectedNode(nodeData);
            setIsRequestModalOpen(true);
        }

    }


    //LinkSidebar display
    const handleLinkClick = (linkData) => {
        const source = linkData.source;
        const target = linkData.target;
        setSelectedLink({ source, target });
        setShowSidebar(true);
    };

    const handleRefresh = () => {
        setRefresh((prev) => !prev);
    };

    const getLatestRequest = (newRequest) => {
        setLatestRequest(newRequest);
        setSelectedRequest(null);
    }

    const getLatestExperience = (newExperience) => {
        setLatestExperience(newExperience);
        setFlagRequest(false);
    }

    const handleRequestCardClick = (req) => {
        setSelectedRequest(req);
        setFlagRequest(true);
    };

    return (
        <div className="App">
            <div className="sidebar">
                <div className="checkbox-container">
                    <div className="filter-card">
                        <label className="block text-gray-700 text-lg font-bold mb-4" htmlFor="filterByFeedback">
                            Filter By Feedback
                        </label>
                        <div className="flex items-center mb-4">
                            <input
                                id="positive-checkbox"
                                type="checkbox"
                                value="positive"
                                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded"
                                onChange={handleFeedbackChange}
                            />
                            <label htmlFor="positive-checkbox" className="ml-2 text-sm font-medium text-gray-900 ">
                                Positive
                            </label>
                        </div>
                        <div className="flex items-center mb-4">
                            <input
                                id="negative-checkbox"
                                type="checkbox"
                                value="negative"
                                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded"
                                onChange={handleFeedbackChange}
                            />
                            <label htmlFor="negative-checkbox" className="ml-2 text-sm font-medium text-gray-900">
                                Negative
                            </label>
                        </div>
                        <div className="flex items-center">
                            <input
                                id="neutral-checkbox"
                                type="checkbox"
                                value="neutral"
                                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded"
                                onChange={handleFeedbackChange}
                            />
                            <label htmlFor="neutral-checkbox" className="ml-2 text-sm font-medium text-gray-900">
                                Neutral
                            </label>
                        </div>
                    </div>

                    <div className="filter-card">
                        <div className="button-sidebar-container">
                            <button
                                className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-l button-sidebar"
                                onClick={() => navigate('/modify-entity', { state: { flagFormType: 'create' } })}>
                                Add Entity
                            </button>
                            <button className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-l" onClick={() => navigate('/view-entities')}>
                                View Entities
                            </button>

                            <button className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-l" onClick={() => setIsExperienceModalOpen(true)}>
                                Experience
                            </button>
                            <button className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-l" onClick={() => setIsRequestModalOpen(true)}>
                                Request
                            </button>
                        </div>
                    </div>
                </div>
                {/* Requests Section */}
                <div className="requests-section">
                    <h3 className="text-lg font-bold mb-4">Requests</h3>
                    <div className="requests-cards">
                        {requests.map((req, index) => (
                            <div key={index} className="request-card bg-gray-200 p-4 mb-2 rounded"
                                onClick={() => handleRequestCardClick(req)}>
                                <p className="text-sm font-medium text-gray-800">Type: {req.entityType}</p>
                                {req.vehicle && (
                                    <p className="text-sm text-gray-600">Vehicle: {req.vehicle.brand} {req.vehicle.model}</p>
                                )}
                                {req.battery && (
                                    <p className="text-sm text-gray-600">Battery: {req.battery.modelNumber}</p>
                                )}
                                <p className="text-sm text-gray-600">Distance: {req.distance} km</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="graph-container">
                <ForceGraph
                    selectedNode={selectedNode}
                    setSelectedNode={setSelectedNode}
                    selectedFeedback={selectedFeedback}
                    selectedVehicle={selectedVehicle}
                    setSelectedVehicle={setSelectedVehicle}
                    setSelectedDistance={setSelectedDistance}
                    onNodeClick={handleNodeClick}
                    onLinkClick={handleLinkClick}
                    latestRequest={selectedRequest || latestRequest}
                    latestExperience={latestExperience}
                    flagRequest={flagRequest} />
            </div>

            {/* Conditionally render the LinkSidebar component based on selectedLink */}
            {
                showSidebar && selectedLink && (
                    <LinkSidebar
                        selectedLink={selectedLink}
                        handleBackClick={handleBackClick}
                        vehicles={vehicles}
                        batteries={batteries}
                        solarPanels={solarPanels}
                        chargingStations={chargingStations}
                        experiences={experiences} />
                )
            }

            {/* Modal Component */}
            <RequestModal
                isOpen={isRequestModalOpen}
                closeRequestModal={() => setIsRequestModalOpen(false)}
                vehicles={vehicles}
                batteries={batteries}
                latestRequest={getLatestRequest}
                onPostSuccess={handleRefresh}
                selectedNode={selectedNode} />

            <ExperienceModal
                isOpen={isExperienceModalOpen}
                closeExperienceModal={() => setIsExperienceModalOpen(false)}
                vehicles={vehicles}
                batteries={batteries}
                chargingStations={chargingStations}
                solarPanels={solarPanels}
                latestExperience={getLatestExperience} />


            <Routes>
                <Route path="/modify-entity" element={<ModifyEntity />} />
                <Route path="/view-entities" element={<ViewEntities />} />
            </Routes>
        </div >
    );
};

export default Home;

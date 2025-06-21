import React, { useState, useEffect } from "react";
import { useNavigate, Route, Routes } from "react-router-dom";
import "../styles/pages/Home.css";
import ViewEntities from "../pages/ViewEntities";
import ModifyEntity from "../pages/ModifyEntity";
import LinkSidebar from "../components/sidebars/LinkSidebar";
import RequestModal from "../components/modals/RequestModal";
import ExperienceModal from "../components/modals/ExperienceModal";
import ForceGraph from "../components/graph/ForceGraph";
import useFetchData from "../hooks/useFetchData";

const Home = () => {
    const [selectedNode, setSelectedNode] = useState(null);
    const [selectedLink, setSelectedLink] = useState(null);
    const [selectedFeedback, setSelectedFeedback] = useState({
        positive: false,
        negative: false,
    });

    const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
    const [isExperienceModalOpen, setIsExperienceModalOpen] = useState(false);
    const [showSidebar, setShowSidebar] = useState(true);
    const [refresh, setRefresh] = useState(false);
    const [latestRequest, setLatestRequest] = useState(null);

    const [graphRefreshKey, setGraphRefreshKey] = useState(0);

    const parseSnapshot = (jsonString) => {
        try {
            return JSON.parse(jsonString);
        } catch (e) {
            return null;
        }
    };


    // Fetch data using custom hook
    const { vehicles, batteries, solarPanels, chargingStations, houses, experiences, requests } = useFetchData(refresh);


    useEffect(() => {
        refreshGraph();
    }, [experiences, latestRequest]);


    const navigate = useNavigate();

    const handleFeedbackChange = (event) => {
        const { value, checked } = event.target;
        setSelectedFeedback((prevState) => ({
            ...prevState,
            [value]: checked,
        }));
    };

    const handleNodeClick = (nodeData) => {
        if (nodeData.type === "battery" || nodeData.type === "vehicle") {
            setSelectedNode(nodeData);
            setIsRequestModalOpen(true);
        }
    };

    const handleLinkClick = (linkData) => {
        if (linkData.source.type !== 'house' && linkData.target.type !== 'house') {
            setSelectedLink({ source: linkData.source, target: linkData.target });
            setShowSidebar(true);
        }
    };

    const handleRefresh = () => setRefresh((prev) => !prev);

    const handleRequestCardClick = (req) => {
        const vehicle = parseSnapshot(req.vehicleSnapshot);
        const battery = parseSnapshot(req.batterySnapshot);
        const chargingStations = parseSnapshot(req.targetChargingStationSnapshot);
        const houses = parseSnapshot(req.targetHouseSnapshot);
        const solarPanels = parseSnapshot(req.targetSolarPanelSnapshot);

        setLatestRequest({
            ...req,
            vehicle,
            battery,
            chargingStations,
            houses,
            solarPanels,
        });
    };


    const refreshGraph = () => {
        setGraphRefreshKey(prev => prev + 1);
    };

    return (
        <div className="App relative">

            <div className="sidebar">
                <div className="checkbox-container">
                    <label className="feedback-title text-gray-800 font-bold text-base mb-4">Filter By Feedback</label>
                    <div className="filter-card mt-3">
                        {["positive", "negative"].map((type) => (
                            <div key={type} className="flex mb-4">
                                <input
                                    type="checkbox"
                                    value={type}
                                    className="text-blue-600 bg-gray-100 border-gray-300 rounded mb-2"
                                    onChange={handleFeedbackChange}
                                />
                                <label className="ml-2 text-gray-800">{type.charAt(0).toUpperCase() + type.slice(1)}</label>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="filter-card"></div>

                <div className="filter-card">
                    <div className="button-sidebar-container">
                        <button className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-l" onClick={() => navigate("/modify-entity", { state: { flagFormType: "create" } })}>
                            Add Entity
                        </button>
                        <button className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-l" onClick={() => navigate("/view-entities")}>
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


                <div className="requests-container">
                    <h3 className="requests-title text-gray-800 font-bold text-base mb-4">Requests</h3>
                    <div className="requests-section">
                        <div className="requests-cards">
                            {requests.map((req, index) => {
                                const vehicle = parseSnapshot(req.vehicleSnapshot);
                                const battery = parseSnapshot(req.batterySnapshot);

                                return (
                                    <div
                                        key={index}
                                        className="request-card bg-gray-200 p-4 mb-2 rounded"
                                        onClick={() => handleRequestCardClick(req)}
                                    >
                                        <p className="text-sm font-medium text-gray-800">Type: {req.entityType}</p>

                                        {vehicle && (
                                            <p className="text-sm text-gray-600">
                                                Vehicle: {vehicle.brand} {vehicle.model}
                                            </p>
                                        )}

                                        {battery && (
                                            <p className="text-sm text-gray-600">
                                                Battery: {battery.modelNumber}
                                            </p>
                                        )}

                                        <p className="text-sm text-gray-600">Distance: {req.distance} km</p>

                                        <p className="text-sm text-gray-600">
                                            Date:{" "}
                                            {new Date(req.requestTime).toLocaleString("en-GB", {
                                                day: "2-digit",
                                                month: "2-digit",
                                                year: "numeric",
                                                hour: "2-digit",
                                                minute: "2-digit",
                                                hour12: false,
                                            })}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

            </div>


            {/* <div className="main-content flex flex-col flex-1"> */}
            {/* <div className="absolute right-0 top-0 w-[calc(100%-250px)] px-6 pt-4 z-10 bg-white dark:bg-gray-900">
                    <label htmlFor="hour-range" className="block text-sm font-medium text-gray-900 dark:text-white">
                        Hour: <span id="hour-value" className="font-semibold">12</span>:00
                    </label>

                    <input
                        id="hour-range"
                        type="range"
                        min="0"
                        max="23"
                        step="1"
                        defaultValue="12"
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                        onInput={(e) => {
                            document.getElementById("hour-value").textContent = e.target.value;
                            // Optional: hook this into a handler
                        }}
                    />
                    
                    <div className="flex justify-between text-xs text-gray-600 dark:text-gray-300 mt-2">
                        <span>0:00</span>
                        <span>6:00</span>
                        <span>12:00</span>
                        <span>18:00</span>
                        <span>23:00</span>
                    </div>
                </div> */}

            {latestRequest && (
                <button onClick={() => setLatestRequest(null)}
                    className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-l home-back-button">
                    Back
                </button>
            )}

            <div className="graph-container">
                <ForceGraph
                    selectedNode={selectedNode}
                    setSelectedNode={setSelectedNode}
                    selectedFeedback={selectedFeedback}
                    onNodeClick={handleNodeClick}
                    onLinkClick={handleLinkClick}
                    latestRequest={latestRequest}
                    refreshKey={graphRefreshKey}
                />
            </div>
            {/* </div> */}

            {showSidebar && selectedLink && (
                <LinkSidebar selectedLink={selectedLink} setShowSidebar={setShowSidebar} vehicles={vehicles} batteries={batteries} solarPanels={solarPanels} chargingStations={chargingStations} experiences={experiences} />
            )}

            <RequestModal isOpen={isRequestModalOpen} closeRequestModal={() => setIsRequestModalOpen(false)} vehicles={vehicles} batteries={batteries} houses={houses} solarPanels={solarPanels} chargingStations={chargingStations} setLatestRequest={setLatestRequest} onPostSuccess={handleRefresh} selectedNode={selectedNode} />

            <ExperienceModal isOpen={isExperienceModalOpen} closeExperienceModal={() => setIsExperienceModalOpen(false)} vehicles={vehicles} batteries={batteries} chargingStations={chargingStations} solarPanels={solarPanels} onPostSuccess={refreshGraph} />

            <Routes>
                <Route path="/modify-entity" element={<ModifyEntity />} />
                <Route path="/view-entities" element={<ViewEntities />} />
            </Routes>
        </div>
    );
};

export default Home;

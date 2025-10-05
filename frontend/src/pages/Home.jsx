import React, { useState, useEffect } from "react";
import { useNavigate, Route, Routes } from "react-router-dom";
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

    const [sunlightRange, setSunlightRange] = useState(12); // Default to 12 hours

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





    const updateSunlightRange = (e) => {
        setSunlightRange(Number(e.target.value));
    };

    const formatHoursAndMinutes = (value) => {
        const hours = Math.floor(value);
        const minutes = Math.round((value - hours) * 60);
        return `${hours}h ${minutes.toString().padStart(2, "0")}m`;
    };


    const refreshGraph = () => {
        setGraphRefreshKey(prev => prev + 1);
    };

    return (
        <div className="flex p-5 h-screen relative">

            <div className="w-[300px] bg-white p-4 rounded-lg shadow-md flex flex-col items-start m-2.5">
                <div className="w-full">
                    <label className="top-0 py-2 text-gray-800 font-bold text-left mb-4">Filter By Feedback</label>
                    <div className="mt-3">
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

                <div className="mb-4 pb-4 w-full border-b border-gray-300 last:border-b-0">
                    <div className="w-full box-border flex flex-col gap-2">
                        <button className="w-full bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-l box-border"
                            onClick={() => navigate("/modify-entity", { state: { flagFormType: "create" } })}>
                            Add Entity
                        </button>
                        <button className="w-full bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-l box-border"
                            onClick={() => navigate("/view-entities")}>
                            View Entities
                        </button>
                        <button className="w-full bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-l box-border"
                            onClick={() => setIsExperienceModalOpen(true)}>
                            Experience
                        </button>
                        <button className="w-full bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-l box-border"
                            onClick={() => setIsRequestModalOpen(true)}>
                            Request
                        </button>
                    </div>
                </div>


                <div class="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                    <div class="mb-4">
                        <label for="hour-range" class="block text-gray-700 font-bold mb-2">Sunlight Hour Range</label>
                        <input type="range" id="hour-range" class="w-full accent-indigo-600" min="0" max="24" step="1" value={sunlightRange} onInput={updateSunlightRange} ></input>
                    </div>
                    <div class="flex justify-between text-gray-500">
                        <span>{formatHoursAndMinutes(sunlightRange)}</span>
                    </div>
                </div>


                <div className="flex flex-col w-full max-h-[400px] mt-28">
                    <h3 className="sticky top-0 bg-white py-2 text-left border-b border-gray-300 text-gray-800 font-bold mb-4">Requests</h3>
                    <div className="p-[0.3rem] w-full overflow-y-auto rounded-md flex flex-col-reverse scrollbar-thin scrollbar-thumb-gray-300 hover:scrollbar-thumb-gray-400">
                        <div className="flex flex-col-reverse gap-2 pr-2 flex-grow justify-end">
                            {requests.map((req, index) => {
                                const vehicle = parseSnapshot(req.vehicleSnapshot);
                                const battery = parseSnapshot(req.batterySnapshot);

                                return (
                                    <div key={index}
                                        className="w-full box-border mb-2 border border-gray-300 p-2.5 rounded-md shadow-sm hover:bg-gray-100 bg-gray-200 p-4 mb-2 rounded"
                                        onClick={() => handleRequestCardClick(req)}>

                                        <p className="m-0 text-[0.95rem] leading-snug text-sm font-medium text-gray-800">Type: {req.entityType}</p>

                                        {vehicle && (
                                            <p className="m-0 text-[0.95rem] leading-snug text-sm text-gray-600">
                                                Vehicle: {vehicle.brand} {vehicle.model}
                                            </p>
                                        )}

                                        {battery && (
                                            <p className="m-0 text-[0.95rem] leading-snug text-sm text-gray-600">
                                                Battery: {battery.modelNumber}
                                            </p>
                                        )}

                                        <p className="m-0 text-[0.95rem] leading-snug text-sm text-gray-600">Distance: {req.distance} km</p>

                                        <p className="m-0 text-[0.95rem] leading-snug text-sm text-gray-600">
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

            {latestRequest && (
                <button className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-l flex flex-col gap-[5px] m-5 absolute top-0 right-0"
                    onClick={() => setLatestRequest(null)}>
                    Back
                </button>
            )}


            <div className="flex-1 flex justify-center items-center overflow-hidden">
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

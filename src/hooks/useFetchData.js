import { useState, useEffect } from "react";
import { fetchVehicles } from "../services/vehicles";
import { fetchChargingStations } from "../services/chargingStations";
import { fetchBatteries } from "../services/batteries";
import { fetchSolarPanels } from "../services/solarPanels";
import { fetchExperiences } from "../services/experiences";
import { fetchRequests } from "../services/requests";
import { fetchHouses } from "../services/houses";


const parseSnapshot = (jsonString) => {
    try {
        return JSON.parse(jsonString);
    } catch (e) {
        return null;
    }
};
const useFetchData = (refresh) => {
    const [data, setData] = useState({
        vehicles: [],
        batteries: [],
        solarPanels: [],
        chargingStations: [],
        houses: [],
        experiences: [],
        requests: [],
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [
                    vehicles,
                    batteries,
                    solarPanels,
                    chargingStations,
                    houses,
                    experiences,
                    rawRequests,
                ] = await Promise.all([
                    fetchVehicles(),
                    fetchBatteries(),
                    fetchSolarPanels(),
                    fetchChargingStations(),
                    fetchHouses(),
                    fetchExperiences(),
                    fetchRequests(),
                ]);

                // Enrich requests with parsed snapshots
                const requests = rawRequests.map((req) => ({
                    ...req,
                    vehicle: parseSnapshot(req.vehicleSnapshot),
                    battery: parseSnapshot(req.batterySnapshot),
                    targetChargingStation: parseSnapshot(req.targetChargingStationSnapshot),
                    targetHouse: parseSnapshot(req.targetHouseSnapshot),
                    targetSolarPanel: parseSnapshot(req.targetSolarPanelSnapshot),
                }));

                setData({
                    vehicles,
                    batteries,
                    solarPanels,
                    chargingStations,
                    houses,
                    experiences,
                    requests,
                });
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };

        fetchData();
    }, [refresh]);

    return data;
};

export default useFetchData;
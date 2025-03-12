import { useState, useEffect } from "react";
import { fetchVehicles } from "../services/vehicles";
import { fetchChargingStations } from "../services/chargingStations";
import { fetchBatteries } from "../services/batteries";
import { fetchSolarPanels } from "../services/solarPanels";
import { fetchExperiences } from "../services/experiences";
import { fetchRequests } from "../services/requests";


const useFetchData = (refresh) => {
    const [data, setData] = useState({
        vehicles: [],
        batteries: [],
        solarPanels: [],
        chargingStations: [],
        experiences: [],
        requests: [],
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                setData({
                    vehicles: await fetchVehicles(),
                    batteries: await fetchBatteries(),
                    solarPanels: await fetchSolarPanels(),
                    chargingStations: await fetchChargingStations(),
                    experiences: await fetchExperiences(),
                    requests: await fetchRequests(),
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

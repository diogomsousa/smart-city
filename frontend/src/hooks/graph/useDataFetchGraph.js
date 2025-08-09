import { useState, useEffect } from 'react';
import { fetchChargingStations } from '../../services/chargingStations';
import { fetchVehicles } from '../../services/vehicles';
import { fetchBatteries } from '../../services/batteries';
import { fetchSolarPanels } from '../../services/solarPanels';
import { fetchExperiences } from '../../services/experiences';
import { fetchHouses } from '../../services/houses';

const useDataFetchGraph = (refreshKey, latestRequest) => {
    const [stations, setStations] = useState([]);
    const [vehicles, setVehicles] = useState([]);
    const [batteries, setBatteries] = useState([]);
    const [solarPanels, setSolarPanels] = useState([]);
    const [experiences, setExperiences] = useState([]);
    const [houses, setHouses] = useState([]);


    useEffect(() => {
        const loadData = async () => {
            try {
                const [stationData, vehicleData, batteryData, solarPanelData, houseData, experienceData] = await Promise.all([
                    fetchChargingStations(),
                    fetchVehicles(),
                    fetchBatteries(),
                    fetchSolarPanels(),
                    fetchHouses(),
                    fetchExperiences(),
                ]);
                setStations(stationData);
                setVehicles(vehicleData);
                setBatteries(batteryData);
                setSolarPanels(solarPanelData);
                setHouses(houseData);
                setExperiences(experienceData);
            } catch (error) {
                console.error(`Error loading data: ${error.message}`);
            }
        };
        loadData();
    }, [refreshKey, latestRequest]);



    return { stations, vehicles, batteries, solarPanels, houses, experiences };
};

export default useDataFetchGraph;

import { useState, useEffect } from 'react';
import { fetchChargingStations } from '../../services/chargingStations';
import { fetchVehicles } from '../../services/vehicles';
import { fetchBatteries } from '../../services/batteries';
import { fetchSolarPanels } from '../../services/solarPanels';
import { fetchExperiences } from '../../services/experiences';
import { fetchSolarEnergyData } from '../../utils/graph/graphUtils';

const useDataFetchGraph = (latestRequest) => {
    const [stations, setStations] = useState([]);
    const [vehicles, setVehicles] = useState([]);
    const [batteries, setBatteries] = useState([]);
    const [solarPanels, setSolarPanels] = useState([]);
    const [experiences, setExperiences] = useState([]);
    const [solarPanelEnergy, setSolarPanelEnergy] = useState([]);

    useEffect(() => {
        const loadData = async () => {
            try {
                const [stationData, vehicleData, batteryData, solarPanelData, experienceData] = await Promise.all([
                    fetchChargingStations(),
                    fetchVehicles(),
                    fetchBatteries(),
                    fetchSolarPanels(),
                    fetchExperiences(),
                ]);
                setStations(stationData);
                setVehicles(vehicleData);
                setBatteries(batteryData);
                setSolarPanels(solarPanelData);
                setExperiences(experienceData);
            } catch (error) {
                console.error(`Error loading data: ${error.message}`);
            }
        };
        loadData();
    }, []);

    useEffect(() => {
        if (solarPanels.length > 0) {
            const fetchEnergyData = async () => {
                const updatedEnergy = await fetchSolarEnergyData(solarPanels, latestRequest);
                setSolarPanelEnergy(updatedEnergy);
            };
            fetchEnergyData();
        }
    }, [solarPanels, latestRequest]);

    return { stations, vehicles, batteries, solarPanels, experiences, solarPanelEnergy };
};

export default useDataFetchGraph;

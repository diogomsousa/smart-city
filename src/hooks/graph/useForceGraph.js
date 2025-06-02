import { useEffect, useState } from 'react';
import * as d3 from 'd3';
import { haversineDistance, getLinkColor } from '../../utils/graph/graphUtils';
import graphRender from '../../utils/graph/graphRender';
import { fetchSolarEnergyData } from '../../utils/graph/graphUtils';
import { putRequest } from "../../services/requests";

const useForceGraph = ({
    svgRef, dimensions, stations, vehicles, batteries, solarPanels, houses,
    experiences, latestRequest, selectedFeedback, onNodeClick, onLinkClick
}) => {

    const [solarPanelEnergy, setSolarPanelEnergy] = useState([]);

    const parseSnapshot = (jsonString) => {
        try {
            return JSON.parse(jsonString);
        } catch (e) {
            return null;
        }
    };


    useEffect(() => {
        const initializeSolarEnergyData = async () => {
            if (solarPanels.length > 0) {
                const energyData = await fetchSolarEnergyData(solarPanels, latestRequest);
                setSolarPanelEnergy(energyData);
            }
        };

        initializeSolarEnergyData();
    }, [solarPanels, latestRequest]);

    useEffect(() => {
        const { width, height } = dimensions;
        const svg = d3.select(svgRef.current).attr('width', width).attr('height', height);

        let nodes = [];
        let links = [];

        const reqVehicle = parseSnapshot(latestRequest?.vehicleSnapshot);
        const reqBattery = parseSnapshot(latestRequest?.batterySnapshot);
        const targetStations = parseSnapshot(latestRequest?.targetChargingStationSnapshot) || [];
        const targetHouses = parseSnapshot(latestRequest?.targetHouseSnapshot) || [];
        const targetSolarPanels = parseSnapshot(latestRequest?.targetSolarPanelSnapshot) || [];

        console.log(latestRequest);

        if (latestRequest && reqVehicle) {
            nodes.push({
                ...reqVehicle,
                id: `vehicle_${reqVehicle.id}`,
                type: 'vehicle',
                color: 'blue',
                label: `${reqVehicle.brand} ${reqVehicle.model}`
            });

            targetStations.forEach(station => {
                nodes.push({
                    ...station,
                    id: `station_${station.id}`,
                    type: 'station',
                    color: 'red',
                    label: `${station.locationType}`,
                });

                station.connectorTypeList?.forEach(connectorType => {
                    if (reqVehicle.connectorType.toLowerCase() === connectorType.toLowerCase()) {
                        const relatedExperiences = experiences.filter(exp =>
                            exp.vehicle?.id === reqVehicle.id && exp.chargingStation?.id === station.id
                        );

                        const dist = haversineDistance(
                            Number(reqVehicle.latitude), Number(reqVehicle.longitude),
                            Number(station.latitude), Number(station.longitude)
                        );

                        links.push({
                            source: `vehicle_${reqVehicle.id}`,
                            target: `station_${station.id}`,
                            color: getLinkColor(relatedExperiences),
                            distance: dist.toFixed(2)
                        });
                    }
                });
            });


            targetHouses.forEach(house => {
                nodes.push({
                    ...house,
                    id: `house_${house.id}`,
                    type: 'house',
                    color: 'purple',
                    label: `${house.doorNumber}`
                });

                house.authorizedVehicleList?.forEach(vehicleRef => {
                    const vehicleId = vehicleRef?.id || vehicleRef;
                    const currentVehicle = vehicles.find(v => v.id === vehicleId);

                    if (currentVehicle) {
                        const relatedExperiences = experiences.filter(exp =>
                            exp.vehicle?.id === currentVehicle.id && exp.house?.id === house.id
                        );

                        const dist = haversineDistance(
                            Number(currentVehicle.latitude), Number(currentVehicle.longitude),
                            Number(house.latitude), Number(house.longitude)
                        );

                        links.push({
                            source: `vehicle_${currentVehicle.id}`,
                            target: `house_${house.id}`,
                            color: getLinkColor(relatedExperiences),
                            distance: dist.toFixed(2)
                        });
                    }
                });
            });

        } else if (latestRequest && reqBattery) {
            nodes.push({
                ...reqBattery,
                id: `battery_${reqBattery.id}`,
                type: 'battery',
                color: 'green',
                label: `${reqBattery.modelNumber}`
            });

            targetSolarPanels.forEach(solarPanel => {
                nodes.push({
                    ...solarPanel,
                    id: `solarPanel_${solarPanel.id}`,
                    type: 'solarPanel',
                    color: 'orange',
                    label: `${solarPanel.modelNumber}`
                });
            });


            targetSolarPanels
                .filter(solarPanel =>
                    reqBattery.minVoltage >= solarPanel.minVoltage &&
                    reqBattery.maxVoltage <= solarPanel.maxVoltage
                )
                .forEach(solarPanel => {
                    const relatedExperiences = experiences.filter(exp =>
                        exp.battery?.id === reqBattery.id && exp.solarPanel?.id === solarPanel.id
                    );

                    const distSP = haversineDistance(
                        Number(reqBattery.latitude), Number(reqBattery.longitude),
                        Number(solarPanel.latitude), Number(solarPanel.longitude)
                    );

                    links.push({
                        source: `battery_${reqBattery.id}`,
                        target: `solarPanel_${solarPanel.id}`,
                        color: getLinkColor(relatedExperiences),
                        distance: distSP.toFixed(2)
                    });
                });
        } else {
            nodes = [
                ...stations.map(station => ({
                    ...station,
                    id: `station_${station.id}`,
                    type: 'station',
                    color: 'red',
                    label: `${station.locationType}`,
                })),
                ...vehicles.map(vehicle => ({
                    ...vehicle,
                    id: `vehicle_${vehicle.id}`,
                    type: 'vehicle',
                    color: 'blue',
                    label: `${vehicle.brand} ${vehicle.model}`
                })),
                ...batteries.map(battery => ({
                    ...battery,
                    id: `battery_${battery.id}`,
                    type: 'battery',
                    color: 'green',
                    label: `${battery.modelNumber}`
                })),
                ...solarPanels.map(solarPanel => ({
                    ...solarPanel,
                    id: `solarPanel_${solarPanel.id}`,
                    type: 'solarPanel',
                    color: 'orange',
                    label: `${solarPanel.modelNumber}`

                })),
                ...houses.map(house => ({
                    ...house,
                    id: `house_${house.id}`,
                    type: 'house',
                    color: 'purple',
                    label: `${house.doorNumber}`
                }))
            ];


            vehicles.forEach(vehicle => {
                houses.forEach(house => {
                    house.authorizedVehicleList.forEach(vehicleRef => {
                        const vehicleId = vehicleRef?.id || vehicleRef;
                        const currentVehicle = vehicles.find(v => v.id === vehicleId);

                        if (currentVehicle) {
                            const relatedExperiences = experiences.filter(exp =>
                                exp.vehicle?.id === currentVehicle.id && exp.house?.id === house.id
                            );

                            const dist = haversineDistance(
                                Number(currentVehicle.latitude), Number(currentVehicle.longitude),
                                Number(house.latitude), Number(house.longitude)
                            );

                            links.push({
                                source: `vehicle_${currentVehicle.id}`,
                                target: `house_${house.id}`,
                                color: getLinkColor(relatedExperiences),
                                distance: dist.toFixed(2)
                            });
                        }
                    });
                });

                stations.forEach(station => {
                    station.connectorTypeList.forEach(connectorType => {
                        if (vehicle.connectorType.toLowerCase() === connectorType.toLowerCase()) {
                            const relatedExperiences = experiences.filter(exp =>
                                exp.vehicle?.id === vehicle.id && exp.chargingStation?.id === station.id
                            );

                            const dist = haversineDistance(
                                Number(vehicle.latitude), Number(vehicle.longitude),
                                Number(station.latitude), Number(station.longitude)
                            );

                            links.push({
                                source: `vehicle_${vehicle.id}`,
                                target: `station_${station.id}`,
                                color: getLinkColor(relatedExperiences),
                                distance: dist.toFixed(2)
                            });
                        }
                    });
                });
            });

            stations.forEach(station => {
                batteries
                    .filter(battery =>
                        station.minPowerRange >= battery.minPowerRange &&
                        station.maxPowerRange <= battery.maxPowerRange
                    )
                    .forEach(battery => {
                        const batteryToStationExperiences = experiences.filter(exp =>
                            exp.battery?.id === battery.id && exp.chargingStation?.id === station.id
                        );

                        const distBS = haversineDistance(
                            Number(battery.latitude), Number(battery.longitude),
                            Number(station.latitude), Number(station.longitude)
                        );

                        links.push({
                            source: `station_${station.id}`,
                            target: `battery_${battery.id}`,
                            color: getLinkColor(batteryToStationExperiences),
                            distance: distBS.toFixed(2)
                        });

                        solarPanels
                            .filter(solarPanel =>
                                battery.minVoltage >= solarPanel.minVoltage &&
                                battery.maxVoltage <= solarPanel.maxVoltage
                            )
                            .forEach(solarPanel => {
                                const relatedExperiences = experiences.filter(exp =>
                                    exp.battery?.id === battery.id && exp.solarPanel?.id === solarPanel.id
                                );

                                const distSP = haversineDistance(
                                    Number(battery.latitude), Number(battery.longitude),
                                    Number(solarPanel.latitude), Number(solarPanel.longitude)
                                );

                                links.push({
                                    source: `battery_${battery.id}`,
                                    target: `solarPanel_${solarPanel.id}`,
                                    color: getLinkColor(relatedExperiences),
                                    distance: distSP.toFixed(2)
                                });
                            });
                    });
            });

            houses.forEach(house => {
                house.solarPanelList.forEach(panelRef => {
                    const solarPanelId = panelRef?.id || panelRef;
                    const solarPanel = solarPanels.find(sp => sp.id === solarPanelId);

                    if (solarPanel) {
                        const relatedExperiences = experiences.filter(exp =>
                            exp.house?.id === house.id && exp.solarPanel?.id === solarPanel.id
                        );

                        const dist = haversineDistance(
                            Number(house.latitude), Number(house.longitude),
                            Number(solarPanel.latitude), Number(solarPanel.longitude)
                        );

                        links.push({
                            source: `house_${house.id}`,
                            target: `solarPanel_${solarPanel.id}`,
                            color: getLinkColor(relatedExperiences),
                            distance: dist.toFixed(2)
                        });
                    }
                });
            });
        }


        const filteredLinks = links.filter(link => {
            if (selectedFeedback.positive && selectedFeedback.negative) {
                return link.color === 'green' || link.color === 'red';
            } else if (selectedFeedback.positive) {
                return link.color === 'green';
            } else if (selectedFeedback.negative) {
                return link.color === 'red';
            } else {
                return true;
            }
        });

        const nodeIdsInLinks = new Set();
        filteredLinks.forEach(link => {
            nodeIdsInLinks.add(link.source);
            nodeIdsInLinks.add(link.target);
        });


        console.log(nodeIdsInLinks);

        const filteredNodes = nodes.filter(node => nodeIdsInLinks.has(node.id));

        graphRender(svg, filteredNodes, filteredLinks, width, height, onNodeClick, onLinkClick, reqBattery, reqVehicle);

        return () => svg.selectAll('*').remove();

    }, [stations, vehicles, experiences, selectedFeedback, onNodeClick, onLinkClick, dimensions, latestRequest]);
};

export default useForceGraph;

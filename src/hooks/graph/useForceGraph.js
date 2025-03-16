import { useEffect } from 'react';
import * as d3 from 'd3';
import { haversineDistance, getLinkColor, fetchSolarEnergyData } from '../../utils/graph/graphUtils';
import graphRender from '../../utils/graph/graphRender';

const useForceGraph = ({
    svgRef, dimensions, stations, vehicles, batteries, solarPanels,
    experiences, solarPanelEnergy, latestRequest, latestExperience,
    flagRequest, selectedFeedback, onNodeClick, onLinkClick
}) => {
    useEffect(() => {
        const { width, height } = dimensions;
        const svg = d3.select(svgRef.current)
            .attr('width', width)
            .attr('height', height);

        let nodes = [];
        let filteredStations = [];
        let filteredSolarPanels = [];

        let targetVehicle = null;
        let targetBattery = null;


        if (latestRequest) {
            if (flagRequest) {
                if (latestRequest.vehicle) {
                    targetVehicle = vehicles.find(vehicle => vehicle.id === Number(latestRequest.vehicle.id));
                } else if (latestRequest.battery) {
                    targetBattery = batteries.find(battery => battery.id === Number(latestRequest.battery.id));
                }
            } else {
                if (latestRequest.vehicle) {
                    targetVehicle = vehicles.find(vehicle => vehicle.id === Number(latestRequest.vehicle));
                } else if (latestRequest.battery) {
                    targetBattery = batteries.find(battery => battery.id === Number(latestRequest.battery));
                }
            }
        }


        fetchSolarEnergyData(solarPanels, latestRequest);

        let filteredVehicles = [];

        if (targetVehicle) {
            filteredStations = stations.filter(station => {
                const dist = haversineDistance(
                    Number(targetVehicle.latitude),
                    Number(targetVehicle.longitude),
                    Number(station.latitude),
                    Number(station.longitude)
                );
                return (dist <= latestRequest.distance && station.connectorType.toLowerCase() === targetVehicle.connectorType.toLowerCase());
            });

            filteredVehicles = vehicles.filter(vehicle => vehicle.id == Number(targetVehicle.id));

            // nodes for vehicles and stations
            nodes = [
                ...filteredStations.map(station => ({
                    ...station,
                    id: `station_${station.id}`,
                    type: 'station',
                    color: 'red',
                    label: `${station.locationType}`,
                    originalRadius: 10,
                })),
                {
                    ...targetVehicle,
                    id: `vehicle_${targetVehicle.id}`,
                    type: 'vehicle',
                    color: 'blue',
                    label: `${targetVehicle.brand} ${targetVehicle.model}`
                }
            ];

        } else if (targetBattery) {

            filteredSolarPanels = solarPanels.filter(solarPanel => {
                const dist = haversineDistance(
                    Number(targetBattery.latitude),
                    Number(targetBattery.longitude),
                    Number(solarPanel.latitude),
                    Number(solarPanel.longitude)
                );
                return (dist <= latestRequest.distance && targetBattery.minVoltage >= solarPanel.minVoltage && targetBattery.maxVoltage <= solarPanel.maxVoltage);
            });

            // nodes for batteries and solarPanels
            nodes = [
                ...filteredSolarPanels.map(solarPanel => {
                    const energyData = solarPanelEnergy.find(e => e.id === solarPanel.id);
                    const solarPercentage = `${energyData.energyPercentage}%`;

                    return {
                        ...solarPanel,
                        id: `solarPanel_${solarPanel.id}`,
                        type: 'solarPanel',
                        color: 'orange',
                        label: `${solarPanel.modelNumber} (${solarPercentage})`,
                        originalRadius: 10,
                    };
                }),
                {
                    ...targetBattery,
                    id: `battery_${targetBattery.id}`,
                    type: 'battery',
                    color: 'green',
                    label: `${targetBattery.modelNumber}`
                }
            ];
        } else {
            nodes = [
                ...stations.map(station => ({
                    ...station,
                    id: `station_${station.id}`,
                    type: 'station',
                    color: 'red',
                    label: `${station.locationType}`,
                    originalRadius: 10,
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
                ...solarPanels.map(solarPanel => {
                    const energyData = solarPanelEnergy.find(e => e.id === solarPanel.id);
                    const solarPercentage = energyData ? `${energyData.energyPercentage}%` : "N/A";

                    return {
                        ...solarPanel,
                        id: `solarPanel_${solarPanel.id}`,
                        type: 'solarPanel',
                        color: 'orange',
                        label: `${solarPanel.modelNumber} (${solarPercentage})`
                    };
                }),
            ];
        }

        let links = [];
        let relatedExperiences = [];
        let linkColor;


        if (targetVehicle != null) {
            filteredVehicles.forEach(vehicle => {
                filteredStations.forEach(station => {

                    if (vehicle.connectorType.toLowerCase() === station.connectorType.toLowerCase()) {
                        relatedExperiences = experiences.filter(exp =>
                            exp.vehicle?.id === vehicle.id && exp.chargingStation?.id === station.id
                        );

                        linkColor = getLinkColor(relatedExperiences);

                        // Calculate the distance
                        const dist = haversineDistance(
                            Number(vehicle.latitude),
                            Number(vehicle.longitude),
                            Number(station.latitude),
                            Number(station.longitude)
                        );

                        links.push({
                            source: `vehicle_${targetVehicle.id}`,
                            target: `station_${station.id}`,
                            color: linkColor,
                            distance: dist.toFixed(2)
                        });
                    }
                });
            });
        } else if (targetBattery != null) {
            batteries.forEach(battery => {
                solarPanels.forEach(solarPanel => {
                    if (battery.minVoltage >= solarPanel.minVoltage && battery.maxVoltage <= solarPanel.maxVoltage) {
                        relatedExperiences = experiences.filter(exp =>
                            exp.battery?.id === battery.id && exp.solarPanel?.id === solarPanel.id
                        );

                        linkColor = getLinkColor(relatedExperiences);

                        // Calculate the distance
                        const dist = haversineDistance(
                            Number(battery.latitude),
                            Number(battery.longitude),
                            Number(solarPanel.latitude),
                            Number(solarPanel.longitude)
                        );

                        links.push({
                            source: `battery_${targetBattery.id}`,
                            target: `solarPanel_${solarPanel.id}`,
                            color: linkColor,
                            distance: dist.toFixed(2)
                        });
                    }
                })
            })
        } else {
            vehicles.forEach(vehicle => {
                stations.forEach(station => {
                    if (vehicle.connectorType.toLowerCase() === station.connectorType.toLowerCase()) {
                        relatedExperiences = experiences.filter(exp =>
                            exp.vehicle?.id === vehicle.id && exp.chargingStation?.id === station.id
                        );

                        linkColor = getLinkColor(relatedExperiences);

                        // Calculate the distance
                        const dist = haversineDistance(
                            Number(vehicle.latitude),
                            Number(vehicle.longitude),
                            Number(station.latitude),
                            Number(station.longitude)
                        );

                        links.push({
                            source: `vehicle_${vehicle.id}`,
                            target: `station_${station.id}`,
                            color: linkColor,
                            distance: dist.toFixed(2) // Store distance with 2 decimal places
                        });
                    }

                    batteries.forEach(battery => {
                        if (station.minPowerRange >= battery.minPowerRange && station.maxPowerRange <= battery.maxPowerRange) {
                            relatedExperiences = experiences.filter(exp =>
                                exp.battery?.id === battery.id && exp.chargingStation?.id === station.id
                            );

                            linkColor = getLinkColor(relatedExperiences);

                            // Calculate the distance
                            const dist = haversineDistance(
                                Number(battery.latitude),
                                Number(battery.longitude),
                                Number(station.latitude),
                                Number(station.longitude)
                            );

                            links.push({
                                source: `station_${station.id}`,
                                target: `battery_${battery.id}`,
                                color: linkColor,
                                distance: dist.toFixed(2) // Store distance with 2 decimal places
                            });

                            solarPanels.forEach(solarPanel => {
                                if (battery.minVoltage >= solarPanel.minVoltage && battery.maxVoltage <= solarPanel.maxVoltage) {
                                    relatedExperiences = experiences.filter(exp =>
                                        exp.solarPanel?.id === solarPanel.id && exp.battery?.id === battery.id
                                    );

                                    linkColor = getLinkColor(relatedExperiences);

                                    // Calculate the distance
                                    const dist = haversineDistance(
                                        Number(solarPanel.latitude),
                                        Number(solarPanel.longitude),
                                        Number(battery.latitude),
                                        Number(battery.longitude)
                                    );

                                    links.push({
                                        source: `battery_${battery.id}`,
                                        target: `solarPanel_${solarPanel.id}`,
                                        color: linkColor,
                                        distance: dist.toFixed(2) // Store distance with 2 decimal places
                                    });
                                }
                            });
                        }
                    });
                });
            });
        }

        const filteredLinks = links.filter(link => {
            if (selectedFeedback.positive && selectedFeedback.negative) {
                return true;
            } else if (selectedFeedback.positive) {
                return link.color === 'green';
            } else if (selectedFeedback.negative) {
                return link.color === 'red';
            } else {
                return true;
            }
        });

        console.log(filteredLinks);

        graphRender(svg, nodes, filteredLinks, width, height, onNodeClick, onLinkClick);

        return () => svg.selectAll('*').remove();

    }, [stations, vehicles, experiences, selectedFeedback, onNodeClick, onLinkClick, dimensions, latestRequest, latestExperience, flagRequest]);
};

export default useForceGraph;

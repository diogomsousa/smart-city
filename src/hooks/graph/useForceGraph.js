import { useEffect, useState } from 'react';
import * as d3 from 'd3';
import { haversineDistance, getLinkColor } from '../../utils/graph/graphUtils';
import graphRender from '../../utils/graph/graphRender';
import { fetchSolarEnergyData } from '../../utils/graph/graphUtils';

const useForceGraph = ({
    svgRef, dimensions, stations, vehicles, batteries, solarPanels, houses,
    experiences, latestRequest,
    flagRequest, selectedFeedback, onNodeClick, onLinkClick
}) => {

    const [solarPanelEnergy, setSolarPanelEnergy] = useState([]);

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

        let nodes = [];

        let filteredVehicles = [];
        let filteredHouses = [];
        let filteredBatteries = [];
        let filteredStations = [];
        let filteredSolarPanels = [];

        //** NODES ** */
        if (targetVehicle) {
            filteredStations = stations.filter(station => {
                const dist = haversineDistance(
                    Number(targetVehicle.latitude),
                    Number(targetVehicle.longitude),
                    Number(station.latitude),
                    Number(station.longitude)
                );

                const connType = station.connectorTypeList;
                for (let index = 0; index < connType.length; index++) {
                    const element = connType[index];
                    return (dist <= latestRequest.distance && element.toLowerCase() === targetVehicle.connectorType.toLowerCase());

                }
            });


            houses.forEach(house => {
                const dist = haversineDistance(
                    Number(targetVehicle.latitude),
                    Number(targetVehicle.longitude),
                    Number(house.latitude),
                    Number(house.longitude)
                );
                if (house.authorizedVehicleList.length > 0) {
                    house.authorizedVehicleList.forEach(element => {
                        if (dist <= latestRequest.distance
                            && element.registration.toLowerCase() === targetVehicle.registration.toLowerCase()) {
                            filteredHouses.push(house);
                        }
                    });
                }
            });

            filteredVehicles = vehicles.filter(vehicle => vehicle.id == Number(targetVehicle.id));

            // nodes for vehicles and stations
            nodes = [
                ...filteredStations.map(station => ({
                    ...station,
                    id: `station_${station.id}`,
                    type: 'station',
                    color: 'red',
                    label: `${station.locationType}`
                })),
                ...filteredHouses.map(house => ({
                    ...house,
                    id: `house_${house.id}`,
                    type: 'house',
                    color: 'purple',
                    label: `${house.doorNumber}`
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

            filteredBatteries = batteries.filter(battery => battery.id == Number(targetBattery.id));

            // nodes for batteries and solarPanels
            nodes = [
                ...filteredSolarPanels.map(solarPanel => {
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
        }

        let links = [];
        let relatedExperiences = [];
        let linkColor;

        //** LINKS ** */
        if (targetVehicle != null) {
            filteredVehicles.forEach(vehicle => {
                filteredStations.forEach(station => {
                    station.connectorTypeList.forEach(connectorType => {
                        if (vehicle.connectorType.toLowerCase() === connectorType.toLowerCase()) {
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

                filteredHouses.forEach(house => {
                    house.authorizedVehicleList.forEach(vehicleRef => {
                        const vehicleId = vehicleRef?.id || vehicleRef;
                        const currentVehicle = filteredVehicles.find(v => v.id === vehicleId);

                        if (currentVehicle) {
                            relatedExperiences = experiences.filter(exp =>
                                exp.vehicle?.id === vehicle.id && exp.house?.id === house.id
                            );

                            linkColor = getLinkColor(relatedExperiences);

                            // Calculate the distance
                            const dist = haversineDistance(
                                Number(vehicle.latitude),
                                Number(vehicle.longitude),
                                Number(house.latitude),
                                Number(house.longitude)
                            );

                            links.push({
                                source: `vehicle_${vehicle.id}`,
                                target: `house_${house.id}`,
                                color: linkColor,
                                distance: dist.toFixed(2)
                            });
                        }
                    })
                });
            });
        } else if (targetBattery != null) {
            filteredBatteries.forEach(battery => {
                filteredSolarPanels.forEach(solarPanel => {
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
                return true;
            } else if (selectedFeedback.positive) {
                return link.color === 'green';
            } else if (selectedFeedback.negative) {
                return link.color === 'red';
            } else {
                return true;
            }
        });

        graphRender(svg, nodes, filteredLinks, width, height, onNodeClick, onLinkClick, targetBattery, targetVehicle);

        return () => svg.selectAll('*').remove();

    }, [stations, vehicles, experiences, selectedFeedback, onNodeClick, onLinkClick, dimensions, latestRequest, flagRequest]);
};

export default useForceGraph;

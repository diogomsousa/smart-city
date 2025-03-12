import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { fetchChargingStations } from '../../services/chargingStations';
import { fetchVehicles } from '../../services/vehicles';
import { fetchBatteries } from '../../services/batteries';
import { fetchSolarPanels, fetchSolarPanelEnergyPred } from '../../services/solarPanels';
import { fetchExperiences } from '../../services/experiences';

const ForceGraph = ({ zoomLevel, selectedFeedback, onNodeClick, onLinkClick, latestRequest, latestExperience, flagRequest }) => {
    const svgRef = useRef();

    const [stations, setStations] = useState([]);
    const [vehicles, setVehicles] = useState([]);
    const [batteries, setBatteries] = useState([]);
    const [solarPanels, setSolarPanels] = useState([]);
    const [experiences, setExperiences] = useState([]);
    const [solarPanelEnergy, setSolarPanelEnergy] = useState([]);

    const [dimensions, setDimensions] = useState({
        width: window.innerWidth * 0.8, // 80% of the window width
        height: window.innerHeight * 0.8 // 80% of the window height
    });

    function haversineDistance(lat1, lon1, lat2, lon2) {
        const R = 6371;
        const toRadians = (degrees) => degrees * (Math.PI / 180);
        const dLat = toRadians(lat2 - lat1);
        const dLon = toRadians(lon2 - lon1);
        const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c; // Distance in kilometers
    }

    function getLinkColor(relatedExperiences) {
        const positiveFeedbacks = relatedExperiences.filter(exp => exp.feedback === true).length;
        const negativeFeedbacks = relatedExperiences.filter(exp => exp.feedback === false).length;

        if (positiveFeedbacks > negativeFeedbacks) {
            return 'green';
        } else if (negativeFeedbacks > positiveFeedbacks) {
            return 'red';
        }
        return '#999'; // Default color 
    }

    const predictSolarEnergy = (currentTime, sunriseTime, sunsetTime) => {
        const sunrise = new Date(`1970-01-01T${sunriseTime}:00`).getTime();
        const sunset = new Date(`1970-01-01T${sunsetTime}:00`).getTime();
        const noon = sunrise + (sunset - sunrise) / 2; // Midday

        const current = new Date(`1970-01-01T${currentTime}:00`).getTime();

        let energyPercentage = 0;

        if (current < sunrise || current > sunset) {
            energyPercentage = 0; // Before sunrise or after sunset
        } else if (current <= noon) {
            energyPercentage = ((current - sunrise) / (noon - sunrise)) * 100;
        } else {
            energyPercentage = ((sunset - current) / (sunset - noon)) * 100;
        }

        return Math.round(energyPercentage);
    };

    const fetchSolarEnergyData = async () => {
        const currentTime = new Date().toLocaleTimeString("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
        });

        let updatedSolarPanelEnergy = [];

        for (let index = 0; index < solarPanels.length; index++) {
            const element = solarPanels[index];
            try {
                const solarPanelEnergyData = await fetchSolarPanelEnergyPred(element.latitude, element.longitude);

                const sunriseTimestamp = solarPanelEnergyData.sys.sunrise;
                const sunsetTimestamp = solarPanelEnergyData.sys.sunset;

                const sunriseTime = new Date(sunriseTimestamp * 1000).toLocaleTimeString("en-GB", {
                    hour: "2-digit",
                    minute: "2-digit",
                });

                const sunsetTime = new Date(sunsetTimestamp * 1000).toLocaleTimeString("en-GB", {
                    hour: "2-digit",
                    minute: "2-digit",
                });

                // const today = new Date().toDateString(); // Get today's date as a string
                // const requestDate = new Date(latestRequest.requestTime).toDateString(); // Convert requestTime to a date string
                // const solarDatePrev = requestDate === today ? latestRequest.requestTime : currentTime;

                //const solarDatePrev = latestRequest.requestTime != new Date() ? latestRequest.requestTime : currentTime;



                const energyPercentage = predictSolarEnergy(
                    latestRequest
                        ? new Date(latestRequest.requestTime).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
                        : currentTime,
                    sunriseTime,
                    sunsetTime
                );

                // Calculate energy prediction


                updatedSolarPanelEnergy.push({
                    id: element.id,
                    energyPercentage,
                });

            } catch (error) {
                console.error(`❌ Error fetching energy data for solar panel ${element.id}:`, error);
            }
        }

        setSolarPanelEnergy(updatedSolarPanelEnergy);
    };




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
                throw new Error(`Error loading data ${error.message}`);
            }
        };
        loadData();
    }, []);

    useEffect(() => {
        const handleResize = () => {
            setDimensions({
                width: window.innerWidth * 0.8,
                height: window.innerHeight * 0.8
            });
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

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

        fetchSolarEnergyData();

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
                    const solarPercentage = energyData ? `${energyData.energyPercentage}%` : "N/A";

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

        const simulation = d3.forceSimulation(nodes)
            .force('link', d3.forceLink(filteredLinks).id(d => d.id).distance(100))
            .force('charge', d3.forceManyBody().strength(-300))
            .force('center', d3.forceCenter(width / 2, height / 2))
            .force('collision', d3.forceCollide().radius(20));

        const link = svg.selectAll('.link')
            .data(filteredLinks)
            .enter()
            .append('line')
            .attr('class', 'link')
            .style('stroke', d => d.color)
            .style('stroke-opacity', 1)
            .style('stroke-width', 2.5)
            .style('vector-effect', 'non-scaling-stroke');


        const distanceLabel = svg.selectAll('.distance-label')
            .data(filteredLinks)
            .enter()
            .append('text')
            .attr('class', 'distance-label')
            .style('font-size', '10px')
            .text(d => `${d.distance} km`);


        link.on('click', (event, d) => {
            onLinkClick(d);
        });

        const node = svg.selectAll('.node')
            .data(nodes)
            .enter()
            .append('circle')
            .attr('class', 'node')
            .attr('r', d => d.type === 'station' ? d.originalRadius : 12)
            .style('fill', d => d.color)
            .call(d3.drag()
                .on('start', dragstarted)
                .on('drag', dragged)
                .on('end', dragended))
            .on('click', (event, d) => {
                onNodeClick(d);
            });

        node.append('title')
            .text(d => d.label);

        const label = svg.selectAll('.label')
            .data(nodes)
            .enter()
            .append('text')
            .attr('class', 'label')
            .attr('text-anchor', 'middle')
            .attr('dy', 25)
            .style('font-size', '11.5px')
            .text(d => d.label);

        // Update the positions of the labels during each tick of the simulation
        simulation.on('tick', () => {
            link
                .attr('x1', d => d.source.x)
                .attr('y1', d => d.source.y)
                .attr('x2', d => d.target.x)
                .attr('y2', d => d.target.y);

            node
                .attr('cx', d => d.x)
                .attr('cy', d => d.y);

            label
                .attr('x', d => d.x)
                .attr('y', d => d.y);

            // Update the positions of the distance labels
            distanceLabel
                .attr('x', d => (d.source.x + d.target.x) / 2)  // Midpoint of the link
                .attr('y', d => (d.source.y + d.target.y) / 2)  // Midpoint of the link
                .attr('dy', -10);  // Adjust vertical position of the label
        });

        function dragstarted(event, d) {
            if (!event.active) simulation.alphaTarget(0.3).restart();
            d.fx = d.x;
            d.fy = d.y;
        }

        function dragged(event, d) {
            d.fx = Math.max(10, Math.min(width - 10, event.x));
            d.fy = Math.max(10, Math.min(height - 10, event.y));
        }

        function dragended(event, d) {
            if (!event.active) simulation.alphaTarget(0);
            d.fx = null;
            d.fy = null;
        }

        return () => {
            svg.selectAll('*').remove();
        };
    }, [stations, vehicles, experiences, zoomLevel, selectedFeedback, onNodeClick, onLinkClick, dimensions, latestRequest, latestExperience, flagRequest]);

    return (
        <>
            <svg ref={svgRef}></svg>
        </>
    );
};

export default ForceGraph;
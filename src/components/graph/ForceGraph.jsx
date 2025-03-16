import React, { useRef } from 'react';
import useForceGraph from '../../hooks/graph/useForceGraph';
import useDataFetchGraph from '../../hooks/graph/useDataFetchGraph';
import useResizeHandler from '../../hooks/graph/useResizeHandler';  // Import resize handler

const ForceGraph = ({ selectedFeedback, onNodeClick, onLinkClick, latestRequest, latestExperience, flagRequest }) => {
    const svgRef = useRef();

    // Fetch data using the custom hook
    const { stations, vehicles, batteries, solarPanels, experiences, solarPanelEnergy } = useDataFetchGraph(latestRequest);

    // Get window dimensions from the resize handler hook
    const dimensions = useResizeHandler();


    console.log(selectedFeedback);
    // Call the custom hook for D3 graph logic
    useForceGraph({
        svgRef,
        dimensions,
        stations,
        vehicles,
        batteries,
        solarPanels,
        experiences,
        solarPanelEnergy,
        latestRequest,
        latestExperience,
        flagRequest,
        selectedFeedback,
        onNodeClick,
        onLinkClick
    });

    return <svg ref={svgRef}></svg>;
};

export default ForceGraph;
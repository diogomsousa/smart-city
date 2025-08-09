import React, { useRef, useState, useEffect } from 'react';
import useForceGraph from '../../hooks/graph/useForceGraph';
import useDataFetchGraph from '../../hooks/graph/useDataFetchGraph';
import useResizeHandler from '../../hooks/graph/useResizeHandler';


const ForceGraph = ({ selectedFeedback, onNodeClick, onLinkClick, latestRequest, flagRequest, refreshKey }) => {
    const svgRef = useRef();

    const { stations, vehicles, batteries, solarPanels, houses, experiences } = useDataFetchGraph(refreshKey, latestRequest);

    const dimensions = useResizeHandler();



    useForceGraph({
        svgRef,
        dimensions,
        stations,
        vehicles,
        batteries,
        solarPanels,
        houses,
        experiences,
        latestRequest,
        flagRequest,
        selectedFeedback,
        onNodeClick,
        onLinkClick
    });

    return <svg ref={svgRef}></svg>;
};

export default ForceGraph;

import * as d3 from 'd3';

const graphRender = (svg, nodes, filteredLinks, width, height, onNodeClick, onLinkClick, targetBattery, targetVehicle) => {
    //svg.selectAll('*').remove();  // Clear existing SVG elements before rendering

    const nodeIds = new Set(nodes.map(n => n.id));
    const cleanedLinks = filteredLinks.filter(link => {
        const sourceId = typeof link.source === 'object' ? link.source.id : link.source;
        const targetId = typeof link.target === 'object' ? link.target.id : link.target;
        return nodeIds.has(sourceId) && nodeIds.has(targetId);
    });

    // Initialize the D3 force simulation
    const simulation = d3.forceSimulation(nodes)
        .force('link', d3.forceLink(cleanedLinks).id(d => d.id).distance(100))
        .force('charge', d3.forceManyBody().strength(-300))
        .force('center', d3.forceCenter(width / 2, height / 2))
        .force('collision', d3.forceCollide().radius(20));

    // Create cleanedLinks (edges)
    const link = svg.selectAll('.link')
        .data(cleanedLinks)
        .enter()
        .append('line')
        .attr('class', 'link')
        .style('stroke', d => d.color)
        .style('stroke-width', 2.5);

    link.on('click', (event, d) => onLinkClick(d));

    // Create nodes
    const node = svg.selectAll('.node')
        .data(nodes)
        .enter()
        .append('circle')
        .attr('class', 'node')
        .attr('r', d => 10)
        .style('fill', d => d.color)
        .style('stroke', '#fff')        // stroke directly
        .style('stroke-width', 2)
        .call(d3.drag()
            .on('start', dragStarted)
            .on('drag', dragged)
            .on('end', dragEnded));

    node.on('click', (event, d) => onNodeClick(d));

    // Add labels to nodes
    const label = svg.selectAll('.label')
        .data(nodes)
        .enter()
        .append('text')
        .attr('class', 'label')
        .attr('text-anchor', 'middle')
        .attr('dy', 25)
        .style('font-size', '11.5px')
        .text(d => d.label);

    // Add distance labels to filteredLinks
    let distanceLabel;
    if (targetVehicle || targetBattery) {
        // console.log('Target battery: ', targetBattery);
        // console.log('Target vehicle: ', targetVehicle);
        // console.log('Filtered Links: ', filteredLinks);
        distanceLabel = svg.selectAll('.distance-label')
            .data(filteredLinks)
            .enter()
            .append('text')
            .attr('class', 'distance-label')
            .style('font-size', '10px')
            .text(d => `${d.distance} km`);
    }

    // Attach tooltips to nodes
    node.append('title')
        .text(d => d.label);

    // Update positions dynamically during simulation
    simulation.on('tick', () => {
        link.attr('x1', d => d.source.x)
            .attr('y1', d => d.source.y)
            .attr('x2', d => d.target.x)
            .attr('y2', d => d.target.y);

        node.attr('cx', d => d.x)
            .attr('cy', d => d.y);

        label.attr('x', d => d.x)
            .attr('y', d => d.y);

        if (distanceLabel) {
            distanceLabel
                .attr('x', d => {
                    if (!d.source || !d.target || isNaN(d.source.x) || isNaN(d.target.x)) return 0;
                    return (d.source.x + d.target.x) / 2;
                })
                .attr('y', d => {
                    if (!d.source || !d.target || isNaN(d.source.y) || isNaN(d.target.y)) return 0;
                    return (d.source.y + d.target.y) / 2;
                })
                .attr('dy', -10);
        }

    });

    // Drag event handlers
    function dragStarted(event, d) {
        if (!event.active) simulation.alphaTarget(0.3).restart();
        d.fx = d.x;
        d.fy = d.y;
    }

    function dragged(event, d) {
        d.fx = Math.max(10, Math.min(width - 10, event.x));
        d.fy = Math.max(10, Math.min(height - 10, event.y));
    }

    function dragEnded(event, d) {
        if (!event.active) simulation.alphaTarget(0);
        d.fx = null;
        d.fy = null;
    }
};

export default graphRender;

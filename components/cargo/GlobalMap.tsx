'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import * as topojson from 'topojson-client';

interface Route {
  id: string;
  origin: [number, number]; // [longitude, latitude]
  destination: [number, number];
  status: 'active' | 'delayed' | 'completed';
  flight: string;
}

const MOCK_ROUTES: Route[] = [
  { id: '1', origin: [-0.4543, 51.4700], destination: [-73.7781, 40.6413], status: 'active', flight: 'BA117' }, // LHR -> JFK
  { id: '2', origin: [8.5705, 50.0333], destination: [114.2088, 22.3080], status: 'active', flight: 'LH796' }, // FRA -> HKG
  { id: '3', origin: [55.3644, 25.2532], destination: [103.9915, 1.3644], status: 'delayed', flight: 'EK404' }, // DXB -> SIN
  { id: '4', origin: [-118.4085, 33.9416], destination: [139.7798, 35.5494], status: 'active', flight: 'JL061' }, // LAX -> HND
  { id: '5', origin: [-87.9045, 41.9742], destination: [4.7683, 52.3105], status: 'active', flight: 'KL612' }, // ORD -> AMS
];

export function GlobalMap() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [tooltip, setTooltip] = useState<{ x: number, y: number, text: string } | null>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = 1000;
    const height = 500;
    
    const svg = d3.select(svgRef.current)
      .attr('viewBox', `0 0 ${width} ${height}`)
      .style('background', 'transparent');

    svg.selectAll('*').remove(); // Clear previous render

    // Map projection
    const projection = d3.geoMercator()
      .scale(140)
      .translate([width / 2, height / 1.5]);

    const path = d3.geoPath().projection(projection);

    // Create a group for the map
    const g = svg.append('g');

    // Fetch world data
    d3.json('https://unpkg.com/world-atlas@2/countries-110m.json').then((worldData: any) => {
      const countries = topojson.feature(worldData, worldData.objects.countries) as any;

      // Draw countries
      g.selectAll('path.country')
        .data(countries.features)
        .enter()
        .append('path')
        .attr('class', 'country')
        .attr('d', path as any)
        .attr('fill', '#1e293b') // slate-800
        .attr('stroke', '#334155') // slate-700
        .attr('stroke-width', 0.5);

      // Draw routes
      const routesGroup = svg.append('g').attr('class', 'routes');

      MOCK_ROUTES.forEach(route => {
        const originPoint = projection(route.origin);
        const destPoint = projection(route.destination);

        if (!originPoint || !destPoint) return;

        // Draw curved line
        const dx = destPoint[0] - originPoint[0];
        const dy = destPoint[1] - originPoint[1];
        const dr = Math.sqrt(dx * dx + dy * dy) * 1.5; // Curve radius

        const routePath = routesGroup.append('path')
          .attr('d', `M${originPoint[0]},${originPoint[1]}A${dr},${dr} 0 0,1 ${destPoint[0]},${destPoint[1]}`)
          .attr('fill', 'none')
          .attr('stroke', route.status === 'delayed' ? '#ef4444' : '#3b82f6') // red-500 or blue-500
          .attr('stroke-width', 2)
          .attr('stroke-dasharray', '4,4')
          .style('opacity', 0.6);

        // Animate the path
        const totalLength = (routePath.node() as SVGPathElement).getTotalLength();
        routePath
          .attr('stroke-dasharray', `${totalLength} ${totalLength}`)
          .attr('stroke-dashoffset', totalLength)
          .transition()
          .duration(3000)
          .ease(d3.easeLinear)
          .attr('stroke-dashoffset', 0)
          .on('end', function repeat() {
            d3.select(this)
              .attr('stroke-dashoffset', totalLength)
              .transition()
              .duration(3000)
              .ease(d3.easeLinear)
              .attr('stroke-dashoffset', 0)
              .on('end', repeat);
          });

        // Draw origin and destination dots
        [originPoint, destPoint].forEach((point, i) => {
          routesGroup.append('circle')
            .attr('cx', point[0])
            .attr('cy', point[1])
            .attr('r', 4)
            .attr('fill', i === 0 ? '#10b981' : '#f59e0b') // emerald-500 for origin, amber-500 for dest
            .attr('stroke', '#0f172a')
            .attr('stroke-width', 2)
            .on('mouseenter', (event) => {
              setTooltip({
                x: event.pageX,
                y: event.pageY - 30,
                text: `${i === 0 ? 'Origin' : 'Destination'} - Flight ${route.flight}`
              });
            })
            .on('mouseleave', () => setTooltip(null));
        });
      });
    });

    // Zoom behavior
    const zoom = d3.zoom()
      .scaleExtent([1, 8])
      .on('zoom', (event) => {
        g.attr('transform', event.transform);
        svg.select('.routes').attr('transform', event.transform);
      });

    svg.call(zoom as any);

  }, []);

  return (
    <div className="relative w-full h-[500px] bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
      <div className="absolute top-4 left-4 z-10">
        <h3 className="text-white font-bold text-lg flex items-center">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse mr-2"></span>
          Live Global Network
        </h3>
        <p className="text-slate-400 text-xs mt-1">Real-time cargo tracking & AI routing</p>
      </div>
      
      <svg ref={svgRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
      
      {tooltip && (
        <div 
          className="fixed z-50 bg-slate-800 text-white text-xs px-3 py-1.5 rounded shadow-lg pointer-events-none border border-slate-700"
          style={{ left: tooltip.x, top: tooltip.y, transform: 'translate(-50%, -100%)' }}
        >
          {tooltip.text}
        </div>
      )}
      
      <div className="absolute bottom-4 right-4 flex gap-4 text-xs text-slate-400 bg-slate-900/80 backdrop-blur-sm px-4 py-2 rounded-full border border-slate-800">
        <div className="flex items-center"><span className="w-2 h-2 rounded-full bg-blue-500 mr-2"></span> Active Route</div>
        <div className="flex items-center"><span className="w-2 h-2 rounded-full bg-red-500 mr-2"></span> Delayed</div>
        <div className="flex items-center"><span className="w-2 h-2 rounded-full bg-emerald-500 mr-2"></span> Origin</div>
        <div className="flex items-center"><span className="w-2 h-2 rounded-full bg-amber-500 mr-2"></span> Destination</div>
      </div>
    </div>
  );
}

'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Info } from 'lucide-react';

type NodeType = 'box' | 'decision' | 'circle';
type NodeRole = 'forwarder' | 'airline' | 'handler' | 'exception' | 'start';

interface FlowNode {
  id: string;
  label: string;
  type: NodeType;
  x: number;
  y: number;
  role: NodeRole;
  description?: string;
}

interface FlowEdge {
  source: string;
  target: string;
  label?: string;
}

const nodes: FlowNode[] = [
  // Row 1
  { id: 'start', label: 'Start', type: 'circle', x: 50, y: 100, role: 'start' },
  { id: 'initiate', label: 'Initiate / modify\nshipment record', type: 'box', x: 200, y: 100, role: 'forwarder', description: 'Freight Forwarder creates or updates the shipment record in their system.' },
  { id: 'paper_dec', label: 'Paper doc?', type: 'decision', x: 350, y: 100, role: 'decision' as any },
  { id: 'eap', label: 'Insert SHC\n"EAP" ((X)FWB)', type: 'box', x: 500, y: 40, role: 'forwarder', description: 'E-freight with Accompanying Paper document.' },
  { id: 'eaw', label: 'Insert SHC\n"EAW" ((X)FWB)', type: 'box', x: 500, y: 160, role: 'forwarder', description: 'E-freight Without accompanying paper document.' },
  { id: 'secure_dec1', label: 'Secure?', type: 'decision', x: 650, y: 100, role: 'decision' as any },
  { id: 'ecsd', label: 'Insert e-CSD data\n(KC/RA number)', type: 'box', x: 800, y: 40, role: 'forwarder', description: 'Electronic Consignment Security Declaration.' },
  { id: 'consol_dec', label: 'Consol?', type: 'decision', x: 950, y: 100, role: 'decision' as any },
  { id: 'fwb_master', label: 'Send (X)FWB\n(Master AWB)', type: 'box', x: 1100, y: 40, role: 'forwarder' },
  { id: 'fhl', label: 'Send XFZB/FHL\n(House Waybill)', type: 'box', x: 1250, y: 40, role: 'forwarder' },
  { id: 'fwb_awb', label: 'Send (X)FWB\n(AWB data)', type: 'box', x: 1100, y: 160, role: 'forwarder' },
  { id: 'connector1', label: '1', type: 'circle', x: 1400, y: 100, role: 'start' },

  // Row 2
  { id: 'connector1_start', label: '1', type: 'circle', x: 50, y: 350, role: 'start' },
  { id: 'data_quality', label: 'Perform data\nquality check', type: 'box', x: 200, y: 350, role: 'airline', description: 'Airline validates the received FWB/FHL messages.' },
  { id: 'error_dec', label: 'Error?', type: 'decision', x: 350, y: 350, role: 'decision' as any },
  { id: 'fna', label: 'Notify error\n(XFNM/FNA)', type: 'box', x: 500, y: 450, role: 'airline' },
  { id: 'restart', label: 'Start', type: 'circle', x: 650, y: 450, role: 'start' },
  { id: 'fma', label: 'Acknowledge\n(XFNM/FMA)', type: 'box', x: 500, y: 350, role: 'airline' },
  { id: 'paper_req_dec', label: 'Paper req?', type: 'decision', x: 650, y: 350, role: 'decision' as any },
  { id: 'ecc', label: 'Insert SHC\n"ECC"', type: 'box', x: 800, y: 290, role: 'airline', description: 'Electronically Concluded Contract.' },
  { id: 'ecp1', label: 'Insert SHC\n"ECP"', type: 'box', x: 800, y: 410, role: 'airline', description: 'Electronically Concluded with Paper.' },
  { id: 'reception_checks', label: 'Goods reception\nchecks', type: 'box', x: 950, y: 350, role: 'handler' },
  { id: 'reception_ok_dec', label: 'Checks OK?', type: 'decision', x: 1100, y: 350, role: 'decision' as any },
  { id: 'reception_exc', label: 'Carrier exception\nprocedures', type: 'box', x: 1100, y: 450, role: 'exception' },
  { id: 'foh', label: 'Send FOH\nconfirmation', type: 'box', x: 1250, y: 350, role: 'airline', description: 'Freight On Hand message sent to forwarder.' },
  { id: 'warehouse_receipt', label: 'Issue Warehouse\nReceipt', type: 'box', x: 1400, y: 350, role: 'handler' },
  { id: 'connector2', label: '2', type: 'circle', x: 1550, y: 350, role: 'start' },

  // Row 3
  { id: 'connector2_start', label: '2', type: 'circle', x: 50, y: 600, role: 'start' },
  { id: 'acceptance_checks', label: 'Shipment\nacceptance checks', type: 'box', x: 200, y: 600, role: 'handler' },
  { id: 'secure_dec2', label: 'Secure?', type: 'decision', x: 350, y: 600, role: 'decision' as any },
  { id: 'screening', label: 'Perform\nscreening', type: 'box', x: 500, y: 700, role: 'handler' },
  { id: 'capture_security', label: 'Capture security\nstatus', type: 'box', x: 650, y: 600, role: 'handler' },
  { id: 'acceptance_ok_dec', label: 'Accept OK?', type: 'decision', x: 800, y: 600, role: 'decision' as any },
  { id: 'acceptance_exc', label: 'Carrier exception\nprocedures', type: 'box', x: 800, y: 700, role: 'exception' },
  { id: 'rcs', label: 'Send RCS\nconfirmation', type: 'box', x: 950, y: 600, role: 'airline', description: 'Ready for Carriage message.' },
  { id: 'cargo_receipt', label: 'Issue Cargo\nReceipt', type: 'box', x: 1100, y: 600, role: 'handler' },
  { id: 'ecp_dec2', label: 'SHC is ECP?', type: 'decision', x: 1250, y: 600, role: 'decision' as any },
  { id: 'print_awb', label: 'Print paper\ne-AWB', type: 'box', x: 1400, y: 500, role: 'handler' },
  { id: 'end', label: 'End', type: 'circle', x: 1550, y: 600, role: 'start' },
];

const edges: FlowEdge[] = [
  // Row 1
  { source: 'start', target: 'initiate' },
  { source: 'initiate', target: 'paper_dec' },
  { source: 'paper_dec', target: 'eap', label: 'YES' },
  { source: 'paper_dec', target: 'eaw', label: 'NO' },
  { source: 'eap', target: 'secure_dec1' },
  { source: 'eaw', target: 'secure_dec1' },
  { source: 'secure_dec1', target: 'ecsd', label: 'YES' },
  { source: 'secure_dec1', target: 'consol_dec', label: 'NO' },
  { source: 'ecsd', target: 'consol_dec' },
  { source: 'consol_dec', target: 'fwb_master', label: 'YES' },
  { source: 'fwb_master', target: 'fhl' },
  { source: 'fhl', target: 'connector1' },
  { source: 'consol_dec', target: 'fwb_awb', label: 'NO' },
  { source: 'fwb_awb', target: 'connector1' },

  // Row 2
  { source: 'connector1_start', target: 'data_quality' },
  { source: 'data_quality', target: 'error_dec' },
  { source: 'error_dec', target: 'fna', label: 'YES' },
  { source: 'fna', target: 'restart' },
  { source: 'error_dec', target: 'fma', label: 'NO' },
  { source: 'fma', target: 'paper_req_dec' },
  { source: 'paper_req_dec', target: 'ecc', label: 'NO' },
  { source: 'paper_req_dec', target: 'ecp1', label: 'YES' },
  { source: 'ecc', target: 'reception_checks' },
  { source: 'ecp1', target: 'reception_checks' },
  { source: 'reception_checks', target: 'reception_ok_dec' },
  { source: 'reception_ok_dec', target: 'reception_exc', label: 'NO' },
  { source: 'reception_ok_dec', target: 'foh', label: 'YES' },
  { source: 'foh', target: 'warehouse_receipt' },
  { source: 'warehouse_receipt', target: 'connector2' },

  // Row 3
  { source: 'connector2_start', target: 'acceptance_checks' },
  { source: 'acceptance_checks', target: 'secure_dec2' },
  { source: 'secure_dec2', target: 'screening', label: 'NO' },
  { source: 'screening', target: 'capture_security' },
  { source: 'secure_dec2', target: 'capture_security', label: 'YES' },
  { source: 'capture_security', target: 'acceptance_ok_dec' },
  { source: 'acceptance_ok_dec', target: 'acceptance_exc', label: 'NO' },
  { source: 'acceptance_ok_dec', target: 'rcs', label: 'YES' },
  { source: 'rcs', target: 'cargo_receipt' },
  { source: 'cargo_receipt', target: 'ecp_dec2' },
  { source: 'ecp_dec2', target: 'print_awb', label: 'YES' },
  { source: 'print_awb', target: 'end' },
  { source: 'ecp_dec2', target: 'end', label: 'NO' },
];

export function EAWBFlowchart({ currentStatus = 'PENDING' }: { currentStatus?: string }) {
  const [activeNode, setActiveNode] = useState<string | null>('initiate');
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Map booking status to a node
  useEffect(() => {
    switch (currentStatus) {
      case 'DRAFT': setActiveNode('initiate'); break;
      case 'PENDING_AIRLINE': setActiveNode('fwb_awb'); break;
      case 'CONFIRMED': setActiveNode('fma'); break;
      case 'REJECTED': setActiveNode('fna'); break;
      case 'ARRIVED': setActiveNode('rcs'); break;
      case 'DELIVERED': setActiveNode('end'); break;
      default: setActiveNode('initiate');
    }
  }, [currentStatus]);

  // Find path from start to active node
  const activePath = useMemo(() => {
    if (!activeNode) return new Set<string>();
    
    const path = new Set<string>();
    const queue = [['start']];
    const visited = new Set(['start']);
    
    // Simple BFS to find a path
    while (queue.length > 0) {
      const currentPath = queue.shift()!;
      const lastNode = currentPath[currentPath.length - 1];
      
      if (lastNode === activeNode) {
        currentPath.forEach(n => path.add(n));
        
        // Also add edges
        for (let i = 0; i < currentPath.length - 1; i++) {
          path.add(`${currentPath[i]}-${currentPath[i+1]}`);
        }
        
        // Handle row connectors
        if (path.has('connector1')) path.add('connector1_start');
        if (path.has('connector2')) path.add('connector2_start');
        
        return path;
      }
      
      const neighbors = edges.filter(e => e.source === lastNode).map(e => e.target);
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push([...currentPath, neighbor]);
        }
      }
    }
    
    return path;
  }, [activeNode]);

  const getNodeColor = (role: NodeRole | 'decision', isActive: boolean) => {
    if (isActive) return { fill: '#3b82f6', stroke: '#2563eb', text: '#ffffff' }; // Active blue
    
    switch (role) {
      case 'forwarder': return { fill: '#ffffff', stroke: '#94a3b8', text: '#334155' };
      case 'airline': return { fill: '#e0f2fe', stroke: '#7dd3fc', text: '#0369a1' };
      case 'handler': return { fill: '#f1f5f9', stroke: '#cbd5e1', text: '#475569' };
      case 'exception': return { fill: '#fef08a', stroke: '#eab308', text: '#854d0e' };
      case 'start': return { fill: '#1e293b', stroke: '#0f172a', text: '#ffffff' };
      case 'decision': return { fill: '#ffffff', stroke: '#3b82f6', text: '#1e40af' };
      default: return { fill: '#ffffff', stroke: '#cbd5e1', text: '#334155' };
    }
  };

  const generatePath = (source: FlowNode, target: FlowNode) => {
    const sx = source.type === 'box' ? source.x + 60 : source.type === 'decision' ? source.x + 25 : source.x + 20;
    const tx = target.type === 'box' ? target.x - 60 : target.type === 'decision' ? target.x - 25 : target.x - 20;
    const sy = source.y;
    const ty = target.y;

    if (sy === ty) {
      return `M ${sx} ${sy} L ${tx} ${ty}`;
    }
    
    const midX = sx + 20;
    return `M ${sx} ${sy} L ${midX} ${sy} L ${midX} ${ty} L ${tx} ${ty}`;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
      <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
        <div>
          <h3 className="text-lg font-bold text-slate-800">e-AWB Activities Summary</h3>
          <p className="text-sm text-slate-500">Interactive state diagram of the booking lifecycle</p>
        </div>
        <div className="flex space-x-4 text-xs font-medium">
          <div className="flex items-center"><div className="w-3 h-3 border border-slate-300 bg-white mr-1.5 rounded-sm"></div> Freight Forwarder</div>
          <div className="flex items-center"><div className="w-3 h-3 border border-sky-300 bg-sky-100 mr-1.5 rounded-sm"></div> Airline</div>
          <div className="flex items-center"><div className="w-3 h-3 border border-slate-300 bg-slate-100 mr-1.5 rounded-sm"></div> Ground Handler</div>
          <div className="flex items-center"><div className="w-3 h-3 border border-yellow-400 bg-yellow-200 mr-1.5 rounded-sm"></div> Exception</div>
        </div>
      </div>

      <div className="relative w-full overflow-x-auto overflow-y-hidden bg-slate-50/50 p-6 cursor-grab active:cursor-grabbing" style={{ minHeight: '800px' }}>
        <svg width="1650" height="800" className="absolute top-6 left-6">
          <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#94a3b8" />
            </marker>
            <marker id="arrowhead-active" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#3b82f6" />
            </marker>
          </defs>

          {/* Edges */}
          {edges.map((edge, i) => {
            const sourceNode = nodes.find(n => n.id === edge.source)!;
            const targetNode = nodes.find(n => n.id === edge.target)!;
            const edgeId = `${edge.source}-${edge.target}`;
            const isActive = activePath.has(edgeId);
            const pathData = generatePath(sourceNode, targetNode);

            return (
              <g key={i}>
                <motion.path
                  d={pathData}
                  fill="none"
                  stroke={isActive ? "#3b82f6" : "#cbd5e1"}
                  strokeWidth={isActive ? 3 : 2}
                  markerEnd={`url(#${isActive ? 'arrowhead-active' : 'arrowhead'})`}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: isActive ? 0.2 : 0 }}
                />
                {edge.label && (
                  <text
                    x={sourceNode.x + 30}
                    y={sourceNode.y + (targetNode.y > sourceNode.y ? 15 : targetNode.y < sourceNode.y ? -10 : -10)}
                    fontSize="10"
                    fontWeight="bold"
                    fill={isActive ? "#2563eb" : "#64748b"}
                    className="select-none"
                  >
                    {edge.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {nodes.map((node) => {
            const isActive = activePath.has(node.id) || activeNode === node.id;
            const isHovered = hoveredNode === node.id;
            const colors = getNodeColor(node.role, isActive);

            return (
              <g 
                key={node.id} 
                transform={`translate(${node.x}, ${node.y})`}
                onClick={() => setActiveNode(node.id)}
                onMouseEnter={() => setHoveredNode(node.id)}
                onMouseLeave={() => setHoveredNode(null)}
                className="cursor-pointer"
              >
                {node.type === 'circle' && (
                  <motion.circle
                    r="20"
                    fill={colors.fill}
                    stroke={colors.stroke}
                    strokeWidth="2"
                    whileHover={{ scale: 1.1 }}
                  />
                )}
                
                {node.type === 'box' && (
                  <motion.rect
                    x="-60"
                    y="-30"
                    width="120"
                    height="60"
                    rx="6"
                    fill={colors.fill}
                    stroke={colors.stroke}
                    strokeWidth={isActive ? 3 : 2}
                    whileHover={{ scale: 1.05 }}
                    className="shadow-sm"
                  />
                )}

                {node.type === 'decision' && (
                  <motion.polygon
                    points="0,-25 25,0 0,25 -25,0"
                    fill={colors.fill}
                    stroke={colors.stroke}
                    strokeWidth={isActive ? 3 : 2}
                    whileHover={{ scale: 1.1 }}
                  />
                )}

                {/* Text for Box and Circle */}
                {node.type !== 'decision' && (
                  <text
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill={colors.text}
                    fontSize={node.type === 'circle' ? "14" : "10"}
                    fontWeight={isActive || node.type === 'circle' ? "bold" : "normal"}
                    className="select-none pointer-events-none"
                  >
                    {node.label.split('\n').map((line, i, arr) => (
                      <tspan x="0" dy={i === 0 ? `-${(arr.length - 1) * 6}` : "12"} key={i}>
                        {line}
                      </tspan>
                    ))}
                  </text>
                )}

                {/* Text for Decision (placed above) */}
                {node.type === 'decision' && (
                  <text
                    x="0"
                    y="-35"
                    textAnchor="middle"
                    fill={isActive ? "#1e40af" : "#475569"}
                    fontSize="10"
                    fontWeight="bold"
                    className="select-none pointer-events-none"
                  >
                    {node.label.split('\n').map((line, i, arr) => (
                      <tspan x="0" dy={i === 0 ? `-${(arr.length - 1) * 10}` : "10"} key={i}>
                        {line}
                      </tspan>
                    ))}
                  </text>
                )}

                {/* Info Icon for nodes with description */}
                {node.description && isHovered && (
                  <g transform="translate(45, -20)">
                    <circle r="8" fill="#3b82f6" />
                    <text textAnchor="middle" dominantBaseline="middle" fill="white" fontSize="10" fontWeight="bold">i</text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>

        {/* Floating Info Panel */}
        <AnimatePresence>
          {hoveredNode && nodes.find(n => n.id === hoveredNode)?.description && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bottom-6 right-6 bg-slate-900 text-white p-4 rounded-xl shadow-xl max-w-xs z-10 pointer-events-none"
            >
              <div className="flex items-start">
                <Info className="w-5 h-5 text-blue-400 mr-3 shrink-0" />
                <div>
                  <h4 className="font-bold text-sm mb-1">{nodes.find(n => n.id === hoveredNode)?.label.replace(/\n/g, ' ')}</h4>
                  <p className="text-xs text-slate-300">{nodes.find(n => n.id === hoveredNode)?.description}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

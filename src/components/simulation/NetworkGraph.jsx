import { useEffect, useRef } from 'react'
import * as d3 from 'd3'

const NetworkGraph = ({ simulationState }) => {
  const svgRef = useRef()

  useEffect(() => {
    if (!svgRef.current) return

    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()

    const width = 300
    const height = 250
    
    svg.attr('width', width).attr('height', height)
    
    const nodes = [
      { id: 'Internet', group: 1, x: width * 0.1, y: height * 0.5 },
      { id: 'DMZ', group: 2, x: width * 0.3, y: height * 0.3 },
      { id: 'Web Server', group: 2, x: width * 0.3, y: height * 0.7 },
      { id: 'Firewall', group: 3, x: width * 0.5, y: height * 0.5 },
      { id: 'Internal Net', group: 4, x: width * 0.7, y: height * 0.3 },
      { id: 'Database', group: 5, x: width * 0.9, y: height * 0.7 }
    ]
    
    const links = [
      { source: 'Internet', target: 'DMZ' },
      { source: 'Internet', target: 'Web Server' },
      { source: 'DMZ', target: 'Firewall' },
      { source: 'Web Server', target: 'Firewall' },
      { source: 'Firewall', target: 'Internal Net' },
      { source: 'Internal Net', target: 'Database' }
    ]
    
    const link = svg.append('g')
      .selectAll('line')
      .data(links)
      .enter().append('line')
      .attr('class', 'link stroke-gray-500 stroke-1')
      .attr('x1', d => nodes.find(n => n.id === d.source).x)
      .attr('y1', d => nodes.find(n => n.id === d.source).y)
      .attr('x2', d => nodes.find(n => n.id === d.target).x)
      .attr('y2', d => nodes.find(n => n.id === d.target).y)
    
    const node = svg.append('g')
      .selectAll('circle')
      .data(nodes)
      .enter().append('circle')
      .attr('class', 'node fill-cyan-400 stroke-gray-100 stroke-2')
      .attr('r', 8)
      .attr('cx', d => d.x)
      .attr('cy', d => d.y)
    
    const labels = svg.append('g')
      .selectAll('text')
      .data(nodes)
      .enter().append('text')
      .text(d => d.id)
      .attr('x', d => d.x)
      .attr('y', d => d.y - 15)
      .attr('text-anchor', 'middle')
      .attr('class', 'fill-gray-100 text-[10px]')

  }, [simulationState])

  return (
    <div className="network-graph w-full h-full relative">
      <svg ref={svgRef} className="w-full h-full"></svg>
    </div>
  )
}

export default NetworkGraph
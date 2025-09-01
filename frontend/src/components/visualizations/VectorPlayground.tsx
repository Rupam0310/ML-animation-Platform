import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { RotateCcw, Play, Pause, Info } from 'lucide-react';

interface Vector {
  x: number;
  y: number;
  color: string;
  label: string;
}

interface VectorPlaygroundProps {
  onComplete?: () => void;
}

export function VectorPlayground({ onComplete }: VectorPlaygroundProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [vectors, setVectors] = useState<Vector[]>([
    { x: 3, y: 2, color: '#3b82f6', label: 'Vector A' },
    { x: 1, y: 4, color: '#ef4444', label: 'Vector B' }
  ]);
  const [showSum, setShowSum] = useState(false);
  const [showDotProduct, setShowDotProduct] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const width = 600;
  const height = 400;
  const margin = { top: 20, right: 20, bottom: 40, left: 40 };
  const chartWidth = width - margin.left - margin.right;
  const chartHeight = height - margin.top - margin.bottom;

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    // Create scales
    const xScale = d3.scaleLinear()
      .domain([-6, 6])
      .range([0, chartWidth]);

    const yScale = d3.scaleLinear()
      .domain([-6, 6])
      .range([chartHeight, 0]);

    // Create main group
    const g = svg.append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // Add grid
    const gridLines = g.append("g").attr("class", "grid");
    
    // Vertical grid lines
    gridLines.selectAll(".vertical-grid")
      .data(xScale.ticks())
      .enter()
      .append("line")
      .attr("class", "grid-line")
      .attr("x1", d => xScale(d))
      .attr("x2", d => xScale(d))
      .attr("y1", 0)
      .attr("y2", chartHeight)
      .attr("stroke", "#e5e7eb")
      .attr("stroke-width", 1);

    // Horizontal grid lines
    gridLines.selectAll(".horizontal-grid")
      .data(yScale.ticks())
      .enter()
      .append("line")
      .attr("class", "grid-line")
      .attr("x1", 0)
      .attr("x2", chartWidth)
      .attr("y1", d => yScale(d))
      .attr("y2", d => yScale(d))
      .attr("stroke", "#e5e7eb")
      .attr("stroke-width", 1);

    // Add axes
    const xAxis = d3.axisBottom(xScale);
    const yAxis = d3.axisLeft(yScale);

    g.append("g")
      .attr("transform", `translate(0,${chartHeight})`)
      .call(xAxis);

    g.append("g")
      .call(yAxis);

    // Add axis labels
    g.append("text")
      .attr("class", "axis-label")
      .attr("text-anchor", "middle")
      .attr("x", chartWidth / 2)
      .attr("y", chartHeight + 35)
      .text("X");

    g.append("text")
      .attr("class", "axis-label")
      .attr("text-anchor", "middle")
      .attr("transform", "rotate(-90)")
      .attr("x", -chartHeight / 2)
      .attr("y", -25)
      .text("Y");

    // Draw vectors
    const vectorGroup = g.append("g").attr("class", "vectors");

    vectors.forEach((vector, index) => {
      const arrow = vectorGroup.append("g")
        .attr("class", `vector-${index}`);

      // Vector line
      arrow.append("line")
        .attr("x1", xScale(0))
        .attr("y1", yScale(0))
        .attr("x2", xScale(vector.x))
        .attr("y2", yScale(vector.y))
        .attr("stroke", vector.color)
        .attr("stroke-width", 3)
        .attr("marker-end", "url(#arrowhead-" + index + ")");

      // Arrowhead marker
      svg.append("defs")
        .append("marker")
        .attr("id", "arrowhead-" + index)
        .attr("viewBox", "0 -5 10 10")
        .attr("refX", 8)
        .attr("refY", 0)
        .attr("markerWidth", 6)
        .attr("markerHeight", 6)
        .attr("orient", "auto")
        .append("path")
        .attr("d", "M0,-5L10,0L0,5")
        .attr("fill", vector.color);

      // Vector label
      arrow.append("text")
        .attr("x", xScale(vector.x) + 10)
        .attr("y", yScale(vector.y) - 10)
        .attr("fill", vector.color)
        .attr("font-weight", "bold")
        .attr("font-size", "14px")
        .text(`${vector.label} (${vector.x}, ${vector.y})`);

      // Draggable endpoint
      arrow.append("circle")
        .attr("cx", xScale(vector.x))
        .attr("cy", yScale(vector.y))
        .attr("r", 8)
        .attr("fill", vector.color)
        .attr("stroke", "white")
        .attr("stroke-width", 2)
        .attr("cursor", "move")
        .call(d3.drag<SVGCircleElement, unknown>()
          .on("drag", function(event) {
            const newX = Math.round(xScale.invert(event.x) * 10) / 10;
            const newY = Math.round(yScale.invert(event.y) * 10) / 10;
            
            const newVectors = [...vectors];
            newVectors[index] = { ...vector, x: newX, y: newY };
            setVectors(newVectors);
          })
        );
    });

    // Draw vector sum if enabled
    if (showSum) {
      const sumVector = {
        x: vectors[0].x + vectors[1].x,
        y: vectors[0].y + vectors[1].y
      };

      vectorGroup.append("line")
        .attr("x1", xScale(0))
        .attr("y1", yScale(0))
        .attr("x2", xScale(sumVector.x))
        .attr("y2", yScale(sumVector.y))
        .attr("stroke", "#10b981")
        .attr("stroke-width", 4)
        .attr("stroke-dasharray", "5,5")
        .attr("marker-end", "url(#arrowhead-sum)");

      svg.select("defs")
        .append("marker")
        .attr("id", "arrowhead-sum")
        .attr("viewBox", "0 -5 10 10")
        .attr("refX", 8)
        .attr("refY", 0)
        .attr("markerWidth", 6)
        .attr("markerHeight", 6)
        .attr("orient", "auto")
        .append("path")
        .attr("d", "M0,-5L10,0L0,5")
        .attr("fill", "#10b981");

      vectorGroup.append("text")
        .attr("x", xScale(sumVector.x) + 10)
        .attr("y", yScale(sumVector.y) + 20)
        .attr("fill", "#10b981")
        .attr("font-weight", "bold")
        .attr("font-size", "14px")
        .text(`A + B = (${sumVector.x.toFixed(1)}, ${sumVector.y.toFixed(1)})`);
    }

  }, [vectors, showSum, showDotProduct]);

  const calculateDotProduct = () => {
    return vectors[0].x * vectors[1].x + vectors[0].y * vectors[1].y;
  };

  const calculateMagnitude = (vector: Vector) => {
    return Math.sqrt(vector.x * vector.x + vector.y * vector.y);
  };

  const calculateAngle = () => {
    const dotProd = calculateDotProduct();
    const magA = calculateMagnitude(vectors[0]);
    const magB = calculateMagnitude(vectors[1]);
    const cosAngle = dotProd / (magA * magB);
    return Math.acos(Math.max(-1, Math.min(1, cosAngle))) * (180 / Math.PI);
  };

  const resetVectors = () => {
    setVectors([
      { x: 3, y: 2, color: '#3b82f6', label: 'Vector A' },
      { x: 1, y: 4, color: '#ef4444', label: 'Vector B' }
    ]);
    setShowSum(false);
    setShowDotProduct(false);
  };

  const animateVectorAddition = () => {
    setIsAnimating(true);
    // Animation sequence: show vectors → show parallelogram → show sum
    setTimeout(() => setShowSum(true), 500);
    setTimeout(() => {
      setIsAnimating(false);
      if (onComplete) onComplete();
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div className="ml-card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Interactive Vector Operations
        </h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Visualization */}
          <div className="viz-container">
            <svg ref={svgRef} width={width} height={height}></svg>
          </div>

          {/* Controls and Information */}
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">Vector Information</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-blue-600">Vector A:</span>
                  <span className="font-mono">({vectors[0].x.toFixed(1)}, {vectors[0].y.toFixed(1)})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-red-600">Vector B:</span>
                  <span className="font-mono">({vectors[1].x.toFixed(1)}, {vectors[1].y.toFixed(1)})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-green-600">A + B:</span>
                  <span className="font-mono">
                    ({(vectors[0].x + vectors[1].x).toFixed(1)}, {(vectors[0].y + vectors[1].y).toFixed(1)})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-purple-600">A · B:</span>
                  <span className="font-mono">{calculateDotProduct().toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Angle:</span>
                  <span className="font-mono">{calculateAngle().toFixed(1)}°</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => setShowSum(!showSum)}
                className="w-full ml-button-primary flex items-center justify-center space-x-2"
              >
                <Play className="h-4 w-4" />
                <span>{showSum ? 'Hide' : 'Show'} Vector Addition</span>
              </button>

              <button
                onClick={() => setShowDotProduct(!showDotProduct)}
                className="w-full ml-button-secondary flex items-center justify-center space-x-2"
              >
                <Info className="h-4 w-4" />
                <span>{showDotProduct ? 'Hide' : 'Show'} Dot Product Info</span>
              </button>

              <button
                onClick={animateVectorAddition}
                disabled={isAnimating}
                className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md font-medium transition-colors disabled:opacity-50"
              >
                {isAnimating ? (
                  <>
                    <div className="loading-spinner mr-2"></div>
                    Animating...
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 mr-2" />
                    Animate Addition
                  </>
                )}
              </button>

              <button
                onClick={resetVectors}
                className="w-full bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md font-medium transition-colors flex items-center justify-center space-x-2"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Reset</span>
              </button>
            </div>

            {showDotProduct && (
              <div className="bg-purple-50 border border-purple-200 p-4 rounded-lg">
                <h5 className="font-medium text-purple-900 mb-2">Dot Product Explanation</h5>
                <p className="text-sm text-purple-800 mb-2">
                  The dot product A · B = {calculateDotProduct().toFixed(2)} measures how much vectors point in the same direction.
                </p>
                <div className="text-xs text-purple-700">
                  <p>• Positive: vectors point in similar directions</p>
                  <p>• Zero: vectors are perpendicular</p>
                  <p>• Negative: vectors point in opposite directions</p>
                </div>
              </div>
            )}

            <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
              <h5 className="font-medium text-blue-900 mb-2">🎯 Challenge</h5>
              <p className="text-sm text-blue-800">
                Try to make the vectors perpendicular (dot product = 0) by dragging the endpoints!
              </p>
              {Math.abs(calculateDotProduct()) < 0.1 && (
                <div className="mt-2 text-green-600 font-medium text-sm">
                  🎉 Great job! The vectors are now perpendicular!
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">📚 Learning Objectives</h4>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>• Understand vector addition geometrically</li>
            <li>• Learn about dot products and their geometric meaning</li>
            <li>• Explore the relationship between vectors and angles</li>
            <li>• Practice manipulating vectors interactively</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

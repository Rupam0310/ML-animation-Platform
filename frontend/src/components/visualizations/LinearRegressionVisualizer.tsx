import React, { useState, useEffect, useRef } from 'react';
import Plot from 'react-plotly.js';
import { Play, Pause, RotateCcw, Plus, Minus, Zap, BarChart3 } from 'lucide-react';
import axios from 'axios';

interface DataPoint {
  x: number;
  y: number;
}

interface LinearRegressionVisualizerProps {
  onComplete?: () => void;
}

export function LinearRegressionVisualizer({ onComplete }: LinearRegressionVisualizerProps) {
  const [dataPoints, setDataPoints] = useState<DataPoint[]>([
    { x: 1, y: 2.1 }, { x: 2, y: 3.9 }, { x: 3, y: 6.2 }, { x: 4, y: 7.8 },
    { x: 5, y: 10.1 }, { x: 6, y: 11.9 }, { x: 7, y: 14.2 }, { x: 8, y: 15.8 }
  ]);
  const [slope, setSlope] = useState(2);
  const [intercept, setIntercept] = useState(0);
  const [isTraining, setIsTraining] = useState(false);
  const [epoch, setEpoch] = useState(0);
  const [loss, setLoss] = useState(0);
  const [learningRate, setLearningRate] = useState(0.01);
  const [maxEpochs, setMaxEpochs] = useState(100);
  const [showLossCurve, setShowLossCurve] = useState(false);
  const [lossHistory, setLossHistory] = useState<number[]>([]);

  const plotRef = useRef<any>(null);

  // Calculate predictions and loss
  const calculatePredictions = (m: number, b: number) => {
    return dataPoints.map(point => m * point.x + b);
  };

  const calculateLoss = (m: number, b: number) => {
    const predictions = calculatePredictions(m, b);
    const mse = dataPoints.reduce((sum, point, i) => {
      const error = point.y - predictions[i];
      return sum + error * error;
    }, 0) / dataPoints.length;
    return mse;
  };

  // Gradient descent step
  const gradientDescentStep = (m: number, b: number, lr: number) => {
    const n = dataPoints.length;
    let slopeGradient = 0;
    let interceptGradient = 0;

    dataPoints.forEach(point => {
      const prediction = m * point.x + b;
      const error = prediction - point.y;
      slopeGradient += (2 * error * point.x) / n;
      interceptGradient += (2 * error) / n;
    });

    return {
      newSlope: m - lr * slopeGradient,
      newIntercept: b - lr * interceptGradient
    };
  };

  // Animate gradient descent
  const animateGradientDescent = async () => {
    setIsTraining(true);
    setLossHistory([]);
    let currentSlope = Math.random() * 4 - 2; // Random starting point
    let currentIntercept = Math.random() * 4 - 2;
    
    const history: number[] = [];

    for (let i = 0; i < maxEpochs; i++) {
      const currentLoss = calculateLoss(currentSlope, currentIntercept);
      history.push(currentLoss);
      
      setSlope(currentSlope);
      setIntercept(currentIntercept);
      setLoss(currentLoss);
      setEpoch(i + 1);
      setLossHistory([...history]);

      // Gradient descent step
      const { newSlope, newIntercept } = gradientDescentStep(currentSlope, currentIntercept, learningRate);
      currentSlope = newSlope;
      currentIntercept = newIntercept;

      // Add delay for animation
      await new Promise(resolve => setTimeout(resolve, 50));

      // Stop if converged
      if (i > 10 && Math.abs(history[i] - history[i-1]) < 0.001) {
        break;
      }
    }

    setIsTraining(false);
    if (onComplete) onComplete();
  };

  // Add/remove data points by clicking
  const handlePlotClick = (event: any) => {
    if (isTraining) return;
    
    if (event.points && event.points.length > 0) {
      const clickedPoint = event.points[0];
      const newPoint = { x: clickedPoint.x, y: clickedPoint.y };
      setDataPoints(prev => [...prev, newPoint]);
    }
  };

  // Calculate current loss
  useEffect(() => {
    const currentLoss = calculateLoss(slope, intercept);
    setLoss(currentLoss);
  }, [slope, intercept, dataPoints]);

  // Prepare plot data
  const predictions = calculatePredictions(slope, intercept);
  const xRange = [Math.min(...dataPoints.map(p => p.x)) - 1, Math.max(...dataPoints.map(p => p.x)) + 1];
  const lineX = [xRange[0], xRange[1]];
  const lineY = lineX.map(x => slope * x + intercept);

  const plotData = [
    {
      x: dataPoints.map(p => p.x),
      y: dataPoints.map(p => p.y),
      mode: 'markers' as const,
      type: 'scatter' as const,
      name: 'Data Points',
      marker: {
        size: 10,
        color: 'blue',
        line: { width: 2, color: 'darkblue' }
      }
    },
    {
      x: lineX,
      y: lineY,
      mode: 'lines' as const,
      type: 'scatter' as const,
      name: 'Regression Line',
      line: { color: 'red', width: 3 }
    }
  ];

  const plotLayout = {
    title: { text: 'Linear Regression Visualization' },
    xaxis: { title: { text: 'X' } },
    yaxis: { title: { text: 'Y' } },
    showlegend: true,
    height: 400,
    margin: { t: 50, r: 50, b: 50, l: 50 }
  };

  // Loss curve data
  const lossCurveData = showLossCurve && lossHistory.length > 0 ? [{
    x: lossHistory.map((_, i) => i + 1),
    y: lossHistory,
    mode: 'lines' as const,
    type: 'scatter' as const,
    name: 'Loss',
    line: { color: 'orange', width: 2 }
  }] : [];

  const lossCurveLayout = {
    title: { text: 'Loss Curve (Training Progress)' },
    xaxis: { title: { text: 'Epoch' } },
    yaxis: { title: { text: 'Mean Squared Error' } },
    showlegend: false,
    height: 300,
    margin: { t: 50, r: 50, b: 50, l: 50 }
  };

  return (
    <div className="space-y-6">
      <div className="ml-card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Interactive Linear Regression
        </h3>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Controls */}
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-3">Model Parameters</h4>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Slope (m): {slope.toFixed(3)}
                  </label>
                  <input
                    type="range"
                    min="-5"
                    max="5"
                    step="0.1"
                    value={slope}
                    onChange={(e) => setSlope(parseFloat(e.target.value))}
                    disabled={isTraining}
                    className="probability-slider"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Intercept (b): {intercept.toFixed(3)}
                  </label>
                  <input
                    type="range"
                    min="-10"
                    max="10"
                    step="0.1"
                    value={intercept}
                    onChange={(e) => setIntercept(parseFloat(e.target.value))}
                    disabled={isTraining}
                    className="probability-slider"
                  />
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-3">Training Settings</h4>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Learning Rate: {learningRate}
                  </label>
                  <input
                    type="range"
                    min="0.001"
                    max="0.1"
                    step="0.001"
                    value={learningRate}
                    onChange={(e) => setLearningRate(parseFloat(e.target.value))}
                    disabled={isTraining}
                    className="probability-slider"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Max Epochs: {maxEpochs}
                  </label>
                  <input
                    type="range"
                    min="10"
                    max="500"
                    step="10"
                    value={maxEpochs}
                    onChange={(e) => setMaxEpochs(parseInt(e.target.value))}
                    disabled={isTraining}
                    className="probability-slider"
                  />
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Current Metrics</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Loss (MSE):</span>
                  <span className="font-mono">{loss.toFixed(4)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Epoch:</span>
                  <span className="font-mono">{epoch}</span>
                </div>
                <div className="flex justify-between">
                  <span>Data Points:</span>
                  <span className="font-mono">{dataPoints.length}</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <button
                onClick={animateGradientDescent}
                disabled={isTraining}
                className="w-full ml-button-primary flex items-center justify-center space-x-2"
              >
                {isTraining ? (
                  <>
                    <div className="loading-spinner"></div>
                    <span>Training...</span>
                  </>
                ) : (
                  <>
                    <Zap className="h-4 w-4" />
                    <span>Run Gradient Descent</span>
                  </>
                )}
              </button>

              <button
                onClick={() => setShowLossCurve(!showLossCurve)}
                className="w-full ml-button-secondary flex items-center justify-center space-x-2"
              >
                <BarChart3 className="h-4 w-4" />
                <span>{showLossCurve ? 'Hide' : 'Show'} Loss Curve</span>
              </button>

              <button
                onClick={() => {
                  setDataPoints(dataPoints.slice(0, -1));
                }}
                disabled={dataPoints.length <= 2 || isTraining}
                className="w-full bg-orange-600 hover:bg-orange-700 disabled:opacity-50 text-white px-4 py-2 rounded-md font-medium transition-colors flex items-center justify-center space-x-2"
              >
                <Minus className="h-4 w-4" />
                <span>Remove Point</span>
              </button>

              <button
                onClick={() => {
                  const newPoint = {
                    x: Math.random() * 10,
                    y: Math.random() * 20
                  };
                  setDataPoints(prev => [...prev, newPoint]);
                }}
                disabled={isTraining}
                className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white px-4 py-2 rounded-md font-medium transition-colors flex items-center justify-center space-x-2"
              >
                <Plus className="h-4 w-4" />
                <span>Add Random Point</span>
              </button>

              <button
                onClick={() => {
                  setDataPoints([
                    { x: 1, y: 2.1 }, { x: 2, y: 3.9 }, { x: 3, y: 6.2 }, { x: 4, y: 7.8 },
                    { x: 5, y: 10.1 }, { x: 6, y: 11.9 }, { x: 7, y: 14.2 }, { x: 8, y: 15.8 }
                  ]);
                  setSlope(2);
                  setIntercept(0);
                  setEpoch(0);
                  setLossHistory([]);
                }}
                disabled={isTraining}
                className="w-full bg-gray-600 hover:bg-gray-700 disabled:opacity-50 text-white px-4 py-2 rounded-md font-medium transition-colors flex items-center justify-center space-x-2"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Main Visualization */}
          <div className="xl:col-span-2 space-y-4">
            <div className="viz-container">
              <Plot
                ref={plotRef}
                data={plotData}
                layout={plotLayout}
                config={{ 
                  responsive: true, 
                  displayModeBar: false,
                  doubleClick: 'reset'
                }}
                style={{ width: '100%', height: '400px' }}
                onClick={handlePlotClick}
              />
            </div>

            {/* Loss Curve */}
            {showLossCurve && lossHistory.length > 0 && (
              <div className="viz-container">
                <Plot
                  data={lossCurveData}
                  layout={lossCurveLayout}
                  config={{ responsive: true, displayModeBar: false }}
                  style={{ width: '100%', height: '300px' }}
                />
              </div>
            )}
          </div>
        </div>

        {/* Educational Content */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
            <h5 className="font-medium text-blue-900 mb-2">🎯 Learning Goals</h5>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Understand how slope and intercept affect the line</li>
              <li>• See gradient descent find the optimal parameters</li>
              <li>• Learn about loss functions (Mean Squared Error)</li>
              <li>• Experiment with learning rates and convergence</li>
            </ul>
          </div>

          <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
            <h5 className="font-medium text-green-900 mb-2">💡 Pro Tips</h5>
            <ul className="text-sm text-green-800 space-y-1">
              <li>• Higher learning rates train faster but may overshoot</li>
              <li>• Lower learning rates are more stable but slower</li>
              <li>• The loss should generally decrease over time</li>
              <li>• Click on the plot to add new data points!</li>
            </ul>
          </div>
        </div>

        {/* Interactive Formula */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">📐 Linear Regression Formula</h4>
          <div className="text-center">
            <p className="text-lg font-mono bg-white p-3 rounded border inline-block">
              y = <span className="text-red-600 font-bold">{slope.toFixed(3)}</span>x + <span className="text-blue-600 font-bold">{intercept.toFixed(3)}</span>
            </p>
            <p className="text-sm text-gray-600 mt-2">
              Loss (MSE) = <span className="font-mono text-orange-600">{loss.toFixed(4)}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

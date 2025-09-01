import React, { useState, useEffect } from 'react';
import Plot from 'react-plotly.js';
import { Shuffle, BarChart3, TrendingUp, Info } from 'lucide-react';

interface ProbabilitySimulatorProps {
  onComplete?: () => void;
}

export function ProbabilitySimulator({ onComplete }: ProbabilitySimulatorProps) {
  const [distribution, setDistribution] = useState('normal');
  const [params, setParams] = useState({
    normal: { mean: 0, std: 1 },
    binomial: { n: 10, p: 0.5 },
    poisson: { lambda: 2 },
    uniform: { min: 0, max: 1 }
  });
  const [sampleSize, setSampleSize] = useState(1000);
  const [samples, setSamples] = useState<number[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  // Generate random samples based on distribution
  const generateSamples = (dist: string, size: number) => {
    const newSamples: number[] = [];
    
    for (let i = 0; i < size; i++) {
      switch (dist) {
        case 'normal':
          // Box-Muller transform for normal distribution
          const u1 = Math.random();
          const u2 = Math.random();
          const z0 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
          newSamples.push(z0 * params.normal.std + params.normal.mean);
          break;
          
        case 'binomial':
          let successes = 0;
          for (let j = 0; j < params.binomial.n; j++) {
            if (Math.random() < params.binomial.p) successes++;
          }
          newSamples.push(successes);
          break;
          
        case 'poisson':
          // Knuth's algorithm for Poisson
          let k = 0;
          let p = 1;
          const L = Math.exp(-params.poisson.lambda);
          while (p > L) {
            k++;
            p *= Math.random();
          }
          newSamples.push(k - 1);
          break;
          
        case 'uniform':
          const range = params.uniform.max - params.uniform.min;
          newSamples.push(Math.random() * range + params.uniform.min);
          break;
      }
    }
    
    return newSamples;
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    // Simulate some delay for realistic feel
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const newSamples = generateSamples(distribution, sampleSize);
    setSamples(newSamples);
    setIsGenerating(false);
    
    if (onComplete) onComplete();
  };

  useEffect(() => {
    handleGenerate();
  }, [distribution]);

  const updateParam = (paramName: string, value: number) => {
    setParams(prev => ({
      ...prev,
      [distribution]: {
        ...prev[distribution as keyof typeof prev],
        [paramName]: value
      }
    }));
  };

  // Calculate statistics
  const mean = samples.length > 0 ? samples.reduce((a, b) => a + b, 0) / samples.length : 0;
  const variance = samples.length > 0 ? 
    samples.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / samples.length : 0;
  const std = Math.sqrt(variance);

  // Create histogram data
  const histogramData = {
    x: samples,
    type: 'histogram' as const,
    nbinsx: 30,
    marker: {
      color: 'rgba(59, 130, 246, 0.7)',
      line: {
        color: 'rgba(59, 130, 246, 1)',
        width: 1
      }
    },
    name: 'Samples'
  };

  const layout = {
    title: { text: `${distribution.charAt(0).toUpperCase() + distribution.slice(1)} Distribution` },
    xaxis: { title: { text: 'Value' } },
    yaxis: { title: { text: 'Frequency' } },
    showlegend: false,
    height: 400,
    margin: { t: 50, r: 50, b: 50, l: 50 }
  };

  return (
    <div className="space-y-6">
      <div className="ml-card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Probability Distribution Explorer
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Controls */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Distribution Type
              </label>
              <select
                value={distribution}
                onChange={(e) => setDistribution(e.target.value)}
                className="ml-input"
              >
                <option value="normal">Normal (Gaussian)</option>
                <option value="binomial">Binomial</option>
                <option value="poisson">Poisson</option>
                <option value="uniform">Uniform</option>
              </select>
            </div>

            {/* Distribution-specific parameters */}
            {distribution === 'normal' && (
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mean (μ): {params.normal.mean}
                  </label>
                  <input
                    type="range"
                    min="-5"
                    max="5"
                    step="0.1"
                    value={params.normal.mean}
                    onChange={(e) => updateParam('mean', parseFloat(e.target.value))}
                    className="probability-slider"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Standard Deviation (σ): {params.normal.std}
                  </label>
                  <input
                    type="range"
                    min="0.1"
                    max="3"
                    step="0.1"
                    value={params.normal.std}
                    onChange={(e) => updateParam('std', parseFloat(e.target.value))}
                    className="probability-slider"
                  />
                </div>
              </div>
            )}

            {distribution === 'binomial' && (
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Number of trials (n): {params.binomial.n}
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="50"
                    step="1"
                    value={params.binomial.n}
                    onChange={(e) => updateParam('n', parseInt(e.target.value))}
                    className="probability-slider"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Success probability (p): {params.binomial.p}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={params.binomial.p}
                    onChange={(e) => updateParam('p', parseFloat(e.target.value))}
                    className="probability-slider"
                  />
                </div>
              </div>
            )}

            {distribution === 'poisson' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Rate (λ): {params.poisson.lambda}
                </label>
                <input
                  type="range"
                  min="0.1"
                  max="10"
                  step="0.1"
                  value={params.poisson.lambda}
                  onChange={(e) => updateParam('lambda', parseFloat(e.target.value))}
                  className="probability-slider"
                />
              </div>
            )}

            {distribution === 'uniform' && (
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Minimum: {params.uniform.min}
                  </label>
                  <input
                    type="range"
                    min="-5"
                    max="5"
                    step="0.1"
                    value={params.uniform.min}
                    onChange={(e) => updateParam('min', parseFloat(e.target.value))}
                    className="probability-slider"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Maximum: {params.uniform.max}
                  </label>
                  <input
                    type="range"
                    min="-5"
                    max="5"
                    step="0.1"
                    value={params.uniform.max}
                    onChange={(e) => updateParam('max', parseFloat(e.target.value))}
                    className="probability-slider"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Sample Size: {sampleSize}
              </label>
              <input
                type="range"
                min="100"
                max="5000"
                step="100"
                value={sampleSize}
                onChange={(e) => setSampleSize(parseInt(e.target.value))}
                className="probability-slider"
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full ml-button-primary flex items-center justify-center space-x-2"
            >
              {isGenerating ? (
                <>
                  <div className="loading-spinner"></div>
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <Shuffle className="h-4 w-4" />
                  <span>Generate New Samples</span>
                </>
              )}
            </button>
          </div>

          {/* Visualization */}
          <div className="lg:col-span-2">
            <div className="viz-container">
              {samples.length > 0 && (
                <Plot
                  data={[histogramData]}
                  layout={layout}
                  config={{ responsive: true, displayModeBar: false }}
                  style={{ width: '100%', height: '400px' }}
                />
              )}
            </div>
          </div>
        </div>

        {/* Statistics */}
        {samples.length > 0 && (
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg text-center">
              <BarChart3 className="h-6 w-6 text-blue-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Sample Mean</p>
              <p className="text-lg font-bold text-blue-600">{mean.toFixed(3)}</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg text-center">
              <TrendingUp className="h-6 w-6 text-green-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Standard Deviation</p>
              <p className="text-lg font-bold text-green-600">{std.toFixed(3)}</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg text-center">
              <Info className="h-6 w-6 text-purple-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Variance</p>
              <p className="text-lg font-bold text-purple-600">{variance.toFixed(3)}</p>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg text-center">
              <BarChart3 className="h-6 w-6 text-orange-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Sample Size</p>
              <p className="text-lg font-bold text-orange-600">{samples.length}</p>
            </div>
          </div>
        )}

        {/* Educational Content */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">📚 About {distribution.charAt(0).toUpperCase() + distribution.slice(1)} Distribution</h4>
          <div className="text-sm text-gray-700">
            {distribution === 'normal' && (
              <p>
                The normal distribution is symmetric and bell-shaped. It's completely defined by its mean (μ) and standard deviation (σ). 
                About 68% of values fall within 1σ of the mean, and 95% within 2σ.
              </p>
            )}
            {distribution === 'binomial' && (
              <p>
                The binomial distribution models the number of successes in n independent trials, each with probability p. 
                It's useful for yes/no outcomes like coin flips or pass/fail tests.
              </p>
            )}
            {distribution === 'poisson' && (
              <p>
                The Poisson distribution models the number of events occurring in a fixed interval when events happen at a constant average rate λ. 
                Common in modeling arrivals, defects, or rare events.
              </p>
            )}
            {distribution === 'uniform' && (
              <p>
                The uniform distribution assigns equal probability to all values in an interval [min, max]. 
                Every outcome in the range is equally likely.
              </p>
            )}
          </div>
        </div>

        {/* Interactive Challenges */}
        <div className="mt-6 space-y-4">
          <h4 className="font-medium text-gray-900">🎯 Interactive Challenges</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-blue-200 p-4 rounded-lg">
              <h5 className="font-medium text-blue-900 mb-2">Challenge 1: Match the Shape</h5>
              <p className="text-sm text-blue-800 mb-3">
                Adjust the parameters to make your distribution as symmetric as possible.
              </p>
              {distribution === 'normal' && Math.abs(params.normal.mean) < 0.1 && (
                <div className="text-green-600 font-medium text-sm">
                  ✓ Perfect! Your distribution is centered at zero.
                </div>
              )}
            </div>

            <div className="border border-purple-200 p-4 rounded-lg">
              <h5 className="font-medium text-purple-900 mb-2">Challenge 2: Spread Control</h5>
              <p className="text-sm text-purple-800 mb-3">
                Can you make the distribution very narrow (low variance)?
              </p>
              {distribution === 'normal' && params.normal.std < 0.3 && (
                <div className="text-green-600 font-medium text-sm">
                  ✓ Excellent! You've created a very narrow distribution.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

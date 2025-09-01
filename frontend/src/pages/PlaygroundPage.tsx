import React from 'react';
import { useParams } from 'react-router-dom';

export function PlaygroundPage() {
  const { algorithmType } = useParams<{ algorithmType?: string }>();

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-gray-900">ML Playground</h1>
      <div className="ml-card">
        <p className="text-gray-600">
          Interactive ML algorithm playground {algorithmType ? `for ${algorithmType}` : ''} - Coming soon!
        </p>
      </div>
    </div>
  );
}

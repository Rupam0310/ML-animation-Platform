from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Dict, Any, List, Optional
import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression, LogisticRegression
from sklearn.cluster import KMeans
from sklearn.decomposition import PCA
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error, accuracy_score, r2_score
import plotly.graph_objects as go
import plotly.express as px
import json
import uvicorn

app = FastAPI(
    title="ML Playground API",
    description="Interactive ML algorithm playground for the learning platform",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request/Response models
class PlaygroundRequest(BaseModel):
    algorithm_type: str
    parameters: Dict[str, Any]
    data: Optional[List[List[float]]] = None
    labels: Optional[List[int]] = None

class PlaygroundResponse(BaseModel):
    success: bool
    data: Optional[Dict[str, Any]] = None
    visualization: Optional[Dict[str, Any]] = None
    metrics: Optional[Dict[str, float]] = None
    error: Optional[str] = None

# Utility functions
def generate_sample_data(data_type: str, n_samples: int = 100):
    """Generate sample datasets for different algorithms."""
    np.random.seed(42)
    
    if data_type == "linear_regression":
        X = np.random.randn(n_samples, 1) * 2
        y = 3 * X.flatten() + 2 + np.random.randn(n_samples) * 0.5
        return X, y
    
    elif data_type == "classification":
        from sklearn.datasets import make_classification
        X, y = make_classification(n_samples=n_samples, n_features=2, n_redundant=0, 
                                  n_informative=2, n_clusters_per_class=1, random_state=42)
        return X, y
    
    elif data_type == "clustering":
        from sklearn.datasets import make_blobs
        X, y = make_blobs(n_samples=n_samples, centers=3, n_features=2, 
                         random_state=42, cluster_std=1.5)
        return X, y
    
    elif data_type == "pca":
        from sklearn.datasets import make_classification
        X, y = make_classification(n_samples=n_samples, n_features=5, n_redundant=2,
                                  n_informative=3, random_state=42)
        return X, y
    
    else:
        raise ValueError(f"Unknown data type: {data_type}")

@app.get("/health")
async def health_check():
    return {"status": "healthy", "message": "ML Playground is running"}

@app.post("/run-algorithm", response_model=PlaygroundResponse)
async def run_algorithm(request: PlaygroundRequest):
    """Run ML algorithm with given parameters and return results with visualization."""
    try:
        algorithm_type = request.algorithm_type
        params = request.parameters
        
        if algorithm_type == "linear_regression":
            return await run_linear_regression(request)
        elif algorithm_type == "logistic_regression":
            return await run_logistic_regression(request)
        elif algorithm_type == "kmeans":
            return await run_kmeans(request)
        elif algorithm_type == "pca":
            return await run_pca(request)
        else:
            raise ValueError(f"Unsupported algorithm type: {algorithm_type}")
            
    except Exception as e:
        return PlaygroundResponse(
            success=False,
            error=str(e)
        )

async def run_linear_regression(request: PlaygroundRequest):
    """Run linear regression and return visualization data."""
    params = request.parameters
    
    # Generate or use provided data
    if request.data is None:
        X, y = generate_sample_data("linear_regression", 100)
    else:
        X = np.array(request.data)
        y = np.array(request.labels) if request.labels else np.random.randn(len(X))
    
    # Create and train model
    model = LinearRegression()
    model.fit(X, y)
    
    # Make predictions
    y_pred = model.predict(X)
    
    # Calculate metrics
    mse = mean_squared_error(y, y_pred)
    r2 = r2_score(y, y_pred)
    
    # Create visualization data
    x_range = np.linspace(X.min(), X.max(), 100).reshape(-1, 1)
    y_range_pred = model.predict(x_range)
    
    visualization = {
        "type": "scatter",
        "data": [
            {
                "x": X.flatten().tolist(),
                "y": y.tolist(),
                "mode": "markers",
                "type": "scatter",
                "name": "Data Points",
                "marker": {"color": "blue", "size": 8}
            },
            {
                "x": x_range.flatten().tolist(),
                "y": y_range_pred.tolist(),
                "mode": "lines",
                "type": "scatter",
                "name": "Regression Line",
                "line": {"color": "red", "width": 3}
            }
        ],
        "layout": {
            "title": "Linear Regression",
            "xaxis": {"title": "X"},
            "yaxis": {"title": "Y"},
            "showlegend": True
        }
    }
    
    return PlaygroundResponse(
        success=True,
        data={
            "coefficients": model.coef_.tolist(),
            "intercept": float(model.intercept_),
            "predictions": y_pred.tolist()
        },
        visualization=visualization,
        metrics={
            "mse": float(mse),
            "r2_score": float(r2),
            "rmse": float(np.sqrt(mse))
        }
    )

async def run_logistic_regression(request: PlaygroundRequest):
    """Run logistic regression and return visualization data."""
    params = request.parameters
    
    # Generate or use provided data
    if request.data is None:
        X, y = generate_sample_data("classification", 200)
    else:
        X = np.array(request.data)
        y = np.array(request.labels) if request.labels else np.random.randint(0, 2, len(X))
    
    # Create and train model
    model = LogisticRegression(random_state=42)
    model.fit(X, y)
    
    # Make predictions
    y_pred = model.predict(X)
    y_pred_proba = model.predict_proba(X)
    
    # Calculate metrics
    accuracy = accuracy_score(y, y_pred)
    
    # Create decision boundary
    h = 0.02
    x_min, x_max = X[:, 0].min() - 1, X[:, 0].max() + 1
    y_min, y_max = X[:, 1].min() - 1, X[:, 1].max() + 1
    xx, yy = np.meshgrid(np.arange(x_min, x_max, h),
                         np.arange(y_min, y_max, h))
    
    mesh_points = np.c_[xx.ravel(), yy.ravel()]
    Z = model.predict_proba(mesh_points)[:, 1]
    Z = Z.reshape(xx.shape)
    
    visualization = {
        "type": "scatter",
        "data": [
            {
                "x": X[y == 0, 0].tolist(),
                "y": X[y == 0, 1].tolist(),
                "mode": "markers",
                "type": "scatter",
                "name": "Class 0",
                "marker": {"color": "blue", "size": 8}
            },
            {
                "x": X[y == 1, 0].tolist(),
                "y": X[y == 1, 1].tolist(),
                "mode": "markers",
                "type": "scatter",
                "name": "Class 1",
                "marker": {"color": "red", "size": 8}
            }
        ],
        "layout": {
            "title": "Logistic Regression Classification",
            "xaxis": {"title": "Feature 1"},
            "yaxis": {"title": "Feature 2"},
            "showlegend": True
        }
    }
    
    return PlaygroundResponse(
        success=True,
        data={
            "coefficients": model.coef_.tolist(),
            "intercept": model.intercept_.tolist(),
            "predictions": y_pred.tolist(),
            "probabilities": y_pred_proba.tolist()
        },
        visualization=visualization,
        metrics={
            "accuracy": float(accuracy),
            "n_samples": len(X),
            "n_features": X.shape[1]
        }
    )

async def run_kmeans(request: PlaygroundRequest):
    """Run K-means clustering and return visualization data."""
    params = request.parameters
    k = params.get("k", 3)
    
    # Generate or use provided data
    if request.data is None:
        X, _ = generate_sample_data("clustering", 150)
    else:
        X = np.array(request.data)
    
    # Create and train model
    model = KMeans(n_clusters=k, random_state=42, n_init=10)
    labels = model.fit_predict(X)
    
    # Get cluster centers
    centers = model.cluster_centers_
    
    # Calculate metrics
    inertia = model.inertia_
    
    # Create visualization
    colors = px.colors.qualitative.Set1[:k]
    data_traces = []
    
    for i in range(k):
        cluster_points = X[labels == i]
        data_traces.append({
            "x": cluster_points[:, 0].tolist(),
            "y": cluster_points[:, 1].tolist(),
            "mode": "markers",
            "type": "scatter",
            "name": f"Cluster {i}",
            "marker": {"color": colors[i], "size": 8}
        })
    
    # Add centroids
    data_traces.append({
        "x": centers[:, 0].tolist(),
        "y": centers[:, 1].tolist(),
        "mode": "markers",
        "type": "scatter",
        "name": "Centroids",
        "marker": {"color": "black", "size": 15, "symbol": "x"}
    })
    
    visualization = {
        "type": "scatter",
        "data": data_traces,
        "layout": {
            "title": f"K-Means Clustering (k={k})",
            "xaxis": {"title": "Feature 1"},
            "yaxis": {"title": "Feature 2"},
            "showlegend": True
        }
    }
    
    return PlaygroundResponse(
        success=True,
        data={
            "labels": labels.tolist(),
            "centroids": centers.tolist(),
            "n_iterations": model.n_iter_
        },
        visualization=visualization,
        metrics={
            "inertia": float(inertia),
            "n_clusters": k,
            "n_samples": len(X)
        }
    )

async def run_pca(request: PlaygroundRequest):
    """Run PCA and return visualization data."""
    params = request.parameters
    n_components = params.get("n_components", 2)
    
    # Generate or use provided data
    if request.data is None:
        X, y = generate_sample_data("pca", 100)
    else:
        X = np.array(request.data)
        y = np.array(request.labels) if request.labels else np.zeros(len(X))
    
    # Standardize the data
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)
    
    # Apply PCA
    pca = PCA(n_components=n_components)
    X_pca = pca.fit_transform(X_scaled)
    
    # Calculate explained variance
    explained_variance_ratio = pca.explained_variance_ratio_
    cumulative_variance = np.cumsum(explained_variance_ratio)
    
    # Create visualization
    if n_components == 2:
        visualization = {
            "type": "scatter",
            "data": [
                {
                    "x": X_pca[:, 0].tolist(),
                    "y": X_pca[:, 1].tolist(),
                    "mode": "markers",
                    "type": "scatter",
                    "name": "PCA Projection",
                    "marker": {"color": y.tolist(), "colorscale": "Viridis", "size": 8}
                }
            ],
            "layout": {
                "title": f"PCA Projection ({n_components} components)",
                "xaxis": {"title": f"PC1 ({explained_variance_ratio[0]:.1%} variance)"},
                "yaxis": {"title": f"PC2 ({explained_variance_ratio[1]:.1%} variance)"},
                "showlegend": True
            }
        }
    else:
        # For 1D or 3D, create appropriate visualization
        visualization = {
            "type": "scatter",
            "data": [
                {
                    "x": list(range(len(explained_variance_ratio))),
                    "y": explained_variance_ratio.tolist(),
                    "mode": "lines+markers",
                    "type": "scatter",
                    "name": "Explained Variance Ratio"
                }
            ],
            "layout": {
                "title": "PCA Explained Variance",
                "xaxis": {"title": "Principal Component"},
                "yaxis": {"title": "Explained Variance Ratio"}
            }
        }
    
    return PlaygroundResponse(
        success=True,
        data={
            "transformed_data": X_pca.tolist(),
            "components": pca.components_.tolist(),
            "explained_variance_ratio": explained_variance_ratio.tolist(),
            "cumulative_variance": cumulative_variance.tolist()
        },
        visualization=visualization,
        metrics={
            "total_variance_explained": float(cumulative_variance[-1]),
            "n_components": n_components,
            "original_features": X.shape[1]
        }
    )

@app.get("/algorithms")
async def get_available_algorithms():
    """Get list of available algorithms and their parameters."""
    return {
        "algorithms": [
            {
                "id": "linear_regression",
                "name": "Linear Regression",
                "category": "supervised",
                "description": "Fit a linear relationship between features and target",
                "parameters": {
                    "fit_intercept": {"type": "boolean", "default": True},
                    "normalize": {"type": "boolean", "default": False}
                }
            },
            {
                "id": "logistic_regression",
                "name": "Logistic Regression",
                "category": "supervised",
                "description": "Classification using logistic function",
                "parameters": {
                    "C": {"type": "float", "default": 1.0, "min": 0.001, "max": 100},
                    "max_iter": {"type": "int", "default": 100, "min": 10, "max": 1000}
                }
            },
            {
                "id": "kmeans",
                "name": "K-Means Clustering",
                "category": "unsupervised",
                "description": "Partition data into k clusters",
                "parameters": {
                    "k": {"type": "int", "default": 3, "min": 2, "max": 10},
                    "max_iter": {"type": "int", "default": 300, "min": 10, "max": 1000}
                }
            },
            {
                "id": "pca",
                "name": "Principal Component Analysis",
                "category": "unsupervised",
                "description": "Dimensionality reduction technique",
                "parameters": {
                    "n_components": {"type": "int", "default": 2, "min": 1, "max": 10}
                }
            }
        ]
    }

@app.get("/datasets")
async def get_sample_datasets():
    """Get available sample datasets."""
    return {
        "datasets": [
            {
                "id": "linear_simple",
                "name": "Simple Linear Data",
                "description": "Basic linear relationship with noise",
                "type": "regression",
                "features": 1,
                "samples": 100
            },
            {
                "id": "classification_2d",
                "name": "2D Classification",
                "description": "Two-class classification problem",
                "type": "classification",
                "features": 2,
                "samples": 200
            },
            {
                "id": "clusters_3",
                "name": "Three Clusters",
                "description": "Well-separated clustering data",
                "type": "clustering",
                "features": 2,
                "samples": 150
            },
            {
                "id": "high_dim",
                "name": "High Dimensional",
                "description": "Multi-feature dataset for PCA",
                "type": "dimensionality_reduction",
                "features": 5,
                "samples": 100
            }
        ]
    }

@app.post("/generate-data")
async def generate_data(data_type: str, n_samples: int = 100):
    """Generate sample data for algorithms."""
    try:
        X, y = generate_sample_data(data_type, n_samples)
        return {
            "success": True,
            "data": X.tolist(),
            "labels": y.tolist() if y is not None else None,
            "shape": X.shape
        }
    except Exception as e:
        return {
            "success": False,
            "error": str(e)
        }

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8001, reload=True)

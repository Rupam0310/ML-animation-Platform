# ML Learning Platform 🎯

A gamified, interactive platform to learn Machine Learning step by step, aligned with CS229 course modules. Combines visualizations, algorithm playgrounds, and curated practice problems into an engaging learning journey.

## 🌟 Features

### 🎮 Gamified Learning
- XP points, badges, and achievement streaks
- Unlockable challenges and leaderboards
- Progressive learning path with CS229 alignment

### 🧮 Interactive Modules
- **Foundations**: Linear Algebra & Probability visualizations
- **Supervised Learning**: Linear/Logistic Regression with real-time tuning
- **Unsupervised Learning**: K-Means clustering games, PCA explorer
- **Advanced ML**: SVM boundaries, Neural Network animations
- **Applications**: Mini-projects and simulated competitions

### 🔬 Algorithm Playground
- Tunable hyperparameters (learning rate, epochs, etc.)
- Real-time visualizations of ML concepts
- Interactive decision boundaries and loss curves

## 🛠️ Tech Stack

- **Frontend**: React + D3.js + Tailwind CSS
- **Backend**: FastAPI + PostgreSQL
- **ML Engine**: Python + scikit-learn + PyTorch
- **Visualizations**: D3.js + Plotly
- **Gamification**: Custom points/badges system

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Python 3.9+
- PostgreSQL 12+

### Installation

1. **Clone and setup:**
   ```bash
   git clone <repository-url>
   cd ml-learning-platform
   ```

2. **Frontend setup:**
   ```bash
   cd frontend
   npm install
   npm start
   ```

3. **Backend setup:**
   ```bash
   cd backend
   pip install -r requirements.txt
   uvicorn main:app --reload
   ```

4. **ML Playground:**
   ```bash
   cd ml-playground
   pip install -r requirements.txt
   python playground_server.py
   ```

### Environment Setup
Copy `.env.example` to `.env` and configure:
- Database connection
- API keys (if needed)
- JWT secret

## 📚 Learning Path (CS229 Aligned)

### Module 1: Foundations
- Linear Algebra Playground
- Probability & Statistics Games
- Interactive Quizzes

### Module 2: Supervised Learning
- Linear Regression Visualizer
- Logistic Regression Explorer
- Classification Boundaries

### Module 3: Advanced Algorithms
- Support Vector Machines
- Neural Networks Playground
- Probabilistic Models

### Module 4: Unsupervised Learning
- K-Means Clustering Game
- PCA Dimension Reducer
- Data Exploration Tools

### Module 5: Real-World Applications
- Spam Filter Project
- Image Classification
- Recommendation System

## 🏗️ Project Structure

```
ml-learning-platform/
├── frontend/          # React app with D3.js visualizations
├── backend/           # FastAPI server with gamification
├── ml-playground/     # Python ML engine and algorithms
├── docs/             # Documentation and guides
├── assets/           # Images, datasets, and static files
└── docker-compose.yml # Development environment
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.

---

**🎯 Goal**: Make Machine Learning accessible, interactive, and fun for everyone!

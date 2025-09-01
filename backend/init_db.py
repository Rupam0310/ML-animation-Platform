#!/usr/bin/env python3
"""
Database initialization script for ML Learning Platform.
This script creates the initial database schema and seeds it with sample data.
"""

from sqlalchemy.orm import Session
from database import engine, SessionLocal, Base
from models import Module, Lesson, Badge
import json

def create_tables():
    """Create all database tables."""
    Base.metadata.create_all(bind=engine)
    print("✅ Database tables created successfully")

def seed_modules(db: Session):
    """Seed the database with initial modules and lessons."""
    
    # Module 1: Foundations
    foundations_module = Module(
        id="foundations",
        title="Foundations",
        description="Linear Algebra & Probability Fundamentals",
        order=1,
        estimated_time=180,
        xp_reward=500
    )
    db.add(foundations_module)
    
    # Foundations lessons
    foundations_lessons = [
        {
            "module_id": "foundations",
            "title": "Vector Operations Playground",
            "description": "Interactive vector addition, subtraction, and dot products",
            "order": 1,
            "lesson_type": "interactive",
            "xp_reward": 50,
            "estimated_time": 20,
            "content": {
                "type": "vector-playground",
                "config": {
                    "dimensions": 2,
                    "gridSize": 10,
                    "showGrid": True,
                    "allowDragging": True
                }
            }
        },
        {
            "module_id": "foundations",
            "title": "Probability Distributions",
            "description": "Explore normal, binomial, and other distributions",
            "order": 2,
            "lesson_type": "interactive",
            "xp_reward": 50,
            "estimated_time": 25,
            "content": {
                "type": "probability-simulator",
                "config": {
                    "distributions": ["normal", "binomial", "poisson"],
                    "interactive": True
                }
            }
        },
        {
            "module_id": "foundations",
            "title": "Linear Algebra Quiz",
            "description": "Test your understanding of vectors and matrices",
            "order": 3,
            "lesson_type": "quiz",
            "xp_reward": 75,
            "estimated_time": 15,
            "content": {
                "type": "quiz",
                "questions": [
                    {
                        "question": "What is the dot product of vectors [1, 2] and [3, 4]?",
                        "type": "numerical",
                        "correct_answer": 11,
                        "explanation": "Dot product = (1×3) + (2×4) = 3 + 8 = 11"
                    }
                ]
            }
        }
    ]
    
    for lesson_data in foundations_lessons:
        lesson = Lesson(**lesson_data)
        db.add(lesson)
    
    # Module 2: Supervised Learning
    supervised_module = Module(
        id="supervised",
        title="Supervised Learning",
        description="Regression & Classification Algorithms",
        order=2,
        estimated_time=240,
        xp_reward=750
    )
    db.add(supervised_module)
    
    # Supervised learning lessons
    supervised_lessons = [
        {
            "module_id": "supervised",
            "title": "Linear Regression Visualizer",
            "description": "Fit lines to data and watch gradient descent in action",
            "order": 1,
            "lesson_type": "playground",
            "xp_reward": 100,
            "estimated_time": 30,
            "content": {
                "type": "linear-regression",
                "config": {
                    "defaultParams": {
                        "learningRate": 0.01,
                        "epochs": 100
                    },
                    "paramRanges": {
                        "learningRate": {"min": 0.001, "max": 0.1, "step": 0.001},
                        "epochs": {"min": 10, "max": 1000, "step": 10}
                    },
                    "visualizations": ["scatter", "line", "loss_curve"]
                }
            }
        },
        {
            "module_id": "supervised",
            "title": "Logistic Regression Explorer",
            "description": "Interactive decision boundaries and sigmoid curves",
            "order": 2,
            "lesson_type": "playground",
            "xp_reward": 100,
            "estimated_time": 35,
            "content": {
                "type": "logistic-regression",
                "config": {
                    "defaultParams": {
                        "learningRate": 0.01,
                        "epochs": 100
                    },
                    "visualizations": ["scatter", "decision_boundary", "sigmoid"]
                }
            }
        }
    ]
    
    for lesson_data in supervised_lessons:
        lesson = Lesson(**lesson_data)
        db.add(lesson)
    
    # Module 3: Unsupervised Learning
    unsupervised_module = Module(
        id="unsupervised",
        title="Unsupervised Learning",
        description="Clustering & Dimensionality Reduction",
        order=3,
        estimated_time=200,
        xp_reward=600
    )
    db.add(unsupervised_module)
    
    # Unsupervised learning lessons
    unsupervised_lessons = [
        {
            "module_id": "unsupervised",
            "title": "K-Means Clustering Game",
            "description": "Drag points into clusters and compare with K-means algorithm",
            "order": 1,
            "lesson_type": "interactive",
            "xp_reward": 75,
            "estimated_time": 25,
            "content": {
                "type": "clustering-game",
                "config": {
                    "k": 3,
                    "maxIterations": 100,
                    "showCentroids": True,
                    "animateConvergence": True
                }
            }
        },
        {
            "module_id": "unsupervised",
            "title": "PCA Dimension Explorer",
            "description": "Reduce dimensions and visualize principal components",
            "order": 2,
            "lesson_type": "playground",
            "xp_reward": 100,
            "estimated_time": 30,
            "content": {
                "type": "pca",
                "config": {
                    "dimensions": [2, 3],
                    "showVariance": True,
                    "interactive3D": True
                }
            }
        }
    ]
    
    for lesson_data in unsupervised_lessons:
        lesson = Lesson(**lesson_data)
        db.add(lesson)

def seed_badges(db: Session):
    """Seed the database with achievement badges."""
    badges = [
        {
            "id": "first-lesson",
            "name": "First Steps",
            "description": "Completed your first lesson",
            "icon": "🎯",
            "rarity": "bronze",
            "criteria": {"type": "lesson_complete", "count": 1}
        },
        {
            "id": "vector-master",
            "name": "Vector Master",
            "description": "Mastered vector operations",
            "icon": "📐",
            "rarity": "silver",
            "criteria": {"type": "module_complete", "module_id": "foundations"}
        },
        {
            "id": "regression-expert",
            "name": "Regression Expert",
            "description": "Completed all regression lessons",
            "icon": "📈",
            "rarity": "gold",
            "criteria": {"type": "lesson_type_complete", "lesson_type": "regression"}
        },
        {
            "id": "clustering-champion",
            "name": "Clustering Champion",
            "description": "Mastered clustering algorithms",
            "icon": "🎯",
            "rarity": "silver",
            "criteria": {"type": "module_complete", "module_id": "unsupervised"}
        },
        {
            "id": "streak-warrior",
            "name": "Streak Warrior",
            "description": "Maintained a 7-day learning streak",
            "icon": "⚡",
            "rarity": "gold",
            "criteria": {"type": "streak", "days": 7}
        }
    ]
    
    for badge_data in badges:
        badge = Badge(**badge_data)
        db.add(badge)

def initialize_database():
    """Initialize the database with tables and seed data."""
    print("🚀 Initializing ML Learning Platform database...")
    
    # Create tables
    create_tables()
    
    # Create a session
    db = SessionLocal()
    try:
        # Check if data already exists
        existing_modules = db.query(Module).count()
        if existing_modules > 0:
            print("📚 Database already contains modules, skipping seed data")
            return
        
        # Seed data
        print("📚 Seeding modules and lessons...")
        seed_modules(db)
        
        print("🏆 Seeding badges...")
        seed_badges(db)
        
        # Commit all changes
        db.commit()
        print("✅ Database initialization completed successfully!")
        
    except Exception as e:
        print(f"❌ Error initializing database: {e}")
        db.rollback()
        raise
    finally:
        db.close()

if __name__ == "__main__":
    initialize_database()

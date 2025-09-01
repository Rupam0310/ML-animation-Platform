from sqlalchemy.orm import Session
from models import Module, Lesson, Badge, MLAlgorithm
import json

def init_foundation_module(db: Session):
    # Create Foundations Module
    foundations = Module(
        id="foundations",
        title="Foundations of Machine Learning",
        description="Master the essential mathematical concepts behind machine learning algorithms.",
        order=1,
        estimated_time=180,  # 3 hours
        xp_reward=1000,
        is_active=True
    )
    db.add(foundations)
    
    # Linear Algebra Lessons
    lessons = [
        Lesson(
            module_id="foundations",
            title="Vector Operations",
            description="Learn about vectors, their operations, and geometric interpretations.",
            order=1,
            lesson_type="interactive",
            content=json.dumps({
                "type": "visualization",
                "component": "VectorPlayground",
                "objectives": [
                    "Understand vector addition and subtraction",
                    "Learn about dot products and their meaning",
                    "Explore vector projections",
                    "Practice with interactive examples"
                ],
                "challenges": [
                    {
                        "id": "perpendicular",
                        "description": "Make two vectors perpendicular",
                        "hint": "Perpendicular vectors have a dot product of 0"
                    },
                    {
                        "id": "parallel",
                        "description": "Create parallel vectors",
                        "hint": "Parallel vectors point in the same direction"
                    }
                ]
            }),
            xp_reward=200,
            estimated_time=45
        ),
        Lesson(
            module_id="foundations",
            title="Probability Distributions",
            description="Explore common probability distributions used in machine learning.",
            order=2,
            lesson_type="interactive",
            content=json.dumps({
                "type": "visualization",
                "component": "ProbabilitySimulator",
                "objectives": [
                    "Understand normal distribution properties",
                    "Learn about binomial distributions",
                    "Explore Poisson distributions",
                    "See how parameters affect distributions"
                ],
                "challenges": [
                    {
                        "id": "normal_shape",
                        "description": "Create a symmetric normal distribution",
                        "hint": "Adjust mean and standard deviation"
                    },
                    {
                        "id": "tail_comparison",
                        "description": "Compare tails of different distributions",
                        "hint": "Look at extreme values in each distribution"
                    }
                ]
            }),
            xp_reward=200,
            estimated_time=45
        ),
        Lesson(
            module_id="foundations",
            title="Matrix Operations",
            description="Understand matrix operations and their role in machine learning.",
            order=3,
            lesson_type="interactive",
            content=json.dumps({
                "type": "visualization",
                "component": "MatrixPlayground",
                "objectives": [
                    "Learn matrix multiplication",
                    "Understand matrix transformations",
                    "Explore eigenvalues and eigenvectors",
                    "Practice with interactive examples"
                ]
            }),
            xp_reward=200,
            estimated_time=45
        ),
        Lesson(
            module_id="foundations",
            title="Foundations Quiz",
            description="Test your understanding of linear algebra and probability concepts.",
            order=4,
            lesson_type="quiz",
            content=json.dumps({
                "questions": [
                    {
                        "id": "q1",
                        "type": "multiple_choice",
                        "question": "What is the dot product of perpendicular vectors?",
                        "options": ["0", "1", "-1", "Undefined"],
                        "correct": "0"
                    },
                    {
                        "id": "q2",
                        "type": "multiple_choice",
                        "question": "Which distribution is symmetric around its mean?",
                        "options": ["Normal", "Exponential", "Chi-squared", "None of these"],
                        "correct": "Normal"
                    }
                ]
            }),
            xp_reward=400,
            estimated_time=30
        )
    ]
    
    for lesson in lessons:
        db.add(lesson)

def init_badges(db: Session):
    badges = [
        Badge(
            id="vector_master",
            name="Vector Master",
            description="Complete all vector challenges with perfect scores",
            icon="⚡",
            rarity="gold",
            criteria=json.dumps({
                "module": "foundations",
                "lesson": "vector_operations",
                "requirements": ["perfect_score", "all_challenges"]
            })
        ),
        Badge(
            id="probability_guru",
            name="Probability Guru",
            description="Create all types of distributions and solve related challenges",
            icon="🎲",
            rarity="silver",
            criteria=json.dumps({
                "module": "foundations",
                "lesson": "probability_distributions",
                "requirements": ["all_distributions", "all_challenges"]
            })
        ),
        Badge(
            id="foundations_master",
            name="Foundations Master",
            description="Complete the Foundations module with a score of 90% or higher",
            icon="🏆",
            rarity="platinum",
            criteria=json.dumps({
                "module": "foundations",
                "requirements": ["min_score_90", "all_lessons_complete"]
            })
        )
    ]
    
    for badge in badges:
        db.add(badge)

def init_ml_algorithms(db: Session):
    algorithms = [
        MLAlgorithm(
            id="linear_regression",
            name="Linear Regression",
            category="supervised",
            description="A linear approach to modeling the relationship between input features and a continuous output.",
            parameters=json.dumps({
                "learning_rate": {
                    "type": "float",
                    "min": 0.001,
                    "max": 0.1,
                    "default": 0.01
                },
                "epochs": {
                    "type": "int",
                    "min": 10,
                    "max": 1000,
                    "default": 100
                }
            }),
            visualizations=json.dumps([
                "loss_curve",
                "prediction_line",
                "gradient_descent"
            ])
        ),
        MLAlgorithm(
            id="kmeans",
            name="K-Means Clustering",
            category="unsupervised",
            description="A clustering algorithm that groups similar data points into k clusters.",
            parameters=json.dumps({
                "n_clusters": {
                    "type": "int",
                    "min": 2,
                    "max": 10,
                    "default": 3
                },
                "max_iter": {
                    "type": "int",
                    "min": 10,
                    "max": 300,
                    "default": 100
                }
            }),
            visualizations=json.dumps([
                "cluster_plot",
                "centroid_movement",
                "elbow_curve"
            ])
        )
    ]
    
    for algorithm in algorithms:
        db.add(algorithm)

def init_db(db: Session):
    # Initialize all data
    init_foundation_module(db)
    init_badges(db)
    init_ml_algorithms(db)
    db.commit()

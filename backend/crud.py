from sqlalchemy.orm import Session
from sqlalchemy import desc
from typing import List, Optional
from datetime import datetime

from models import User, Module, Lesson, UserProgress, Badge, UserBadge
from schemas import UserCreate, ProgressCreate
from utils import get_password_hash

# User CRUD operations
def get_user_by_email(db: Session, email: str) -> Optional[User]:
    """Get user by email."""
    return db.query(User).filter(User.email == email).first()

def get_user_by_username(db: Session, username: str) -> Optional[User]:
    """Get user by username."""
    return db.query(User).filter(User.username == username).first()

def create_user(db: Session, user_data: UserCreate) -> User:
    """Create a new user."""
    hashed_password = get_password_hash(user_data.password)
    db_user = User(
        username=user_data.username,
        email=user_data.email,
        hashed_password=hashed_password
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def update_user_xp(db: Session, user_id: str, xp_amount: int) -> User:
    """Update user XP and potentially level."""
    user = db.query(User).filter(User.id == user_id).first()
    if user:
        user.xp += xp_amount
        # Level up every 1000 XP
        new_level = (user.xp // 1000) + 1
        if new_level > user.level:
            user.level = new_level
        db.commit()
        db.refresh(user)
    return user

# Module CRUD operations
def get_modules(db: Session) -> List[Module]:
    """Get all active modules."""
    return db.query(Module).filter(Module.is_active == True).order_by(Module.order).all()

def get_module_by_id(db: Session, module_id: str) -> Optional[Module]:
    """Get module by ID."""
    return db.query(Module).filter(Module.id == module_id, Module.is_active == True).first()

def create_module(db: Session, module_data: dict) -> Module:
    """Create a new module."""
    db_module = Module(**module_data)
    db.add(db_module)
    db.commit()
    db.refresh(db_module)
    return db_module

# Lesson CRUD operations
def get_lessons_by_module(db: Session, module_id: str) -> List[Lesson]:
    """Get all lessons for a module."""
    return db.query(Lesson).filter(
        Lesson.module_id == module_id, 
        Lesson.is_active == True
    ).order_by(Lesson.order).all()

def get_lesson_by_id(db: Session, lesson_id: str) -> Optional[Lesson]:
    """Get lesson by ID."""
    return db.query(Lesson).filter(Lesson.id == lesson_id, Lesson.is_active == True).first()

# Progress CRUD operations
def create_progress(db: Session, progress_data: ProgressCreate, user_id: str) -> UserProgress:
    """Create or update user progress."""
    # Check if progress already exists
    existing_progress = db.query(UserProgress).filter(
        UserProgress.user_id == user_id,
        UserProgress.lesson_id == progress_data.lesson_id
    ).first()
    
    if existing_progress:
        # Update existing progress
        existing_progress.is_completed = progress_data.is_completed
        existing_progress.score = progress_data.score
        existing_progress.time_spent += progress_data.time_spent
        if progress_data.is_completed and not existing_progress.completed_at:
            existing_progress.completed_at = datetime.utcnow()
        db.commit()
        db.refresh(existing_progress)
        return existing_progress
    else:
        # Create new progress
        db_progress = UserProgress(
            user_id=user_id,
            module_id=progress_data.module_id,
            lesson_id=progress_data.lesson_id,
            is_completed=progress_data.is_completed,
            score=progress_data.score,
            time_spent=progress_data.time_spent,
            completed_at=datetime.utcnow() if progress_data.is_completed else None
        )
        db.add(db_progress)
        db.commit()
        db.refresh(db_progress)
        return db_progress

def get_user_progress(db: Session, user_id: str) -> List[UserProgress]:
    """Get all progress for a user."""
    return db.query(UserProgress).filter(UserProgress.user_id == user_id).all()

def get_module_progress(db: Session, user_id: str, module_id: str) -> List[UserProgress]:
    """Get user progress for a specific module."""
    return db.query(UserProgress).filter(
        UserProgress.user_id == user_id,
        UserProgress.module_id == module_id
    ).all()

# Badge CRUD operations
def get_badges(db: Session) -> List[Badge]:
    """Get all active badges."""
    return db.query(Badge).filter(Badge.is_active == True).all()

def award_badge(db: Session, user_id: str, badge_id: str) -> UserBadge:
    """Award a badge to a user."""
    # Check if user already has this badge
    existing_badge = db.query(UserBadge).filter(
        UserBadge.user_id == user_id,
        UserBadge.badge_id == badge_id
    ).first()
    
    if not existing_badge:
        user_badge = UserBadge(user_id=user_id, badge_id=badge_id)
        db.add(user_badge)
        db.commit()
        db.refresh(user_badge)
        return user_badge
    
    return existing_badge

def get_user_badges(db: Session, user_id: str) -> List[UserBadge]:
    """Get all badges for a user."""
    return db.query(UserBadge).filter(UserBadge.user_id == user_id).all()

# Leaderboard operations
def get_leaderboard(db: Session, limit: int = 100) -> List[dict]:
    """Get leaderboard data."""
    users = db.query(User).order_by(desc(User.xp)).limit(limit).all()
    
    leaderboard = []
    for rank, user in enumerate(users, 1):
        # Count completed modules (mock for now)
        completed_modules = len([p for p in user.progress if p.is_completed])
        
        leaderboard.append({
            "rank": rank,
            "user_id": user.id,
            "username": user.username,
            "xp": user.xp,
            "level": user.level,
            "completed_modules": completed_modules
        })
    
    return leaderboard

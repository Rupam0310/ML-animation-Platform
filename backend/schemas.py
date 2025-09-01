from pydantic import BaseModel, EmailStr, Field
from typing import List, Optional, Dict, Any
from datetime import datetime

# User schemas
class UserBase(BaseModel):
    username: str
    email: EmailStr

class UserCreate(UserBase):
    password: str = Field(..., min_length=6)

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class BadgeResponse(BaseModel):
    id: str
    name: str
    description: str
    icon: str
    rarity: str
    unlocked_at: Optional[datetime] = None

class UserResponse(UserBase):
    id: str
    xp: int
    level: int
    streak_days: int
    joined_at: datetime
    badges: List[BadgeResponse] = []

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse

# Module and Lesson schemas
class LessonResponse(BaseModel):
    id: str
    title: str
    description: str
    order: int
    lesson_type: str
    xp_reward: int
    estimated_time: int
    is_completed: bool = False

    class Config:
        from_attributes = True

class ModuleResponse(BaseModel):
    id: str
    title: str
    description: str
    order: int
    estimated_time: int
    xp_reward: int
    progress: float = 0.0
    is_locked: bool = False
    lessons: List[LessonResponse] = []

    class Config:
        from_attributes = True

# Progress schemas
class ProgressCreate(BaseModel):
    module_id: str
    lesson_id: str
    is_completed: bool = False
    score: Optional[float] = None
    time_spent: int  # seconds

class ProgressResponse(BaseModel):
    id: str
    user_id: str
    module_id: str
    lesson_id: str
    is_completed: bool
    score: Optional[float]
    time_spent: int
    completed_at: Optional[datetime]
    created_at: datetime

    class Config:
        from_attributes = True

# ML Playground schemas
class PlaygroundRequest(BaseModel):
    algorithm_type: str
    parameters: Dict[str, Any]
    dataset: Optional[str] = None

class PlaygroundResponse(BaseModel):
    success: bool
    data: Optional[Dict[str, Any]] = None
    visualization: Optional[Dict[str, Any]] = None
    metrics: Optional[Dict[str, float]] = None
    error: Optional[str] = None

# Gamification schemas
class XPAward(BaseModel):
    amount: int
    reason: Optional[str] = None

class LeaderboardEntry(BaseModel):
    rank: int
    user_id: str
    username: str
    xp: int
    level: int
    completed_modules: int

class LeaderboardResponse(BaseModel):
    period: str
    users: List[LeaderboardEntry]

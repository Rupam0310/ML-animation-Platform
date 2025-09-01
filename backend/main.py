from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List, Optional
import uvicorn

from database import engine, SessionLocal, Base
from models import User, Module, Lesson, UserProgress, Badge
from schemas import (
    UserCreate, UserResponse, UserLogin, Token,
    ModuleResponse, LessonResponse, ProgressCreate, ProgressResponse
)
from auth import authenticate_user, create_access_token, get_current_user
from crud import (
    create_user, get_user_by_email, get_modules, get_module_by_id,
    create_progress, get_user_progress
)

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="ML Learning Platform API",
    description="Backend API for the interactive ML learning platform",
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

# Dependency to get database session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Health check
@app.get("/health")
async def health_check():
    return {"status": "healthy", "message": "ML Learning Platform API is running"}

# Authentication endpoints
@app.post("/auth/register", response_model=Token)
async def register(user_data: UserCreate, db: Session = Depends(get_db)):
    # Check if user already exists
    existing_user = get_user_by_email(db, user_data.email)
    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )
    
    # Create new user
    user = create_user(db, user_data)
    access_token = create_access_token(data={"sub": user.email})
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user
    }

@app.post("/auth/login", response_model=Token)
async def login(user_credentials: UserLogin, db: Session = Depends(get_db)):
    user = authenticate_user(db, user_credentials.email, user_credentials.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token = create_access_token(data={"sub": user.email})
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user
    }

@app.get("/auth/me", response_model=UserResponse)
async def get_current_user_profile(current_user: User = Depends(get_current_user)):
    return current_user

# Module endpoints
@app.get("/modules", response_model=List[ModuleResponse])
async def get_all_modules(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    modules = get_modules(db)
    return modules

@app.get("/modules/{module_id}", response_model=ModuleResponse)
async def get_module(
    module_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    module = get_module_by_id(db, module_id)
    if not module:
        raise HTTPException(status_code=404, detail="Module not found")
    return module

# Progress tracking endpoints
@app.post("/progress", response_model=ProgressResponse)
async def create_user_progress(
    progress_data: ProgressCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    progress = create_progress(db, progress_data, current_user.id)
    return progress

@app.get("/progress", response_model=List[ProgressResponse])
async def get_user_progress_list(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    progress = get_user_progress(db, current_user.id)
    return progress

# Gamification endpoints
@app.post("/gamification/award-xp")
async def award_xp(
    amount: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Update user XP and level
    current_user.xp += amount
    
    # Calculate new level (every 1000 XP = 1 level)
    new_level = (current_user.xp // 1000) + 1
    if new_level > current_user.level:
        current_user.level = new_level
        db.commit()
        return {"xp_awarded": amount, "level_up": True, "new_level": new_level}
    
    db.commit()
    return {"xp_awarded": amount, "level_up": False}

@app.get("/leaderboard")
async def get_leaderboard(
    period: str = "all-time",
    limit: int = 100,
    db: Session = Depends(get_db)
):
    # Mock leaderboard data
    return {
        "period": period,
        "users": [
            {"rank": 1, "username": "MLMaster", "xp": 5000, "level": 5},
            {"rank": 2, "username": "DataWiz", "xp": 4500, "level": 4},
            {"rank": 3, "username": "AlgoExpert", "xp": 4200, "level": 4},
        ]
    }

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)

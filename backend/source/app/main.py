import logging
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from app.config import settings
from app.database import engine, Base
from app.routers import (
    auth_router,
    users_router,
    crops_router,
    listings_router,
    mandi_router,
    schemes_router,
    weather_router,
    advisory_router,
)
from app.schemas.response import success_response, error_response

# Configure logger
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("kisansetu.api")

# Create database tables automatically
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="KisanSetu Agricultural Marketplace & Advisory REST API",
    docs_url="/docs",
    redoc_url="/redoc",
    openapi_url="/openapi.json"
)

# CORS middleware for React/Vite frontend (http://localhost:5173)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API routers
app.include_router(auth_router)
app.include_router(users_router)
app.include_router(crops_router)
app.include_router(listings_router)
app.include_router(mandi_router)
app.include_router(schemes_router)
app.include_router(weather_router)
app.include_router(advisory_router)

@app.get("/")
def root():
    return {
        "name": "KisanSetu API",
        "version": settings.VERSION,
        "status": "online",
        "docs": "/docs"
    }

@app.get("/api/health")
def health_check():
    return success_response(
        data={"status": "healthy", "service": "kisansetu-backend"},
        message="Backend is operating normally"
    )

@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.error(f"Global unhandled error: {exc}", exc_info=True)
    return JSONResponse(
        status_code=500,
        content=error_response(
            message=f"Internal Server Error: {str(exc)}"
        )
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)

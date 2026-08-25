from app.routers.auth import router as auth_router
from app.routers.users import router as users_router
from app.routers.crops import router as crops_router
from app.routers.listings import router as listings_router
from app.routers.mandi import router as mandi_router
from app.routers.schemes import router as schemes_router
from app.routers.weather import router as weather_router
from app.routers.advisory import router as advisory_router

__all__ = [
    "auth_router",
    "users_router",
    "crops_router",
    "listings_router",
    "mandi_router",
    "schemes_router",
    "weather_router",
    "advisory_router",
]

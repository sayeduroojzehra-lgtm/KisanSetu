from fastapi import APIRouter
from app.schemas.response import success_response
from app.services.weather_service import WeatherService

router = APIRouter(prefix="/api/weather", tags=["Weather & Advisories"])

@router.get("/districts")
def get_district_options():
    districts = WeatherService.get_district_options()
    return success_response(
        data=districts,
        message="Weather district directory retrieved"
    )

@router.get("/{location}")
def get_weather_by_location(location: str):
    report = WeatherService.get_weather_report(location)
    return success_response(
        data=report,
        message=f"Weather report for {location} generated successfully"
    )

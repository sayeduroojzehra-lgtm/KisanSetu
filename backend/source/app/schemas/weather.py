from typing import List
from pydantic import BaseModel, ConfigDict

class CurrentWeather(BaseModel):
    temperature: float
    feelsLike: float
    humidity: float
    windSpeed: float
    rainChance: float
    condition: str
    sunrise: str
    sunset: str

class DayForecast(BaseModel):
    day: str
    date: str
    tempMax: float
    tempMin: float
    condition: str
    rainChance: float

class WeatherAdvisory(BaseModel):
    severity: str  # 'info' | 'warning' | 'critical'
    message: str

class WeatherReportResponse(BaseModel):
    district: str
    state: str
    current: CurrentWeather
    forecast: List[DayForecast]
    advisories: List[WeatherAdvisory]

class DistrictOption(BaseModel):
    district: str
    state: str

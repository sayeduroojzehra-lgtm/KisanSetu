import math
from datetime import datetime, timedelta
from typing import List, Dict, Any, Optional
from app.config import settings

DISTRICT_CLIMATE: List[Dict[str, Any]] = [
    {"district": "Nashik", "state": "Maharashtra", "baseTemp": 29, "baseHumidity": 72, "baseRainChance": 45},
    {"district": "Pune", "state": "Maharashtra", "baseTemp": 28, "baseHumidity": 74, "baseRainChance": 40},
    {"district": "Nagpur", "state": "Maharashtra", "baseTemp": 31, "baseHumidity": 64, "baseRainChance": 30},
    {"district": "Ludhiana", "state": "Punjab", "baseTemp": 33, "baseHumidity": 70, "baseRainChance": 35},
    {"district": "Amritsar", "state": "Punjab", "baseTemp": 33, "baseHumidity": 68, "baseRainChance": 30},
    {"district": "Karnal", "state": "Haryana", "baseTemp": 33, "baseHumidity": 74, "baseRainChance": 38},
    {"district": "Hisar", "state": "Haryana", "baseTemp": 34, "baseHumidity": 62, "baseRainChance": 25},
    {"district": "Lucknow", "state": "Uttar Pradesh", "baseTemp": 33, "baseHumidity": 74, "baseRainChance": 40},
    {"district": "Meerut", "state": "Uttar Pradesh", "baseTemp": 32, "baseHumidity": 76, "baseRainChance": 42},
    {"district": "Varanasi", "state": "Uttar Pradesh", "baseTemp": 33, "baseHumidity": 75, "baseRainChance": 38},
    {"district": "Indore", "state": "Madhya Pradesh", "baseTemp": 28, "baseHumidity": 75, "baseRainChance": 45},
    {"district": "Bhopal", "state": "Madhya Pradesh", "baseTemp": 28, "baseHumidity": 80, "baseRainChance": 50},
    {"district": "Jabalpur", "state": "Madhya Pradesh", "baseTemp": 29, "baseHumidity": 78, "baseRainChance": 48},
    {"district": "Rajkot", "state": "Gujarat", "baseTemp": 31, "baseHumidity": 70, "baseRainChance": 25},
    {"district": "Ahmedabad", "state": "Gujarat", "baseTemp": 32, "baseHumidity": 68, "baseRainChance": 20},
    {"district": "Surat", "state": "Gujarat", "baseTemp": 30, "baseHumidity": 82, "baseRainChance": 55},
    {"district": "Bengaluru", "state": "Karnataka", "baseTemp": 27, "baseHumidity": 76, "baseRainChance": 35},
    {"district": "Mysuru", "state": "Karnataka", "baseTemp": 27, "baseHumidity": 78, "baseRainChance": 40},
    {"district": "Hubballi", "state": "Karnataka", "baseTemp": 28, "baseHumidity": 76, "baseRainChance": 38},
    {"district": "Jaipur", "state": "Rajasthan", "baseTemp": 33, "baseHumidity": 60, "baseRainChance": 28},
    {"district": "Kota", "state": "Rajasthan", "baseTemp": 34, "baseHumidity": 62, "baseRainChance": 30},
    {"district": "Sri Ganganagar", "state": "Rajasthan", "baseTemp": 36, "baseHumidity": 55, "baseRainChance": 20},
    {"district": "Patna", "state": "Bihar", "baseTemp": 32, "baseHumidity": 80, "baseRainChance": 48},
    {"district": "Muzaffarpur", "state": "Bihar", "baseTemp": 32, "baseHumidity": 82, "baseRainChance": 52},
    {"district": "Hyderabad", "state": "Telangana", "baseTemp": 29, "baseHumidity": 72, "baseRainChance": 38},
    {"district": "Warangal", "state": "Telangana", "baseTemp": 30, "baseHumidity": 74, "baseRainChance": 40},
    {"district": "Coimbatore", "state": "Tamil Nadu", "baseTemp": 29, "baseHumidity": 70, "baseRainChance": 30},
    {"district": "Madurai", "state": "Tamil Nadu", "baseTemp": 32, "baseHumidity": 66, "baseRainChance": 25},
    {"district": "Kolkata", "state": "West Bengal", "baseTemp": 31, "baseHumidity": 82, "baseRainChance": 60},
    {"district": "Bardhaman", "state": "West Bengal", "baseTemp": 31, "baseHumidity": 83, "baseRainChance": 58},
    {"district": "Dehradun", "state": "Uttarakhand", "baseTemp": 29, "baseHumidity": 80, "baseRainChance": 55},
    {"district": "Shimla", "state": "Himachal Pradesh", "baseTemp": 22, "baseHumidity": 85, "baseRainChance": 60},
    {"district": "Guwahati", "state": "Assam", "baseTemp": 32, "baseHumidity": 84, "baseRainChance": 60},
    {"district": "Bhubaneswar", "state": "Odisha", "baseTemp": 31, "baseHumidity": 82, "baseRainChance": 55},
    {"district": "Raipur", "state": "Chhattisgarh", "baseTemp": 30, "baseHumidity": 78, "baseRainChance": 48},
    {"district": "Guntur", "state": "Andhra Pradesh", "baseTemp": 32, "baseHumidity": 72, "baseRainChance": 30},
    {"district": "Vijayawada", "state": "Andhra Pradesh", "baseTemp": 32, "baseHumidity": 74, "baseRainChance": 32},
    {"district": "Kochi", "state": "Kerala", "baseTemp": 29, "baseHumidity": 82, "baseRainChance": 50},
    {"district": "New Delhi", "state": "Delhi", "baseTemp": 33, "baseHumidity": 68, "baseRainChance": 32},
]

WET_CONDITIONS = ["rain", "heavy-rain", "storm"]
MID_CONDITIONS = ["partly-cloudy", "cloudy", "rain"]
DRY_CONDITIONS = ["sunny", "sunny", "partly-cloudy"]

def pick_condition(rain_chance: float, seed: int) -> str:
    if rain_chance >= 60:
        return WET_CONDITIONS[seed % len(WET_CONDITIONS)]
    if rain_chance >= 35:
        return MID_CONDITIONS[seed % len(MID_CONDITIONS)]
    return DRY_CONDITIONS[seed % len(DRY_CONDITIONS)]

def build_advisories(current_cond: str, rain_chance: float, humidity: float, max_temp: float) -> List[Dict[str, str]]:
    adv: List[Dict[str, str]] = []
    
    # Spraying
    if rain_chance > 50 or current_cond in ["rain", "heavy-rain", "storm"]:
        adv.append({
            "severity": "critical",
            "message": "Hold pesticide and foliar spray — high rain probability will wash active chemical away within 24 hours."
        })
    elif rain_chance > 30:
        adv.append({
            "severity": "warning",
            "message": "Foliar spray window is narrow. Use sticker/spreader adjuvant if application is mandatory."
        })
    else:
        adv.append({
            "severity": "info",
            "message": "Ideal spray window between 6:30 AM and 10:00 AM while wind speed is low and leaves are dry."
        })
        
    # Irrigation
    if rain_chance > 60:
        adv.append({
            "severity": "warning",
            "message": "Postpone flood/furrow irrigation; inspect drainage channels in low-lying plots to avoid waterlogging."
        })
    elif humidity < 50 and max_temp > 33:
        adv.append({
            "severity": "warning",
            "message": "High evapotranspiration rate expected. Apply light evening irrigation to standing vegetable and cereal crops."
        })
    else:
        adv.append({
            "severity": "info",
            "message": "Standard irrigation cycle recommended based on soil moisture tensiometer reading."
        })
        
    # Disease / Harvest
    if humidity > 75:
        adv.append({
            "severity": "warning",
            "message": "High ambient humidity increases downy mildew and blast risk. Scout pulse and vegetable fields early morning."
        })
    else:
        adv.append({
            "severity": "info",
            "message": "Good harvest and sun-drying conditions over the next 48 hours for mature grain and oilseed lots."
        })
        
    return adv

class WeatherService:
    @staticmethod
    def get_district_options() -> List[Dict[str, str]]:
        return [{"district": d["district"], "state": d["state"]} for d in DISTRICT_CLIMATE]

    @staticmethod
    def get_weather_report(location: str) -> Dict[str, Any]:
        loc_clean = location.strip().lower()
        matched = next((d for d in DISTRICT_CLIMATE if d["district"].lower() == loc_clean), None)
        if not matched:
            # Fallback to state or first district
            matched = next((d for d in DISTRICT_CLIMATE if loc_clean in d["state"].lower()), DISTRICT_CLIMATE[0])
            
        district = matched["district"]
        state = matched["state"]
        
        # Calculate seeded deterministic variation
        seed = sum(ord(c) for c in district)
        today = datetime.now()
        day_of_year = today.timetuple().tm_yday
        seasonal_offset = math.sin((day_of_year / 365.0) * 2 * math.pi) * 2.5
        
        temp_val = round(matched["baseTemp"] + seasonal_offset + ((seed % 7) - 3) * 0.5, 1)
        humidity_val = min(98, max(30, round(matched["baseHumidity"] + ((seed % 11) - 5) * 1.5)))
        rain_chance_val = min(95, max(5, round(matched["baseRainChance"] + ((seed % 9) - 4) * 2)))
        wind_speed_val = round(8 + (seed % 14) * 0.8, 1)
        condition_val = pick_condition(rain_chance_val, seed)
        
        current = {
            "temperature": temp_val,
            "feelsLike": round(temp_val + (humidity_val - 60) * 0.08, 1),
            "humidity": humidity_val,
            "windSpeed": wind_speed_val,
            "rainChance": rain_chance_val,
            "condition": condition_val,
            "sunrise": "06:05 AM",
            "sunset": "06:48 PM",
        }
        
        forecast: List[Dict[str, Any]] = []
        days_names = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
        
        for i in range(7):
            f_date = today + timedelta(days=i)
            d_name = "Today" if i == 0 else ("Tomorrow" if i == 1 else days_names[f_date.weekday()])
            f_seed = seed + i * 13
            daily_rain = min(95, max(5, round(matched["baseRainChance"] + math.sin(i + seed) * 20)))
            f_cond = pick_condition(daily_rain, f_seed)
            max_t = round(temp_val + (math.sin(i * 0.9 + seed) * 2) + 1.5, 1)
            min_t = round(max_t - 6.5 - (f_seed % 3) * 0.5, 1)
            
            forecast.append({
                "day": d_name,
                "date": f_date.strftime("%b %d"),
                "tempMax": max_t,
                "tempMin": min_t,
                "condition": f_cond,
                "rainChance": daily_rain,
            })
            
        advisories = build_advisories(condition_val, rain_chance_val, humidity_val, forecast[0]["tempMax"])
        
        return {
            "district": district,
            "state": state,
            "current": current,
            "forecast": forecast,
            "advisories": advisories
        }

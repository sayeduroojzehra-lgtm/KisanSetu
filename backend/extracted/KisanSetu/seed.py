import json
from datetime import datetime
from app.database import SessionLocal, engine, Base
from app.models.user import User
from app.models.crop import Crop
from app.models.listing import Listing
from app.models.mandi_price import MandiPrice
from app.models.scheme import Scheme
from app.models.advisory import Advisory
from app.services.auth_service import get_password_hash

def seed_database():
    print("Creating tables if not exists...")
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    try:
        # 1. Seed Users
        if db.query(User).count() == 0:
            print("Seeding Users...")
            users_data = [
                {
                    "id": "u_demo",
                    "name": "Demo Farmer",
                    "email": "demo@kisansetu.in",
                    "phone": "9876500012",
                    "role": "farmer",
                    "state": "Maharashtra",
                    "district": "Nashik",
                    "location": "Nashik, Maharashtra",
                    "password_hash": get_password_hash("kisan1234"),
                },
                {
                    "id": "u_ramesh",
                    "name": "Ramesh Patil",
                    "email": "ramesh.patil@kisansetu.in",
                    "phone": "9876500013",
                    "role": "farmer",
                    "state": "Madhya Pradesh",
                    "district": "Indore",
                    "location": "Indore, Madhya Pradesh",
                    "password_hash": get_password_hash("kisan1234"),
                },
                {
                    "id": "u_lakshmi",
                    "name": "Lakshmi Devi",
                    "email": "lakshmi.devi@kisansetu.in",
                    "phone": "9876500014",
                    "role": "farmer",
                    "state": "Karnataka",
                    "district": "Kolar",
                    "location": "Kolar, Karnataka",
                    "password_hash": get_password_hash("kisan1234"),
                },
                {
                    "id": "u_buyer1",
                    "name": "Agro Fresh Wholesale Ltd",
                    "email": "procurement@agrofresh.in",
                    "phone": "9876500099",
                    "role": "buyer",
                    "state": "Maharashtra",
                    "district": "Mumbai",
                    "location": "Mumbai, Maharashtra",
                    "password_hash": get_password_hash("buyer1234"),
                }
            ]
            for u in users_data:
                db.add(User(**u))
            db.commit()
            print("Users seeded.")

        # 2. Seed Crops
        if db.query(Crop).count() == 0:
            print("Seeding Crops...")
            crops_data = [
                {"id": "wheat", "name": "Wheat", "name_hi": "गेहूँ", "category": "cereals", "unit": "quintal", "season": "Rabi", "duration_days": 125, "icon": "🌾", "gradient": "from-amber-300 to-yellow-600"},
                {"id": "paddy", "name": "Paddy (Rice)", "name_hi": "धान", "category": "cereals", "unit": "quintal", "season": "Kharif", "duration_days": 140, "icon": "🌾", "gradient": "from-lime-300 to-green-600"},
                {"id": "maize", "name": "Maize", "name_hi": "मक्का", "category": "cereals", "unit": "quintal", "season": "Kharif / Rabi", "duration_days": 95, "icon": "🌽", "gradient": "from-yellow-300 to-amber-500"},
                {"id": "bajra", "name": "Pearl Millet (Bajra)", "name_hi": "बाजरा", "category": "cereals", "unit": "quintal", "season": "Kharif", "duration_days": 80, "icon": "🌾", "gradient": "from-stone-300 to-amber-700"},
                {"id": "jowar", "name": "Sorghum (Jowar)", "name_hi": "ज्वार", "category": "cereals", "unit": "quintal", "season": "Kharif / Rabi", "duration_days": 110, "icon": "🌾", "gradient": "from-orange-200 to-amber-600"},
                {"id": "barley", "name": "Barley", "name_hi": "जौ", "category": "cereals", "unit": "quintal", "season": "Rabi", "duration_days": 115, "icon": "🌾", "gradient": "from-yellow-200 to-yellow-600"},
                {"id": "chana", "name": "Chickpea (Chana)", "name_hi": "चना", "category": "pulses", "unit": "quintal", "season": "Rabi", "duration_days": 105, "icon": "🫘", "gradient": "from-amber-200 to-orange-500"},
                {"id": "toor", "name": "Pigeon Pea (Toor)", "name_hi": "तूर/अरहर", "category": "pulses", "unit": "quintal", "season": "Kharif", "duration_days": 160, "icon": "🫘", "gradient": "from-lime-200 to-emerald-600"},
                {"id": "moong", "name": "Green Gram (Moong)", "name_hi": "मूंग", "category": "pulses", "unit": "quintal", "season": "Kharif / Summer", "duration_days": 65, "icon": "🫘", "gradient": "from-green-200 to-green-600"},
                {"id": "urad", "name": "Black Gram (Urad)", "name_hi": "उड़द", "category": "pulses", "unit": "quintal", "season": "Kharif", "duration_days": 75, "icon": "🫘", "gradient": "from-stone-300 to-stone-600"},
                {"id": "masoor", "name": "Lentil (Masoor)", "name_hi": "मसूर", "category": "pulses", "unit": "quintal", "season": "Rabi", "duration_days": 115, "icon": "🫘", "gradient": "from-orange-200 to-red-500"},
                {"id": "potato", "name": "Potato", "name_hi": "आलू", "category": "vegetables", "unit": "quintal", "season": "Rabi", "duration_days": 95, "icon": "🥔", "gradient": "from-amber-100 to-amber-600"},
                {"id": "onion", "name": "Onion", "name_hi": "प्याज़", "category": "vegetables", "unit": "quintal", "season": "Kharif / Rabi", "duration_days": 110, "icon": "🧅", "gradient": "from-rose-200 to-purple-500"},
                {"id": "tomato", "name": "Tomato", "name_hi": "टमाटर", "category": "vegetables", "unit": "quintal", "season": "Year-round", "duration_days": 90, "icon": "🍅", "gradient": "from-red-300 to-red-600"},
                {"id": "cauliflower", "name": "Cauliflower", "name_hi": "फूलगोभी", "category": "vegetables", "unit": "quintal", "season": "Rabi", "duration_days": 85, "icon": "🥦", "gradient": "from-slate-100 to-slate-400"},
                {"id": "cabbage", "name": "Cabbage", "name_hi": "पत्तागोभी", "category": "vegetables", "unit": "quintal", "season": "Rabi", "duration_days": 90, "icon": "🥬", "gradient": "from-green-200 to-teal-600"},
                {"id": "okra", "name": "Okra (Bhindi)", "name_hi": "भिंडी", "category": "vegetables", "unit": "quintal", "season": "Kharif / Summer", "duration_days": 60, "icon": "🌿", "gradient": "from-emerald-200 to-emerald-600"},
                {"id": "brinjal", "name": "Brinjal", "name_hi": "बैंगन", "category": "vegetables", "unit": "quintal", "season": "Year-round", "duration_days": 100, "icon": "🍆", "gradient": "from-purple-300 to-violet-700"},
                {"id": "banana", "name": "Banana", "name_hi": "केला", "category": "fruits", "unit": "quintal", "season": "Year-round", "duration_days": 330, "icon": "🍌", "gradient": "from-yellow-200 to-yellow-500"},
                {"id": "mango", "name": "Mango", "name_hi": "आम", "category": "fruits", "unit": "quintal", "season": "Summer", "duration_days": 150, "icon": "🥭", "gradient": "from-amber-200 to-orange-500"},
                {"id": "apple", "name": "Apple", "name_hi": "सेब", "category": "fruits", "unit": "quintal", "season": "Autumn", "duration_days": 210, "icon": "🍎", "gradient": "from-red-200 to-rose-600"},
                {"id": "grapes", "name": "Grapes", "name_hi": "अंगूर", "category": "fruits", "unit": "quintal", "season": "Winter–Spring", "duration_days": 170, "icon": "🍇", "gradient": "from-fuchsia-200 to-purple-600"},
                {"id": "guava", "name": "Guava", "name_hi": "अमरूद", "category": "fruits", "unit": "quintal", "season": "Winter", "duration_days": 180, "icon": "🍐", "gradient": "from-lime-200 to-green-500"},
                {"id": "groundnut", "name": "Groundnut", "name_hi": "मूंगफली", "category": "oilseeds", "unit": "quintal", "season": "Kharif / Rabi", "duration_days": 110, "icon": "🥜", "gradient": "from-amber-100 to-amber-500"},
                {"id": "mustard", "name": "Mustard", "name_hi": "सरसों", "category": "oilseeds", "unit": "quintal", "season": "Rabi", "duration_days": 120, "icon": "🌼", "gradient": "from-yellow-200 to-yellow-600"},
                {"id": "soybean", "name": "Soybean", "name_hi": "सोयाबीन", "category": "oilseeds", "unit": "quintal", "season": "Kharif", "duration_days": 100, "icon": "🌱", "gradient": "from-green-200 to-emerald-600"},
                {"id": "sunflower", "name": "Sunflower", "name_hi": "सूरजमुखी", "category": "oilseeds", "unit": "quintal", "season": "Rabi", "duration_days": 105, "icon": "🌻", "gradient": "from-yellow-200 to-amber-500"},
                {"id": "turmeric", "name": "Turmeric", "name_hi": "हल्दी", "category": "spices", "unit": "quintal", "season": "Kharif", "duration_days": 270, "icon": "🫚", "gradient": "from-amber-200 to-orange-600"},
                {"id": "red-chilli", "name": "Dry Chilli", "name_hi": "लाल मिर्च", "category": "spices", "unit": "quintal", "season": "Kharif", "duration_days": 180, "icon": "🌶️", "gradient": "from-red-300 to-red-700"},
                {"id": "coriander-seed", "name": "Coriander Seed", "name_hi": "धनिया", "category": "spices", "unit": "quintal", "season": "Rabi", "duration_days": 110, "icon": "🌿", "gradient": "from-lime-200 to-amber-500"},
                {"id": "fenugreek", "name": "Fenugreek (Methi)", "name_hi": "मेथी", "category": "spices", "unit": "quintal", "season": "Rabi", "duration_days": 120, "icon": "🍃", "gradient": "from-green-200 to-yellow-600"},
                {"id": "cotton", "name": "Cotton", "name_hi": "कपास", "category": "cash-crops", "unit": "quintal", "season": "Kharif", "duration_days": 180, "icon": "☁️", "gradient": "from-slate-100 to-stone-400"},
                {"id": "sugarcane", "name": "Sugarcane", "name_hi": "गन्ना", "category": "cash-crops", "unit": "quintal", "season": "Annual", "duration_days": 360, "icon": "🎋", "gradient": "from-emerald-200 to-green-700"},
                {"id": "jute", "name": "Jute", "name_hi": "जूट", "category": "cash-crops", "unit": "quintal", "season": "Kharif", "duration_days": 120, "icon": "🪢", "gradient": "from-amber-200 to-yellow-800"},
            ]
            for c in crops_data:
                db.add(Crop(**c))
            db.commit()
            print("Crops seeded.")

        # 3. Seed Listings
        if db.query(Listing).count() == 0:
            print("Seeding Listings...")
            listings_data = [
                {
                    "id": "lst-1",
                    "crop_id": "onion",
                    "crop_name": "Onion",
                    "variety": "Nashik Red",
                    "quantity": 220.0,
                    "unit": "quintal",
                    "price": 1720.0,
                    "quality_grade": "A",
                    "district": "Nashik",
                    "state": "Maharashtra",
                    "location": "Nashik, Maharashtra",
                    "farmer_id": "u_demo",
                    "farmer_name": "Demo Farmer",
                    "farmer_phone": "9876500012",
                    "description": "Well-cured Nashik Red onions, 45–65 mm size, double skin. Ready for loading from farm godown near Lasalgaon.",
                    "organic": False,
                    "status": "active",
                },
                {
                    "id": "lst-2",
                    "crop_id": "wheat",
                    "crop_name": "Wheat",
                    "variety": "Sharbati",
                    "quantity": 340.0,
                    "unit": "quintal",
                    "price": 2540.0,
                    "quality_grade": "A",
                    "district": "Indore",
                    "state": "Madhya Pradesh",
                    "location": "Indore, Madhya Pradesh",
                    "farmer_id": "u_ramesh",
                    "farmer_name": "Ramesh Patil",
                    "farmer_phone": "9876500013",
                    "description": "Premium Sharbati wheat, moisture 10.5%, cleaned and graded. Bulk buyers preferred.",
                    "organic": False,
                    "status": "active",
                },
                {
                    "id": "lst-3",
                    "crop_id": "tomato",
                    "crop_name": "Tomato",
                    "variety": "Abhinav Hybrid",
                    "quantity": 85.0,
                    "unit": "quintal",
                    "price": 1290.0,
                    "quality_grade": "B",
                    "district": "Kolar",
                    "state": "Karnataka",
                    "location": "Kolar, Karnataka",
                    "farmer_id": "u_lakshmi",
                    "farmer_name": "Lakshmi Devi",
                    "farmer_phone": "9876500014",
                    "description": "Fresh harvest of firm hybrid tomatoes, ideal for city wholesale. Crates available.",
                    "organic": True,
                    "status": "active",
                },
                {
                    "id": "lst-4",
                    "crop_id": "soybean",
                    "crop_name": "Soybean",
                    "variety": "JS 95-60",
                    "quantity": 180.0,
                    "unit": "quintal",
                    "price": 4720.0,
                    "quality_grade": "A",
                    "district": "Ujjain",
                    "state": "Madhya Pradesh",
                    "location": "Ujjain, Madhya Pradesh",
                    "farmer_id": "u_demo",
                    "farmer_name": "Demo Farmer",
                    "farmer_phone": "9876500012",
                    "description": "High-oil content yellow soybean, thoroughly machine cleaned, moisture 9%.",
                    "organic": False,
                    "status": "active",
                },
                {
                    "id": "lst-5",
                    "crop_id": "mustard",
                    "crop_name": "Mustard",
                    "variety": "Pusa Bold",
                    "quantity": 140.0,
                    "unit": "quintal",
                    "price": 5620.0,
                    "quality_grade": "A",
                    "district": "Jaipur",
                    "state": "Rajasthan",
                    "location": "Jaipur, Rajasthan",
                    "farmer_id": "u_ramesh",
                    "farmer_name": "Ramesh Patil",
                    "farmer_phone": "9876500013",
                    "description": "Bold grain mustard seed with 41% oil content certificate. Bags stitched and ready.",
                    "organic": True,
                    "status": "active",
                },
                {
                    "id": "lst-6",
                    "crop_id": "cotton",
                    "crop_name": "Cotton",
                    "variety": "Shankar-6",
                    "quantity": 120.0,
                    "unit": "quintal",
                    "price": 7100.0,
                    "quality_grade": "A",
                    "district": "Rajkot",
                    "state": "Gujarat",
                    "location": "Rajkot, Gujarat",
                    "farmer_id": "u_demo",
                    "farmer_name": "Demo Farmer",
                    "farmer_phone": "9876500012",
                    "description": "First-pick seed cotton (kapas), 29 mm staple length, low trash content.",
                    "organic": False,
                    "status": "active",
                }
            ]
            for l in listings_data:
                db.add(Listing(**l))
            db.commit()
            print("Listings seeded.")

        # 4. Seed Mandi Prices
        if db.query(MandiPrice).count() == 0:
            print("Seeding Mandi Prices...")
            raw_prices = [
                {"crop_id": "wheat", "crop_name": "Wheat", "mandi_name": "Azadpur", "district": "New Delhi", "state": "Delhi", "min_price": 2400, "max_price": 2600, "modal_price": 2485, "change_percent": 1.2},
                {"crop_id": "wheat", "crop_name": "Wheat", "mandi_name": "Karnal", "district": "Karnal", "state": "Haryana", "min_price": 2450, "max_price": 2550, "modal_price": 2500, "change_percent": 0.8},
                {"crop_id": "wheat", "crop_name": "Wheat", "mandi_name": "Indore", "district": "Indore", "state": "Madhya Pradesh", "min_price": 2350, "max_price": 2475, "modal_price": 2410, "change_percent": -0.3},
                {"crop_id": "paddy", "crop_name": "Paddy (Rice)", "mandi_name": "Kurukshetra", "district": "Kurukshetra", "state": "Haryana", "min_price": 2180, "max_price": 2280, "modal_price": 2230, "change_percent": 0.5},
                {"crop_id": "paddy", "crop_name": "Paddy (Rice)", "mandi_name": "Raipur", "district": "Raipur", "state": "Chhattisgarh", "min_price": 2050, "max_price": 2200, "modal_price": 2140, "change_percent": -0.2},
                {"crop_id": "paddy", "crop_name": "Paddy (Rice)", "mandi_name": "Patna", "district": "Patna", "state": "Bihar", "min_price": 2100, "max_price": 2250, "modal_price": 2185, "change_percent": 0.9},
                {"crop_id": "onion", "crop_name": "Onion", "mandi_name": "Lasalgaon", "district": "Nashik", "state": "Maharashtra", "min_price": 1400, "max_price": 1900, "modal_price": 1650, "change_percent": 6.4},
                {"crop_id": "onion", "crop_name": "Onion", "mandi_name": "Pimpalgaon", "district": "Nashik", "state": "Maharashtra", "min_price": 1450, "max_price": 1850, "modal_price": 1680, "change_percent": 5.1},
                {"crop_id": "onion", "crop_name": "Onion", "mandi_name": "Azadpur", "district": "New Delhi", "state": "Delhi", "min_price": 1600, "max_price": 2100, "modal_price": 1850, "change_percent": 7.2},
                {"crop_id": "tomato", "crop_name": "Tomato", "mandi_name": "Kolar", "district": "Kolar", "state": "Karnataka", "min_price": 900, "max_price": 1600, "modal_price": 1250, "change_percent": -3.5},
                {"crop_id": "tomato", "crop_name": "Tomato", "mandi_name": "Bengaluru", "district": "Bengaluru", "state": "Karnataka", "min_price": 1000, "max_price": 1700, "modal_price": 1350, "change_percent": -2.1},
                {"crop_id": "potato", "crop_name": "Potato", "mandi_name": "Agra", "district": "Agra", "state": "Uttar Pradesh", "min_price": 1100, "max_price": 1400, "modal_price": 1265, "change_percent": 1.8},
                {"crop_id": "potato", "crop_name": "Potato", "mandi_name": "Hooghly", "district": "Hooghly", "state": "West Bengal", "min_price": 1050, "max_price": 1350, "modal_price": 1190, "change_percent": 0.6},
                {"crop_id": "cotton", "crop_name": "Cotton", "mandi_name": "Rajkot", "district": "Rajkot", "state": "Gujarat", "min_price": 6800, "max_price": 7200, "modal_price": 7020, "change_percent": 0.4},
                {"crop_id": "cotton", "crop_name": "Cotton", "mandi_name": "Akola", "district": "Akola", "state": "Maharashtra", "min_price": 6600, "max_price": 7050, "modal_price": 6890, "change_percent": -0.6},
                {"crop_id": "soybean", "crop_name": "Soybean", "mandi_name": "Ujjain", "district": "Ujjain", "state": "Madhya Pradesh", "min_price": 4500, "max_price": 4800, "modal_price": 4650, "change_percent": 1.1},
                {"crop_id": "soybean", "crop_name": "Soybean", "mandi_name": "Indore", "district": "Indore", "state": "Madhya Pradesh", "min_price": 4550, "max_price": 4850, "modal_price": 4700, "change_percent": 1.6},
                {"crop_id": "mustard", "crop_name": "Mustard", "mandi_name": "Jaipur", "district": "Jaipur", "state": "Rajasthan", "min_price": 5400, "max_price": 5750, "modal_price": 5580, "change_percent": 0.7},
                {"crop_id": "mustard", "crop_name": "Mustard", "mandi_name": "Sri Ganganagar", "district": "Sri Ganganagar", "state": "Rajasthan", "min_price": 5500, "max_price": 5850, "modal_price": 5660, "change_percent": 1.0},
                {"crop_id": "maize", "crop_name": "Maize", "mandi_name": "Davanagere", "district": "Davanagere", "state": "Karnataka", "min_price": 1950, "max_price": 2150, "modal_price": 2060, "change_percent": -0.8},
                {"crop_id": "chana", "crop_name": "Chickpea (Chana)", "mandi_name": "Bhopal", "district": "Bhopal", "state": "Madhya Pradesh", "min_price": 5200, "max_price": 5500, "modal_price": 5380, "change_percent": -1.2},
                {"crop_id": "turmeric", "crop_name": "Turmeric", "mandi_name": "Sangli", "district": "Sangli", "state": "Maharashtra", "min_price": 12800, "max_price": 14200, "modal_price": 13450, "change_percent": 2.8},
                {"crop_id": "moong", "crop_name": "Green Gram (Moong)", "mandi_name": "Jaipur", "district": "Jaipur", "state": "Rajasthan", "min_price": 7600, "max_price": 8000, "modal_price": 7820, "change_percent": -0.4},
                {"crop_id": "banana", "crop_name": "Banana", "mandi_name": "Jalgaon", "district": "Jalgaon", "state": "Maharashtra", "min_price": 1150, "max_price": 1450, "modal_price": 1305, "change_percent": 0.3},
                {"crop_id": "mango", "crop_name": "Mango", "mandi_name": "Lucknow", "district": "Lucknow", "state": "Uttar Pradesh", "min_price": 3200, "max_price": 4500, "modal_price": 3850, "change_percent": -1.5},
                {"crop_id": "apple", "crop_name": "Apple", "mandi_name": "Shimla", "district": "Shimla", "state": "Himachal Pradesh", "min_price": 3500, "max_price": 5200, "modal_price": 4350, "change_percent": 0.0},
                {"crop_id": "groundnut", "crop_name": "Groundnut", "mandi_name": "Rajkot", "district": "Rajkot", "state": "Gujarat", "min_price": 5800, "max_price": 6200, "modal_price": 6010, "change_percent": 0.5},
                {"crop_id": "sugarcane", "crop_name": "Sugarcane", "mandi_name": "Meerut", "district": "Meerut", "state": "Uttar Pradesh", "min_price": 2900, "max_price": 3400, "modal_price": 3150, "change_percent": 0.0},
            ]
            for i, r in enumerate(raw_prices):
                change = r["change_percent"]
                trend = "up" if change > 0.3 else ("down" if change < -0.3 else "stable")
                db.add(MandiPrice(
                    id=f"mp-{i+1}",
                    crop_id=r["crop_id"],
                    crop_name=r["crop_name"],
                    mandi_name=r["mandi_name"],
                    district=r["district"],
                    state=r["state"],
                    location=f"{r['district']}, {r['state']}",
                    min_price=r["min_price"],
                    max_price=r["max_price"],
                    modal_price=r["modal_price"],
                    unit="quintal",
                    trend=trend,
                    change_percent=change,
                    price_date=datetime.now().strftime("%Y-%m-%d")
                ))
            db.commit()
            print("Mandi Prices seeded.")

        # 5. Seed Schemes
        if db.query(Scheme).count() == 0:
            print("Seeding Government Schemes...")
            schemes_data = [
                {
                    "id": "pm-kisan",
                    "name": "PM-KISAN Samman Nidhi",
                    "title_hi": "प्रधानमंत्री किसान सम्मान निधि",
                    "ministry": "Ministry of Agriculture & Farmers Welfare",
                    "category": "subsidy",
                    "description": "Direct income support of ₹6,000 per year to all landholding farmer families, paid in three equal installments straight to the bank account.",
                    "benefits": json.dumps([
                        "₹6,000 per year in three DBT installments of ₹2,000",
                        "No middlemen — money goes directly to the Aadhaar-linked account",
                        "Available to every landholding farmer family in the country",
                        "Special provisions for North-East and Himalayan states"
                    ]),
                    "eligibility": json.dumps([
                        "All landholding farmer families with cultivable land",
                        "Aadhaar-linked bank account is mandatory",
                        "Institutional landholders and income-tax payers are excluded"
                    ]),
                    "application_link": "https://pmkisan.gov.in",
                    "note": None
                },
                {
                    "id": "pmfby",
                    "name": "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
                    "title_hi": "प्रधानमंत्री फसल बीमा योजना",
                    "ministry": "Ministry of Agriculture & Farmers Welfare",
                    "category": "insurance",
                    "description": "Comprehensive crop insurance against natural calamities, pests and diseases at highly subsidised premiums, with claims settled digitally.",
                    "benefits": json.dumps([
                        "Premium only 2% for kharif, 1.5% for rabi and 5% for commercial/horticulture crops",
                        "Balance premium is paid by the government",
                        "Sum insured based on full threshold yield of the notified area",
                        "Coverage from sowing to post-harvest; claims via direct bank transfer"
                    ]),
                    "eligibility": json.dumps([
                        "Farmers growing notified crops in notified areas",
                        "Sharecroppers and tenant farmers with a valid agreement",
                        "Loanee farmers are enrolled automatically unless they opt out"
                    ]),
                    "application_link": "https://pmfby.gov.in",
                    "note": "Enrollment closes on seasonal cut-off dates announced by each state."
                },
                {
                    "id": "kcc",
                    "name": "Kisan Credit Card (KCC)",
                    "title_hi": "किसान क्रेडिट कार्ड",
                    "ministry": "Ministry of Finance & MoA&FW",
                    "category": "credit",
                    "description": "Subsidised institutional credit for farm inputs, maintenance, allied activities, and post-harvest expenses with interest subvention.",
                    "benefits": json.dumps([
                        "Concessional interest rate of 4% per annum (with 3% prompt repayment incentive)",
                        "Credit limit linked to cropping pattern and scale of finance",
                        "Collateral-free loan up to ₹1.6 lakh (extended to ₹2 lakh in select states)",
                        "ATM-enabled RuPay debit card for easy cash withdrawal"
                    ]),
                    "eligibility": json.dumps([
                        "All individual or joint borrower farmers and owner-cultivators",
                        "Tenant farmers, oral lessees and sharecroppers",
                        "Self Help Groups (SHGs) and Joint Liability Groups (JLGs) of farmers"
                    ]),
                    "application_link": "https://www.myscheme.gov.in/schemes/kcc",
                    "note": "Can be applied at any commercial bank, cooperative bank or Regional Rural Bank (RRB)."
                },
                {
                    "id": "enam",
                    "name": "National Agriculture Market (e-NAM)",
                    "title_hi": "राष्ट्रीय कृषि बाज़ार",
                    "ministry": "Ministry of Agriculture & Farmers Welfare",
                    "category": "market",
                    "description": "Pan-India electronic trading portal networking physical APMC mandis to create a unified national market for agricultural commodities.",
                    "benefits": json.dumps([
                        "Access to buyers across India without traveling beyond the local APMC",
                        "Real-time online bidding for transparent price discovery",
                        "Assay-based quality certification to get fair price for graded produce",
                        "Direct online payment to farmer's bank account after trade settlement"
                    ]),
                    "eligibility": json.dumps([
                        "Any farmer registered with an e-NAM integrated APMC mandi",
                        "Valid bank account and photo ID / Aadhaar",
                        "Produce brought to the mandi with basic cleaning and lot tagging"
                    ]),
                    "application_link": "https://enam.gov.in",
                    "note": "Over 1,300 mandis across 23 states and 4 UTs are integrated."
                },
                {
                    "id": "shc",
                    "name": "Soil Health Card Scheme",
                    "title_hi": "मृदा स्वास्थ्य कार्ड योजना",
                    "ministry": "Ministry of Agriculture & Farmers Welfare",
                    "category": "training",
                    "description": "Periodic soil nutrient status assessment with customized fertilizer and amendment recommendations to reduce costs and protect soil health.",
                    "benefits": json.dumps([
                        "12 nutrient parameters tested: N, P, K, S, Zn, Fe, Cu, Mn, Bo, pH, EC, OC",
                        "Crop-wise fertilizer dose recommendations",
                        "Free of cost testing through district soil testing labs (STLs)",
                        "Helps reduce overuse of chemical fertilizers by 15–25%"
                    ]),
                    "eligibility": json.dumps([
                        "All operational farmers holding cultivable land in India",
                        "Soil samples collected by state agriculture department or designated agencies"
                    ]),
                    "application_link": "https://soilhealth.dac.gov.in",
                    "note": "Cards are re-issued every 3 years."
                },
                {
                    "id": "pm-kusum",
                    "name": "PM-KUSUM (Solar Agriculture)",
                    "title_hi": "पीएम-कुसुम योजना",
                    "ministry": "Ministry of New and Renewable Energy",
                    "category": "equipment",
                    "description": "Subsidies for standalone solar agriculture pumps and solarisation of existing grid-connected pump sets to eliminate diesel bills.",
                    "benefits": json.dumps([
                        "Up to 60% subsidy on solar pump installations (30% Central + 30% State)",
                        "30% bank loan available; farmer pays only 10% upfront",
                        "Daytime reliable power for irrigation without diesel expenditure",
                        "Sell surplus power to the discom under Component-C"
                    ]),
                    "eligibility": json.dumps([
                        "Individual farmers, water user associations and farmer producer organizations (FPOs)",
                        "Land suitable for solar array installation near the water source",
                        "Valid electricity connection number for grid-connected solarisation"
                    ]),
                    "application_link": "https://pmkusum.mnre.gov.in",
                    "note": "Apply only through official state nodal agencies."
                }
            ]
            for s in schemes_data:
                db.add(Scheme(**s))
            db.commit()
            print("Schemes seeded.")

        # 6. Seed Advisory Q&A
        if db.query(Advisory).count() == 0:
            print("Seeding Advisory...")
            advisory_data = [
                {
                    "id": "q-1",
                    "user_id": "u_demo",
                    "crop": "Wheat",
                    "question": "Leaves on my late-sown wheat (HD-2967) are turning pale yellow in patches. We had heavy winter dew last week. Is this nitrogen deficiency or yellow rust?",
                    "asked_by_name": "Balwinder Singh",
                    "answer": "Check the underside of the yellowed leaves: if rubbing with a white cloth leaves yellow-orange powdery stripes, it is yellow rust (stripe rust). Immediately spray Propiconazole 25% EC @ 1 ml/L. If no powder rubs off, it is temporary nitrogen leaching from cold soil — top-dress 25 kg urea/acre with light irrigation.",
                    "answered_by": "Dr. Anil Kumar",
                    "created_at": datetime.utcnow(),
                    "answered_at": datetime.utcnow(),
                },
                {
                    "id": "q-2",
                    "user_id": "u_ramesh",
                    "crop": "Tomato",
                    "question": "Severe fruit borer damage in my 50-day-old tomato crop despite one chemical spray. What integrated management should I follow?",
                    "asked_by_name": "Sanjay Gaikwad",
                    "answer": "Install 4–5 Helicoverpa pheromone traps per acre to monitor moth catch. Clip off bored fruit and destroy them. Spray Bacillus thuringiensis (Bt) @ 2g/L or Emamectin Benzoate 5% SG @ 0.4 g/L in the evening. Keep marigold (African tall) as a trap crop around border rows (1 row marigold for every 16 tomato rows).",
                    "answered_by": "Dr. Meera Sharma",
                    "created_at": datetime.utcnow(),
                    "answered_at": datetime.utcnow(),
                }
            ]
            for a in advisory_data:
                db.add(Advisory(**a))
            db.commit()
            print("Advisory seeded.")

        print("All database seed operations completed successfully!")
    finally:
        db.close()

if __name__ == "__main__":
    seed_database()

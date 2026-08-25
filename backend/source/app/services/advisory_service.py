from datetime import datetime
from typing import List, Dict, Any, Optional
from sqlalchemy.orm import Session
from app.models.advisory import Advisory
from app.services.auth_service import generate_uid

EXPERTS: List[Dict[str, Any]] = [
    {
        "id": "ex-1",
        "name": "Dr. Anil Kumar",
        "specialization": "Agronomy & soil health",
        "qualification": "Ph.D. Agronomy, IARI New Delhi",
        "experienceYears": 18,
        "languages": ["Hindi", "English"],
        "rating": 4.8,
        "consultations": 1240,
        "initials": "AK",
        "available": True,
    },
    {
        "id": "ex-2",
        "name": "Dr. Meera Sharma",
        "specialization": "Plant pathology & disease control",
        "qualification": "Ph.D. Plant Pathology, PAU Ludhiana",
        "experienceYears": 12,
        "languages": ["Hindi", "Punjabi", "English"],
        "rating": 4.9,
        "consultations": 980,
        "initials": "MS",
        "available": True,
    },
    {
        "id": "ex-3",
        "name": "Dr. Suresh Deshmukh",
        "specialization": "Horticulture — grapes, pomegranate & onion",
        "qualification": "M.Sc. Horticulture, MPKV Rahuri",
        "experienceYears": 15,
        "languages": ["Marathi", "Hindi", "English"],
        "rating": 4.7,
        "consultations": 760,
        "initials": "SD",
        "available": True,
    },
    {
        "id": "ex-4",
        "name": "Dr. Kavitha Reddy",
        "specialization": "Cotton & pulses pest management",
        "qualification": "Ph.D. Entomology, PJTSAU Hyderabad",
        "experienceYears": 11,
        "languages": ["Telugu", "Hindi", "English"],
        "rating": 4.6,
        "consultations": 540,
        "initials": "KR",
        "available": True,
    },
    {
        "id": "ex-5",
        "name": "Er. Harpreet Singh",
        "specialization": "Farm machinery & micro-irrigation",
        "qualification": "B.Tech Agricultural Engineering, PAU",
        "experienceYears": 14,
        "languages": ["Punjabi", "Hindi"],
        "rating": 4.5,
        "consultations": 430,
        "initials": "HS",
        "available": True,
    },
    {
        "id": "ex-6",
        "name": "Dr. Priyanka Sen",
        "specialization": "Organic farming & bio-inputs",
        "qualification": "Ph.D. Organic Agriculture, BCKV West Bengal",
        "experienceYears": 9,
        "languages": ["Bengali", "Hindi", "English"],
        "rating": 4.8,
        "consultations": 610,
        "initials": "PS",
        "available": True,
    },
]

def generate_rule_based_advisory(crop: str, question: str) -> str:
    q_lower = question.lower()
    crop_lower = crop.lower()
    
    if "yellow" in q_lower or "leaf" in q_lower or "curl" in q_lower:
        if "cotton" in crop_lower:
            return "Yellowing and curl in cotton is typically caused by whiteflies transmitting Leaf Curl Virus or magnesium deficiency. Spray Imidacloprid 17.8% SL @ 0.3 ml/L or apply Magnesium Sulphate foliar spray @ 10g/L."
        elif "tomato" in crop_lower or "chilli" in crop_lower:
            return "Leaf curl in solanaceous crops is usually transmitted by thrips/whiteflies. Spray Neem oil (10,000 ppm) @ 2ml/L combined with Diafenthiuron 50 WP @ 1g/L in early morning."
        else:
            return "Yellow leaves often indicate Nitrogen deficiency or early fungal infection. Apply Zinc Sulphate 0.5% + Urea 1% foliar spray, and ensure proper soil drainage."
            
    if "pest" in q_lower or "worm" in q_lower or "borer" in q_lower or "caterpillar" in q_lower:
        return f"For borer/caterpillar infestation in {crop}, install pheromone traps @ 5 traps/acre. If larval damage exceeds 5%, apply Emamectin Benzoate 5% SG @ 0.4 g/L water during late evening."
        
    if "fungus" in q_lower or "rot" in q_lower or "blight" in q_lower or "spot" in q_lower:
        return f"For fungal blight/rot in {crop}, spray Mancozeb 75% WP @ 2.5 g/L or Azoxystrobin + Difenoconazole @ 1 ml/L. Avoid excess irrigation and thin dense canopy for aeration."
        
    if "fertilizer" in q_lower or "dose" in q_lower or "urea" in q_lower or "npk" in q_lower:
        return f"For optimal nutrient management in {crop}, apply balanced NPK according to Soil Health Card guidelines. Top-dress nitrogen in split doses at tillering/flowering rather than a single heavy application."
        
    if "water" in q_lower or "irrigate" in q_lower or "irrigation" in q_lower:
        return f"For {crop}, critical irrigation stages are crown root initiation, flowering, and grain/pod development. Avoid water stagnation and prefer drip/sprinkler methods."

    # General agronomic response
    return f"Agronomist review for {crop}: Ensure soil pH is tested between 6.5–7.5. Maintain balanced nutrition (NPK 4:2:1) with micro-nutrients, and monitor field moisture regularly."

class AdvisoryService:
    @staticmethod
    def get_experts() -> List[Dict[str, Any]]:
        return EXPERTS

    @staticmethod
    def get_questions(db: Session) -> List[Advisory]:
        rows = db.query(Advisory).all()
        # Sort so answered/unanswered organized, newest first
        rows.sort(
            key=lambda q: (1 if q.answer else 0, q.created_at or datetime.min),
            reverse=True
        )
        return rows

    @staticmethod
    def ask_question(
        db: Session,
        question: str,
        crop: str,
        asked_by_name: str,
        user_id: Optional[str] = None
    ) -> Advisory:
        advisory_id = generate_uid("q-")
        
        # Generate initial expert response using agronomic advisory engine
        rule_answer = generate_rule_based_advisory(crop, question)
        assigned_expert = EXPERTS[hash(crop) % len(EXPERTS)]["name"]
        
        advisory = Advisory(
            id=advisory_id,
            user_id=user_id,
            crop=crop,
            question=question.strip(),
            asked_by_name=asked_by_name.strip() or "Anonymous farmer",
            answer=rule_answer,
            answered_by=assigned_expert,
            created_at=datetime.utcnow(),
            answered_at=datetime.utcnow()
        )
        db.add(advisory)
        db.commit()
        db.refresh(advisory)
        return advisory

    @staticmethod
    def answer_question(
        db: Session,
        question_id: str,
        answer: str,
        expert_name: str
    ) -> Optional[Advisory]:
        advisory = db.query(Advisory).filter(Advisory.id == question_id).first()
        if not advisory:
            return None
        advisory.answer = answer.strip()
        advisory.answered_by = expert_name.strip()
        advisory.answered_at = datetime.utcnow()
        db.commit()
        db.refresh(advisory)
        return advisory

from typing import List, Dict, Any, Optional
from datetime import datetime
from sqlalchemy.orm import Session
from app.models.market_intelligence import MarketIntelligence


class MandiService:

    @staticmethod
    def get_prices(
        db: Session,
        search: Optional[str] = None,
        crop_name: Optional[str] = None,
        state: Optional[str] = None,
        mandi: Optional[str] = None,
        date: Optional[str] = None,
        sort: Optional[str] = "price-high"
    ) -> List[MarketIntelligence]:

        query = db.query(MarketIntelligence)

        if crop_name and crop_name.lower() != "all":
            query = query.filter(
                MarketIntelligence.crop.ilike(f"%{crop_name}%")
            )

        if state and state.lower() != "all":
            query = query.filter(
                MarketIntelligence.location.ilike(f"%{state}%")
            )

        if mandi and mandi.lower() != "all":
            query = query.filter(
                MarketIntelligence.market.ilike(f"%{mandi}%")
            )

        if date:
            try:
                parsed_date = datetime.strptime(date, "%Y-%m-%d").date()
                query = query.filter(MarketIntelligence.date == parsed_date)
            except ValueError:
                pass

        rows = query.all()

        if search:
            s = search.strip().lower()
            rows = [
                r for r in rows
                if s in r.crop.lower()
                or s in r.market.lower()
                or s in r.location.lower()
            ]

        if sort == "price-low":
            rows.sort(key=lambda r: r.current_price)
        elif sort == "change":
            rows.sort(key=lambda r: abs(r.price_change), reverse=True)
        else:
            rows.sort(key=lambda r: r.current_price, reverse=True)

        return rows

    @staticmethod
    def get_crop_trend(
        db: Session,
        crop_name: str
    ) -> Dict[str, Any]:

        rows = (
            db.query(MarketIntelligence)
            .filter(MarketIntelligence.crop.ilike(crop_name))
            .order_by(MarketIntelligence.date.asc())
            .all()
        )

        history = [
            {
                "date": r.date.isoformat(),
                "market": r.market,
                "price": float(r.current_price),
                "location": r.location,
                "trend": r.trend
            }
            for r in rows
        ]

        prices = [float(r.current_price) for r in rows]

        if prices:
            stats = {
                "latest": prices[-1],
                "min": min(prices),
                "max": max(prices),
                "avg": round(sum(prices) / len(prices), 2)
            }
        else:
            stats = {
                "latest": 0.0,
                "min": 0.0,
                "max": 0.0,
                "avg": 0.0
            }

        return {
            "cropName": crop_name,
            "history": history,
            "stats": stats
        }

    @staticmethod
    def get_top_movers(
        db: Session,
        count: int = 5
    ) -> List[MarketIntelligence]:

        rows = db.query(MarketIntelligence).all()

        rows.sort(
            key=lambda r: abs(r.price_change),
            reverse=True
        )

        return rows[:count]

    @staticmethod
    async def sync_external_agmarknet():
        """
        Integration hook for future live AGMARKNET/e-NAM synchronization.
        """
        pass
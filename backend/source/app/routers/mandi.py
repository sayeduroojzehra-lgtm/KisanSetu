from typing import Optional
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.market_intelligence import MarketIntelligence
from app.schemas.response import success_response
from app.services.mandi_service import MandiService


router = APIRouter(
    prefix="/api/mandi",
    tags=["Mandi Prices"]
)


def format_mandi_response(item: MarketIntelligence) -> dict:
    return {
        "id": item.id,
        "cropId": item.crop,
        "cropName": item.crop,
        "mandi": item.market,
        "district": item.location,
        "state": item.location,
        "minPrice": float(item.current_price),
        "maxPrice": float(item.current_price),
        "modalPrice": float(item.current_price),
        "unit": "quintal",
        "updatedOn": item.date.isoformat(),
        "trend": item.trend,
        "changePercent": float(item.price_change),
        "demand": item.demand,
        "arrivalQuantity": float(item.arrival_quantity),
    }


@router.get("/prices")
def get_mandi_prices(
    search: Optional[str] = None,
    crop: Optional[str] = None,
    cropName: Optional[str] = Query(None, alias="cropName"),
    crop_name: Optional[str] = None,
    state: Optional[str] = None,
    location: Optional[str] = None,
    mandi: Optional[str] = None,
    date: Optional[str] = None,
    sort: Optional[str] = "price-high",
    db: Session = Depends(get_db)
):
    selected_crop = crop or cropName or crop_name
    selected_state = state or location

    rows = MandiService.get_prices(
        db=db,
        search=search,
        crop_name=selected_crop,
        state=selected_state,
        mandi=mandi,
        date=date,
        sort=sort
    )

    return success_response(
        data=[format_mandi_response(r) for r in rows],
        message="Mandi prices retrieved successfully"
    )


@router.get("/prices/{crop_name}")
def get_crop_price_trend(
    crop_name: str,
    db: Session = Depends(get_db)
):
    trend_data = MandiService.get_crop_trend(
        db,
        crop_name
    )

    return success_response(
        data=trend_data,
        message=f"Price trend data for {crop_name} retrieved"
    )


@router.get("/crops")
def get_mandi_crop_names(
    db: Session = Depends(get_db)
):
    rows = (
        db.query(MarketIntelligence.crop)
        .distinct()
        .all()
    )

    crop_names = sorted(
        list(set(r[0] for r in rows))
    )

    return success_response(
        data=crop_names,
        message="Mandi commodity list retrieved"
    )


@router.get("/top-movers")
def get_top_movers(
    count: int = 5,
    db: Session = Depends(get_db)
):
    movers = MandiService.get_top_movers(
        db,
        count
    )

    return success_response(
        data=[format_mandi_response(m) for m in movers],
        message="Top price movers retrieved"
    )
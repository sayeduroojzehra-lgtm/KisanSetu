from datetime import datetime
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.listing import Listing
from app.models.crop import Crop
from app.models.user import User
from app.schemas.listing import ListingCreate, ListingUpdate
from app.schemas.response import success_response
from app.services.auth_service import get_current_user, generate_uid

router = APIRouter(prefix="/api/listings", tags=["Listings"])

def format_listing_response(item: Listing) -> dict:
    return {
        "id": item.id,
        "cropId": item.crop_id,
        "cropName": item.crop_name,
        "variety": item.variety,
        "quantity": float(item.quantity),
        "unit": item.unit,
        "pricePerUnit": float(item.price),
        "qualityGrade": item.quality_grade,
        "district": item.district,
        "state": item.state,
        "farmerId": item.farmer_id,
        "farmerName": item.farmer_name,
        "farmerPhone": item.farmer_phone,
        "description": item.description or "",
        "organic": bool(item.organic),
        "status": item.status,
        "listedAt": item.created_at.isoformat() if item.created_at else datetime.utcnow().isoformat(),
    }

@router.get("")
def get_listings(
    search: Optional[str] = None,
    category: Optional[str] = None,
    state: Optional[str] = None,
    organicOnly: Optional[bool] = Query(None, alias="organicOnly"),
    organic_only: Optional[bool] = None,
    sellerId: Optional[str] = Query(None, alias="sellerId"),
    seller_id: Optional[str] = None,
    status_filter: Optional[str] = Query(None, alias="status"),
    db: Session = Depends(get_db)
):
    query = db.query(Listing)
    
    target_seller = sellerId or seller_id
    if target_seller:
        query = query.filter(Listing.farmer_id == target_seller)
    else:
        # Default public marketplace only shows active
        query = query.filter(Listing.status == "active")
        
    if state and state != "all":
        query = query.filter(Listing.state == state)
        
    is_organic = organicOnly if organicOnly is not None else organic_only
    if is_organic:
        query = query.filter(Listing.organic == True)
        
    if category and category != "all":
        matching_crop_ids = [c.id for c in db.query(Crop).filter(Crop.category == category).all()]
        query = query.filter(Listing.crop_id.in_(matching_crop_ids))
        
    rows = query.order_by(Listing.created_at.desc()).all()
    
    if search:
        s = search.strip().lower()
        rows = [
            r for r in rows
            if (
                s in r.crop_name.lower() or
                s in r.variety.lower() or
                s in r.district.lower() or
                s in r.state.lower() or
                s in r.farmer_name.lower()
            )
        ]
        
    return success_response(
        data=[format_listing_response(r) for r in rows],
        message="Listings retrieved successfully"
    )

@router.get("/{listing_id}")
def get_listing(listing_id: str, db: Session = Depends(get_db)):
    listing = db.query(Listing).filter(Listing.id == listing_id).first()
    if not listing:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Listing not found"
        )
    return success_response(
        data=format_listing_response(listing),
        message="Listing retrieved successfully"
    )

@router.post("", status_code=status.HTTP_201_CREATED)
def create_listing(
    payload: ListingCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    crop_id = payload.cropId or payload.crop_id
    crop = db.query(Crop).filter(Crop.id == crop_id).first()
    if not crop:
        # Fallback search by name or create
        crop = db.query(Crop).first()
        crop_name = crop.name if crop else "Produce"
        crop_unit = crop.unit if crop else "quintal"
    else:
        crop_name = crop.name
        crop_unit = crop.unit
        
    price = payload.pricePerUnit if payload.pricePerUnit is not None else (payload.price or 0.0)
    grade = payload.qualityGrade or payload.quality_grade or "A"
    
    listing = Listing(
        id=generate_uid("lst-"),
        farmer_id=current_user.id,
        crop_id=crop_id or (crop.id if crop else "crop-1"),
        crop_name=crop_name,
        variety=payload.variety.strip(),
        quantity=payload.quantity,
        unit=payload.unit or crop_unit,
        price=price,
        quality_grade=grade,
        district=payload.district.strip(),
        state=payload.state.strip(),
        location=f"{payload.district}, {payload.state}",
        farmer_name=current_user.name,
        farmer_phone=current_user.phone,
        description=payload.description.strip() if payload.description else "",
        organic=bool(payload.organic),
        status="active",
        created_at=datetime.utcnow()
    )
    db.add(listing)
    db.commit()
    db.refresh(listing)
    
    return success_response(
        data=format_listing_response(listing),
        message="Produce listing created successfully"
    )

@router.put("/{listing_id}")
def update_listing(
    listing_id: str,
    payload: ListingUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    listing = db.query(Listing).filter(Listing.id == listing_id).first()
    if not listing:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Listing not found")
        
    if listing.farmer_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You can only modify your own listings"
        )
        
    if payload.variety is not None:
        listing.variety = payload.variety.strip()
    if payload.quantity is not None:
        listing.quantity = payload.quantity
    if payload.pricePerUnit is not None:
        listing.price = payload.pricePerUnit
    elif payload.price is not None:
        listing.price = payload.price
    if payload.qualityGrade is not None:
        listing.quality_grade = payload.qualityGrade
    elif payload.quality_grade is not None:
        listing.quality_grade = payload.quality_grade
    if payload.district is not None:
        listing.district = payload.district.strip()
    if payload.state is not None:
        listing.state = payload.state.strip()
    if payload.description is not None:
        listing.description = payload.description.strip()
    if payload.organic is not None:
        listing.organic = payload.organic
    if payload.status is not None:
        listing.status = payload.status
        
    db.commit()
    db.refresh(listing)
    return success_response(
        data=format_listing_response(listing),
        message="Listing updated successfully"
    )

@router.patch("/{listing_id}/sold")
def toggle_sold_status(
    listing_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    listing = db.query(Listing).filter(Listing.id == listing_id).first()
    if not listing:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Listing not found")
        
    if listing.farmer_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You can only modify your own listings"
        )
        
    listing.status = "sold" if listing.status == "active" else "active"
    db.commit()
    db.refresh(listing)
    return success_response(
        data=format_listing_response(listing),
        message=f"Listing marked as {listing.status}"
    )

@router.delete("/{listing_id}")
def delete_listing(
    listing_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    listing = db.query(Listing).filter(Listing.id == listing_id).first()
    if not listing:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Listing not found")
        
    if listing.farmer_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You can only delete your own listings"
        )
        
    db.delete(listing)
    db.commit()
    return success_response(
        data={"id": listing_id},
        message="Listing deleted successfully"
    )

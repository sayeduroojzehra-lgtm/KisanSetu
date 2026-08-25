from typing import Generic, TypeVar, Optional, Any
from pydantic import BaseModel

T = TypeVar("T")

class APIResponse(BaseModel, Generic[T]):
    success: bool = True
    data: Optional[T] = None
    message: str = "Success"

def success_response(data: Any = None, message: str = "Operation successful") -> dict:
    return {
        "success": True,
        "data": data,
        "message": message
    }

def error_response(message: str = "An error occurred", data: Any = None) -> dict:
    return {
        "success": False,
        "data": data,
        "message": message
    }

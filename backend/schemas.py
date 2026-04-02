from pydantic import BaseModel

class DesignRequest(BaseModel):
    brand_name: str
    description: str

class DesignResponse(BaseModel):
    primary: str
    secondary: str
    bg: str
    text: str
    radius: int
    font: str
    explanation: str
from datetime import datetime

from pydantic import BaseModel,EmailStr,ConfigDict,Field


# Data need for user regestratiopn
class UserRegister(BaseModel):

    full_name: str = Field (
        min_length=2,
        max_length=100
    ) 


    email: EmailStr

    password : str = Field(
        min_length=2,
        max_length=100
    )


# data required when login

class UserLogin(BaseModel):

    email: EmailStr

    password : str = Field(
        min_length=8,
        max_length=15
    )

# Data returned after successful registration

class UserResponse(BaseModel):

    id : int
    full_name : str
    email: EmailStr
    role: str
    is_active: bool
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


# Data returned after successful login
class TokenResponse(BaseModel):

    access_token: str
    token_type: str

from fastapi import APIRouter,Depends,HTTPException,status
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.core.dependencies import get_current_user

from app.database.connection import get_db
from app.database.models import User

from app.schemas.user import (

    UserRegister,
    UserLogin,
    UserResponse,
    TokenResponse
)


from app.core.security import (
    hash_password,
    verify_password,
    create_access_token
)

# Create authentication router 

router = APIRouter(
    prefix="/api/v1/auth",
    tags= ["Authentication"]
    )

@router.post(
    "/register",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED
)

def regester_user(
    user_data : UserRegister,
    db : Session = Depends(get_db)
):

    email = str(user_data.email).lower()


    # checkin if the user exists

    existing_user = db.scalar(
        select(User).where(User.email == email)
    )

    if existing_user :
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An Account with the same mail alrsdy exists !"
        )

    hashed_password = hash_password(user_data.password)

    # Crate a new user 

    new_user = User(
        full_name = user_data.full_name.strip(),
        email = email,
        hashed_password = hashed_password
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user

@router.post(
    "/login",
    response_model=TokenResponse
)

def login_user(
    login_data : UserLogin,
    db : Session = Depends(get_db)
):
    email = str(login_data.email).lower()

    # find user in database

    user = db.scalar(
        select(User).where(User.email == email)
    )

    # check email and password

    if not user or not verify_password(
        login_data.password,
        user.hashed_password
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="this account is in active !"
        )

    # Create jwt token
    

    access_token = create_access_token(
        data={"sub" : str(user.id)}
    )

    return{
        "access_token" : access_token,
        "token_type" : "bearer"
    }

@router.get ("/me", response_model = UserResponse )

def  get_my_profile(
    current_user : User = Depends(get_current_user)
):

    return current_user
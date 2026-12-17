
import jwt

from app.core.security import (
    hash_password,
    verify_password,
    create_access_token,
    SECRET_KEY,
    ALGORITHM
)


# TEST 1: Password hashing
password = "MyPassword123"

hashed = hash_password(password)

print("\n--- PASSWORD HASHING ---")
print("Original password:", password)
print("Hashed password:", hashed)


# TEST 2: Password verification
print("\n--- PASSWORD VERIFICATION ---")

correct_password = verify_password(
    "MyPassword123",
    hashed
)

wrong_password = verify_password(
    "WrongPassword123",
    hashed
)

print("Correct password:", correct_password)
print("Wrong password:", wrong_password)


# TEST 3: JWT token generation
print("\n--- JWT TOKEN ---")

token = create_access_token(
    data={"sub": "15"}
)

print("JWT token generated successfully!")


# TEST 4: JWT token verification
decoded_token = jwt.decode(
    token,
    SECRET_KEY,
    algorithms=[ALGORITHM]
)

print("\n--- DECODED TOKEN ---")
print("User ID:", decoded_token["sub"])
print("Expiration:", decoded_token["exp"])

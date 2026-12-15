from sqlalchemy import text

from app.database.connection import engine

try:
    with engine.connect() as connection:
        results = connection.execute(text("SELECT 1"))


        print("DB Connected successfully !")
        print("Test result !",results.scalar())

except Exception as error:
    print("DB Connection Failed !")
    print(error)
from getpass import getpass

from app.database import SessionLocal
from app.models import User
from app.services.security import hash_password


db = SessionLocal()

try:
    name = input("Enter admin name: ")
    email = input("Enter admin email: ").strip().lower()
    password = getpass("Enter admin password: ")

    existing_user = db.query(User).filter(
        User.email == email
    ).first()

    if existing_user:
        print("An account with this email already exists.")
    else:
        admin = User(
            full_name=name,
            email=email,
            password_hash=hash_password(password),
            role="admin"
        )

        db.add(admin)
        db.commit()

        print("Admin account created successfully!")

finally:
    db.close()
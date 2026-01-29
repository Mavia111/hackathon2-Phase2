from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager
from flask_cors import CORS
import os

# Initialize extensions
db = SQLAlchemy()
jwt = JWTManager()

def create_app():
    app = Flask(__name__)

    # Configuration
    app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'your-secret-key-change-in-production')
    app.config['SQLALCHEMY_DATABASE_URI'] = os.environ.get('DATABASE_URL', 'sqlite:///todo_app.db')
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    app.config['JWT_SECRET_KEY'] = os.environ.get('JWT_SECRET_KEY', 'your-jwt-secret-string-change-in-production')
    app.config['JWT_ACCESS_TOKEN_EXPIRES'] = 3600  # 1 hour

    # Initialize extensions with app
    db.init_app(app)
    jwt.init_app(app)

    # Enable CORS
    CORS(app, origins=os.environ.get('FRONTEND_URL', 'http://localhost:3000'))

    # Register blueprints
    from .routes import routes
    app.register_blueprint(routes)

    # Import models after db initialization to avoid circular imports
    from .models.user import User
    from .models.task import Task

    # Create tables
    with app.app_context():
        db.create_all()

    return app
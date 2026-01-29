from flask import jsonify, request
from functools import wraps
from flask_jwt_extended import verify_jwt_in_request, get_jwt_identity
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime, timedelta
from .models.user import User
from . import db
import os
import jwt


def create_access_token(user_id):
    """
    Create a JWT access token for the given user ID.
    """
    payload = {
        'user_id': user_id,
        'exp': datetime.utcnow() + timedelta(hours=24),
        'iat': datetime.utcnow()
    }
    secret = os.getenv('JWT_SECRET_KEY', 'your-secret-key-change-in-production')
    return jwt.encode(payload, secret, algorithm='HS256')


def decode_access_token(token):
    """
    Decode a JWT access token and return the user ID.
    """
    try:
        secret = os.getenv('JWT_SECRET_KEY', 'your-secret-key-change-in-production')
        payload = jwt.decode(token, secret, algorithms=['HS256'])
        return payload['user_id']
    except jwt.ExpiredSignatureError:
        return None
    except jwt.InvalidTokenError:
        return None


def login_user(email, password):
    """
    Authenticate user and return token if successful.
    """
    user = User.query.filter_by(email=email).first()

    if user and check_password_hash(user.password_hash, password):
        token = create_access_token(user.id)
        return {
            'access_token': token,
            'user': user.to_dict()
        }, 200

    return {'error': 'Invalid credentials'}, 401


def register_user(email, password, username=None, name=None):
    """
    Register a new user.
    Accepts either username or name parameter for flexibility.
    """
    # Use name if username is not provided
    user_username = username or name

    if not user_username:
        return {'error': 'Username or name is required'}, 400

    existing_user = User.query.filter((User.email == email) | (User.username == user_username)).first()

    if existing_user:
        return {'error': 'Email or username already exists'}, 400

    password_hash = generate_password_hash(password, method='pbkdf2:sha256')
    user = User(
        email=email,
        password_hash=password_hash,
        username=user_username
    )

    db.session.add(user)
    db.session.commit()

    token = create_access_token(user.id)
    return {
        'access_token': token,
        'user': user.to_dict()
    }, 201


def token_required(f):
    """
    Decorator to require a valid JWT token for protected routes.
    """
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None

        if 'Authorization' in request.headers:
            auth_header = request.headers['Authorization']
            try:
                token = auth_header.split(" ")[1]  # Bearer <token>
            except IndexError:
                return {'error': 'Invalid token format'}, 400

        if not token:
            return {'error': 'Token is missing'}, 401

        user_id = decode_access_token(token)

        if not user_id:
            return {'error': 'Token is invalid or expired'}, 401

        # Add user_id to the request context for use in route handlers
        request.current_user_id = user_id

        return f(*args, **kwargs)

    return decorated


def get_current_user():
    """
    Get the current user from the token.
    """
    token = None

    if 'Authorization' in request.headers:
        auth_header = request.headers['Authorization']
        try:
            token = auth_header.split(" ")[1]  # Bearer <token>
        except IndexError:
            return None

    if not token:
        return None

    user_id = decode_access_token(token)

    if not user_id:
        return None

    return User.query.get(user_id)
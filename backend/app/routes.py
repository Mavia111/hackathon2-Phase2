from flask import Blueprint, request, jsonify
from .auth import login_user, register_user, token_required, get_current_user
from .models.task import Task
from . import db
import uuid


routes = Blueprint('routes', __name__)


@routes.route('/health', methods=['GET'])
def health_check():
    """
    Health check endpoint to verify the application is running.
    """
    return jsonify({
        'status': 'healthy',
        'message': 'Todo API is running'
    })


@routes.route('/auth/register', methods=['POST'])
def register():
    """
    Register a new user.
    """
    try:
        data = request.get_json()

        if not data or 'email' not in data or 'password' not in data:
            return jsonify({'error': 'Email and password are required'}), 400

        # Handle both 'username' and 'name' parameters for flexibility
        if 'username' not in data and 'name' not in data:
            return jsonify({'error': 'Username or name is required'}), 400

        username = data.get('username') or data.get('name')
        result, status_code = register_user(data['email'], data['password'], username=username)
        return jsonify(result), status_code

    except Exception as e:
        return jsonify({'error': 'Registration failed', 'details': str(e)}), 500


@routes.route('/api/auth/signup', methods=['POST'])
def signup():
    """
    Register a new user (alternative endpoint for frontend compatibility).
    """
    try:
        data = request.get_json()

        if not data or 'email' not in data or 'password' not in data or 'name' not in data:
            return jsonify({'error': 'Email, password, and name are required'}), 400

        # Use name as username for this endpoint
        result, status_code = register_user(data['email'], data['password'], data['name'])
        return jsonify(result), status_code

    except Exception as e:
        return jsonify({'error': 'Signup failed', 'details': str(e)}), 500


@routes.route('/api/auth/register', methods=['POST'])
def api_register():
    """
    Register a new user (another alternative endpoint for frontend compatibility).
    """
    try:
        data = request.get_json()

        if not data or 'email' not in data or 'password' not in data or 'name' not in data:
            return jsonify({'error': 'Email, password, and name are required'}), 400

        # Use name as username for this endpoint
        result, status_code = register_user(data['email'], data['password'], data['name'])
        return jsonify(result), status_code

    except Exception as e:
        return jsonify({'error': 'Registration failed', 'details': str(e)}), 500


@routes.route('/auth/login', methods=['POST'])
def login():
    """
    Authenticate user and return JWT token.
    """
    try:
        data = request.get_json()

        if not data or 'email' not in data or 'password' not in data:
            return jsonify({'error': 'Email and password are required'}), 400

        result, status_code = login_user(data['email'], data['password'])
        return jsonify(result), status_code

    except Exception as e:
        return jsonify({'error': 'Login failed', 'details': str(e)}), 500


@routes.route('/api/auth/login', methods=['POST'])
def api_login():
    """
    Authenticate user and return JWT token (alternative endpoint for frontend compatibility).
    """
    try:
        data = request.get_json()

        if not data or 'email' not in data or 'password' not in data:
            return jsonify({'error': 'Email and password are required'}), 400

        result, status_code = login_user(data['email'], data['password'])
        return jsonify(result), status_code

    except Exception as e:
        return jsonify({'error': 'Login failed', 'details': str(e)}), 500


@routes.route('/auth/me', methods=['GET'])
def get_user():
    """
    Get current authenticated user information.
    """
    try:
        user = get_current_user()

        if not user:
            return jsonify({'error': 'Authentication required'}), 401

        return jsonify(user.to_dict()), 200

    except Exception as e:
        return jsonify({'error': 'Failed to get user info', 'details': str(e)}), 500


@routes.route('/api/auth/logout', methods=['POST'])
def api_logout():
    """
    Logout endpoint for frontend compatibility (currently just returns success).
    Actual token invalidation would happen on the frontend side.
    """
    try:
        # In a real implementation, you might want to add the token to a blacklist
        # For now, just return success to let the frontend clear its local state
        return jsonify({'message': 'Logged out successfully'}), 200

    except Exception as e:
        return jsonify({'error': 'Logout failed', 'details': str(e)}), 500


@routes.route('/api/<user_id>/tasks', methods=['GET'])
@token_required
def get_tasks(user_id):
    """
    Get all tasks for the authenticated user.
    """
    try:
        # Verify that the user_id in the token matches the one in the URL
        if str(request.current_user_id) != str(user_id):
            return jsonify({'error': 'Unauthorized access to user tasks'}), 403

        # Get pagination parameters
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 10, type=int)

        # Limit per_page to prevent abuse
        per_page = min(per_page, 100)

        # Query tasks for the specific user
        tasks_query = Task.query.filter_by(user_id=user_id)

        # Apply pagination
        tasks = tasks_query.paginate(
            page=page,
            per_page=per_page,
            error_out=False
        )

        return jsonify({
            'tasks': [task.to_dict() for task in tasks.items],
            'pagination': {
                'page': page,
                'pages': tasks.pages,
                'per_page': per_page,
                'total': tasks.total
            }
        }), 200

    except Exception as e:
        return jsonify({'error': 'Failed to retrieve tasks', 'details': str(e)}), 500


@routes.route('/api/<user_id>/tasks', methods=['POST'])
@token_required
def create_task(user_id):
    """
    Create a new task for the authenticated user.
    """
    try:
        # Verify that the user_id in the token matches the one in the URL
        if str(request.current_user_id) != str(user_id):
            return jsonify({'error': 'Unauthorized access to user tasks'}), 403

        data = request.get_json()

        if not data or 'title' not in data:
            return jsonify({'error': 'Title is required'}), 400

        task = Task(
            title=data.get('title'),
            description=data.get('description', ''),
            completed=data.get('completed', False),
            user_id=user_id
        )

        db.session.add(task)
        db.session.commit()

        return jsonify(task.to_dict()), 201

    except Exception as e:
        db.session.rollback()
        return jsonify({'error': 'Failed to create task', 'details': str(e)}), 500


@routes.route('/api/<user_id>/tasks/<task_id>', methods=['GET'])
@token_required
def get_task(user_id, task_id):
    """
    Get a specific task for the authenticated user.
    """
    try:
        # Verify that the user_id in the token matches the one in the URL
        if str(request.current_user_id) != str(user_id):
            return jsonify({'error': 'Unauthorized access to user tasks'}), 403

        task = Task.query.filter_by(id=task_id, user_id=user_id).first()

        if not task:
            return jsonify({'error': 'Task not found'}), 404

        return jsonify(task.to_dict()), 200

    except Exception as e:
        return jsonify({'error': 'Failed to retrieve task', 'details': str(e)}), 500


@routes.route('/api/<user_id>/tasks/<task_id>', methods=['PUT'])
@token_required
def update_task(user_id, task_id):
    """
    Update a specific task for the authenticated user.
    """
    try:
        # Verify that the user_id in the token matches the one in the URL
        if str(request.current_user_id) != str(user_id):
            return jsonify({'error': 'Unauthorized access to user tasks'}), 403

        task = Task.query.filter_by(id=task_id, user_id=user_id).first()

        if not task:
            return jsonify({'error': 'Task not found'}), 404

        data = request.get_json()

        # Update task fields if provided in the request
        if 'title' in data:
            task.title = data['title']
        if 'description' in data:
            task.description = data['description']
        if 'completed' in data:
            task.completed = data['completed']

        db.session.commit()

        return jsonify(task.to_dict()), 200

    except Exception as e:
        db.session.rollback()
        return jsonify({'error': 'Failed to update task', 'details': str(e)}), 500


@routes.route('/api/<user_id>/tasks/<task_id>', methods=['DELETE'])
@token_required
def delete_task(user_id, task_id):
    """
    Delete a specific task for the authenticated user.
    """
    try:
        # Verify that the user_id in the token matches the one in the URL
        if str(request.current_user_id) != str(user_id):
            return jsonify({'error': 'Unauthorized access to user tasks'}), 403

        task = Task.query.filter_by(id=task_id, user_id=user_id).first()

        if not task:
            return jsonify({'error': 'Task not found'}), 404

        db.session.delete(task)
        db.session.commit()

        return jsonify({'message': 'Task deleted successfully'}), 200

    except Exception as e:
        db.session.rollback()
        return jsonify({'error': 'Failed to delete task', 'details': str(e)}), 500


@routes.route('/api/<user_id>/tasks/<task_id>/complete', methods=['PATCH'])
@token_required
def toggle_task_completion(user_id, task_id):
    """
    Toggle the completion status of a specific task for the authenticated user.
    """
    try:
        # Verify that the user_id in the token matches the one in the URL
        if str(request.current_user_id) != str(user_id):
            return jsonify({'error': 'Unauthorized access to user tasks'}), 403

        task = Task.query.filter_by(id=task_id, user_id=user_id).first()

        if not task:
            return jsonify({'error': 'Task not found'}), 404

        # Toggle the completion status
        task.completed = not task.completed

        db.session.commit()

        return jsonify(task.to_dict()), 200

    except Exception as e:
        db.session.rollback()
        return jsonify({'error': 'Failed to update task completion status', 'details': str(e)}), 500
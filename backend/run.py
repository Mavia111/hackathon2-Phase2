from app import create_app

app = create_app()

@app.route('/')
def health_check():
    return {'status': 'healthy', 'message': 'Todo API is running'}

@app.route('/health')
def health_alt():
    return {'status': 'healthy', 'message': 'Todo API is running'}

# For local development
if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=8000)

# Export the app for Vercel
application = app
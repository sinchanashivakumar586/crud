from flask import render_template, request, jsonify, current_app as app
from application import services

@app.route('/')
def index():
    try:
        users = services.get_all_users()
        return render_template("index.html", users=users)
    except Exception as e:
        print("Error fetching users:", e)
        return render_template("index.html", users=[])

@app.route('/add', methods=['POST'])
def add_user():
    try:
        data = request.json
        res = services.add_user(data)
        return jsonify({"status": "success", "data": res})
    except Exception as e:
        print("Error adding user:", e)
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route('/delete/<int:id>', methods=['DELETE'])
def delete_user(id):
    try:
        services.delete_user(id)
        return jsonify({"status": "deleted"})
    except Exception as e:
        print("Error deleting user:", e)
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route('/update/<int:id>', methods=['PUT'])
def update_user(id):
    try:
        data = request.json
        services.update_user(id, data)
        return jsonify({"status": "updated"})
    except Exception as e:
        print("Error updating user:", e)
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route('/ask', methods=['POST'])
def ask_ai():
    data = request.json
    if not data or 'query' not in data:
        return jsonify({"error": "No query provided"}), 400
    
    try:
        users_data = services.get_all_users()
        ai_response = services.ask_ai_service(data['query'], users_data)
        return jsonify({"response": ai_response})
    except Exception as e:
        print("Error with AI service:", e)
        return jsonify({"error": str(e)}), 500

from supabase import create_client
from flask import current_app
import requests

def get_supabase_client():
    url = current_app.config['SUPABASE_URL']
    key = current_app.config['SUPABASE_KEY']
    return create_client(url, key)

def get_all_users():
    client = get_supabase_client()
    response = client.table("users").select("*").execute()
    return response.data

def add_user(data):
    client = get_supabase_client()
    response = client.table("users").insert(data).execute()
    return response.data

def delete_user(user_id):
    client = get_supabase_client()
    client.table("users").delete().eq("id", user_id).execute()

def update_user(user_id, data):
    client = get_supabase_client()
    client.table("users").update(data).eq("id", user_id).execute()

def ask_ai_service(query, context_data):
    url = current_app.config['AI_SERVICE_URL']
    prompt = f"""You are a strict data assistant. You ONLY answer questions related to the following user database. Do not answer anything else. If a question is unrelated to the provided data, say 'I can only assist with questions about our user database.'.

Data Context:
{context_data}

User Question: {query}
Answer:"""

    response = requests.post(url, json={
        "model": "tinyllama",
        "prompt": prompt,
        "stream": False
    })
    response.raise_for_status()
    return response.json().get('response', '')

import os
from dotenv import load_dotenv
from supabase import create_client

load_dotenv()
url = os.getenv('SUPABASE_URL')
key = os.getenv('SUPABASE_KEY')
supabase = create_client(url, key)

try:
    res = supabase.table('users').insert({'name':'test', 'email':'test@test.com', 'password':'123'}).execute()
    print('SUCCESS:', res.data)
except Exception as e:
    print('ERROR:', e)

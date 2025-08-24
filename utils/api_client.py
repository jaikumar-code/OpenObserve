import os
import requests
from typing import Optional
from requests.auth import HTTPBasicAuth
from dotenv import load_dotenv

load_dotenv()

class APIClient:
    def __init__(self, base_url: Optional[str] = None):
        self.base_url = base_url or os.getenv('BASE_URL', 'http://localhost:5080/api')
        self.org_id = os.getenv('ORG_ID', 'default')
        self.username = 'jaikumar.j14@gmail.com'
        self.password = 'Complexpass#123'

        self.session = requests.Session()
        self.session.headers.update({'Content-Type': 'application/json'})
        self.auth = HTTPBasicAuth(self.username, self.password)

    def get(self, endpoint: str, params: Optional[dict] = None):
        url = f"{self.base_url}/{self.org_id}{endpoint}"
        return self.session.get(url, params=params, auth=self.auth, verify=False)

    def post(self, endpoint: str, json_body: Optional[dict] = None):
        url = f"{self.base_url}/{self.org_id}{endpoint}"
        return self.session.post(url, json=json_body, auth=self.auth, verify=False)

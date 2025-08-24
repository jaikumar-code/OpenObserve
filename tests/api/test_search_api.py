import pytest
from utils.api_client import APIClient

@pytest.fixture(scope='session')
def api():
    return APIClient()

def test_search_api_status_and_payload(api):
    # Search using basic wildcard query
    #params = {'q': '*'}
    response = api.get('/_search')

    # ✅ Validate status code
    assert response.status_code == 200, f"Unexpected status: {response.status_code} -> {response.text}"

    # ✅ Validate response structure
    data = response.json()
    assert data is not None, 'Response JSON is None'
    assert isinstance(data, dict), 'Response is not a JSON object'
    assert bool(data), 'Response JSON is empty'
    assert 'hits' in data, "'hits' key missing in response"
    assert isinstance(data['hits'], list), "'hits' is not a list"

    # ✅ Optional: Ensure there is at least one result
    assert len(data['hits']) > 0, "Expected non-empty hits list"

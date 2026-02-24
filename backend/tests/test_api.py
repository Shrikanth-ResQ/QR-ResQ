import pytest
import requests
import os

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "").rstrip("/")


class TestHealthCheck:
    def test_api_root(self):
        r = requests.get(f"{BASE_URL}/api/")
        assert r.status_code == 200
        data = r.json()
        assert data.get("status") == "ok"


class TestContactForm:
    def test_contact_submit(self):
        payload = {"name": "TEST_User", "email": "test@example.com", "phone": "9999999999", "message": "Test message"}
        r = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert r.status_code == 200
        data = r.json()
        assert data.get("success") is True

    def test_contact_missing_field(self):
        payload = {"name": "TEST_User", "email": "test@example.com"}
        r = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert r.status_code == 422


class TestPartnerForm:
    def test_partner_submit(self):
        payload = {"name": "TEST_Partner", "business": "Test Biz", "city": "Bangalore", "phone": "8888888888", "email": "partner@example.com", "message": "Interested"}
        r = requests.post(f"{BASE_URL}/api/partner", json=payload)
        assert r.status_code == 200
        data = r.json()
        assert data.get("success") is True

    def test_partner_missing_field(self):
        payload = {"name": "TEST_Partner"}
        r = requests.post(f"{BASE_URL}/api/partner", json=payload)
        assert r.status_code == 422


class TestInquiries:
    def test_get_all_inquiries(self):
        r = requests.get(f"{BASE_URL}/api/inquiries")
        assert r.status_code == 200
        assert isinstance(r.json(), list)

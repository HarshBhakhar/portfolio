#!/usr/bin/env python3
"""
Backend API Testing for Harsh Bhakhar's Portfolio Website
Tests the contact form API endpoints
"""

import requests
import json
import sys
from datetime import datetime

# Backend URL from frontend/.env
BASE_URL = "https://career-canvas-51.preview.emergentagent.com/api"

class ContactAPITester:
    def __init__(self):
        self.base_url = BASE_URL
        self.test_results = []
        self.created_message_ids = []
        
    def log_test(self, test_name, success, details):
        """Log test results"""
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} {test_name}")
        if details:
            print(f"   Details: {details}")
        
        self.test_results.append({
            'test': test_name,
            'success': success,
            'details': details,
            'timestamp': datetime.now().isoformat()
        })
    
    def test_contact_submission_valid(self):
        """Test POST /api/contact with valid data"""
        print("\n=== Testing Contact Form Submission (Valid Data) ===")
        
        valid_data = {
            "name": "John Doe",
            "email": "john@example.com", 
            "subject": "Collaboration Opportunity",
            "message": "I would like to discuss a project with you"
        }
        
        try:
            response = requests.post(f"{self.base_url}/contact", json=valid_data, timeout=10)
            
            if response.status_code == 201:
                data = response.json()
                
                # Check response structure
                required_fields = ['success', 'message', 'id']
                missing_fields = [field for field in required_fields if field not in data]
                
                if missing_fields:
                    self.log_test("Valid Contact Submission", False, 
                                f"Missing fields in response: {missing_fields}")
                    return False
                
                if data.get('success') == True and data.get('id'):
                    self.created_message_ids.append(data['id'])
                    self.log_test("Valid Contact Submission", True, 
                                f"Message created with ID: {data['id']}")
                    return True
                else:
                    self.log_test("Valid Contact Submission", False, 
                                f"Invalid response structure: {data}")
                    return False
            else:
                self.log_test("Valid Contact Submission", False, 
                            f"HTTP {response.status_code}: {response.text}")
                return False
                
        except requests.exceptions.RequestException as e:
            self.log_test("Valid Contact Submission", False, f"Request failed: {str(e)}")
            return False
    
    def test_contact_validation_errors(self):
        """Test POST /api/contact with validation errors"""
        print("\n=== Testing Contact Form Validation ===")
        
        validation_tests = [
            {
                "name": "Name too short",
                "data": {
                    "name": "J",  # 1 char - should fail (min 2)
                    "email": "john@example.com",
                    "subject": "Valid Subject",
                    "message": "This is a valid message with enough characters"
                },
                "expected_error": "name"
            },
            {
                "name": "Invalid email format", 
                "data": {
                    "name": "John Doe",
                    "email": "invalid-email",  # Invalid format
                    "subject": "Valid Subject",
                    "message": "This is a valid message with enough characters"
                },
                "expected_error": "email"
            },
            {
                "name": "Subject too short",
                "data": {
                    "name": "John Doe",
                    "email": "john@example.com", 
                    "subject": "Hi",  # 2 chars - should fail (min 5)
                    "message": "This is a valid message with enough characters"
                },
                "expected_error": "subject"
            },
            {
                "name": "Message too short",
                "data": {
                    "name": "John Doe",
                    "email": "john@example.com",
                    "subject": "Valid Subject",
                    "message": "Short"  # 5 chars - should fail (min 10)
                },
                "expected_error": "message"
            }
        ]
        
        all_passed = True
        
        for test in validation_tests:
            try:
                response = requests.post(f"{self.base_url}/contact", json=test["data"], timeout=10)
                
                # Should return 422 for validation errors
                if response.status_code == 422:
                    self.log_test(f"Validation: {test['name']}", True, 
                                f"Correctly rejected with HTTP 422")
                else:
                    self.log_test(f"Validation: {test['name']}", False, 
                                f"Expected HTTP 422, got {response.status_code}: {response.text}")
                    all_passed = False
                    
            except requests.exceptions.RequestException as e:
                self.log_test(f"Validation: {test['name']}", False, f"Request failed: {str(e)}")
                all_passed = False
        
        return all_passed
    
    def test_get_all_messages(self):
        """Test GET /api/contact - retrieve all messages"""
        print("\n=== Testing Get All Contact Messages ===")
        
        try:
            response = requests.get(f"{self.base_url}/contact", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                
                if isinstance(data, list):
                    # Check if our created message is in the list
                    if self.created_message_ids:
                        found_message = False
                        for message in data:
                            if message.get('id') in self.created_message_ids:
                                found_message = True
                                break
                        
                        if found_message:
                            self.log_test("Get All Messages", True, 
                                        f"Retrieved {len(data)} messages, including our test message")
                        else:
                            self.log_test("Get All Messages", False, 
                                        f"Retrieved {len(data)} messages, but our test message not found")
                            return False
                    else:
                        self.log_test("Get All Messages", True, 
                                    f"Retrieved {len(data)} messages")
                    
                    # Check sorting (newest first) if we have multiple messages
                    if len(data) > 1:
                        dates_sorted = True
                        for i in range(len(data) - 1):
                            current_date = data[i].get('created_at', '')
                            next_date = data[i + 1].get('created_at', '')
                            if current_date < next_date:
                                dates_sorted = False
                                break
                        
                        if dates_sorted:
                            self.log_test("Message Sorting", True, "Messages sorted by newest first")
                        else:
                            self.log_test("Message Sorting", False, "Messages not properly sorted")
                    
                    return True
                else:
                    self.log_test("Get All Messages", False, f"Expected list, got: {type(data)}")
                    return False
            else:
                self.log_test("Get All Messages", False, 
                            f"HTTP {response.status_code}: {response.text}")
                return False
                
        except requests.exceptions.RequestException as e:
            self.log_test("Get All Messages", False, f"Request failed: {str(e)}")
            return False
    
    def test_get_message_count(self):
        """Test GET /api/contact/count - get message counts"""
        print("\n=== Testing Get Message Count ===")
        
        try:
            response = requests.get(f"{self.base_url}/contact/count", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                
                # Check response structure
                required_fields = ['total', 'unread', 'read']
                missing_fields = [field for field in required_fields if field not in data]
                
                if missing_fields:
                    self.log_test("Get Message Count", False, 
                                f"Missing fields in response: {missing_fields}")
                    return False
                
                # Validate counts are numbers and make sense
                total = data.get('total', 0)
                unread = data.get('unread', 0)
                read = data.get('read', 0)
                
                if not all(isinstance(x, int) and x >= 0 for x in [total, unread, read]):
                    self.log_test("Get Message Count", False, 
                                f"Invalid count values: total={total}, unread={unread}, read={read}")
                    return False
                
                if total != (unread + read):
                    self.log_test("Get Message Count", False, 
                                f"Count mismatch: total={total} != unread={unread} + read={read}")
                    return False
                
                self.log_test("Get Message Count", True, 
                            f"Counts: total={total}, unread={unread}, read={read}")
                return True
            else:
                self.log_test("Get Message Count", False, 
                            f"HTTP {response.status_code}: {response.text}")
                return False
                
        except requests.exceptions.RequestException as e:
            self.log_test("Get Message Count", False, f"Request failed: {str(e)}")
            return False
    
    def test_mongodb_persistence(self):
        """Test that data persists in MongoDB by checking if submitted message appears in GET"""
        print("\n=== Testing MongoDB Persistence ===")
        
        if not self.created_message_ids:
            self.log_test("MongoDB Persistence", False, "No messages created to verify persistence")
            return False
        
        try:
            # Get all messages
            response = requests.get(f"{self.base_url}/contact", timeout=10)
            
            if response.status_code == 200:
                messages = response.json()
                
                # Look for our created message
                for message in messages:
                    if message.get('id') in self.created_message_ids:
                        # Verify the data matches what we sent
                        if (message.get('name') == 'John Doe' and 
                            message.get('email') == 'john@example.com' and
                            message.get('subject') == 'Collaboration Opportunity'):
                            self.log_test("MongoDB Persistence", True, 
                                        f"Message persisted correctly in database")
                            return True
                
                self.log_test("MongoDB Persistence", False, 
                            "Created message not found in database")
                return False
            else:
                self.log_test("MongoDB Persistence", False, 
                            f"Failed to retrieve messages: HTTP {response.status_code}")
                return False
                
        except requests.exceptions.RequestException as e:
            self.log_test("MongoDB Persistence", False, f"Request failed: {str(e)}")
            return False
    
    def run_all_tests(self):
        """Run all tests in sequence"""
        print(f"🚀 Starting Backend API Tests for Contact Form")
        print(f"Backend URL: {self.base_url}")
        print("=" * 60)
        
        # Test sequence
        tests = [
            self.test_contact_submission_valid,
            self.test_contact_validation_errors,
            self.test_get_all_messages,
            self.test_get_message_count,
            self.test_mongodb_persistence
        ]
        
        passed = 0
        total = len(tests)
        
        for test in tests:
            try:
                if test():
                    passed += 1
            except Exception as e:
                print(f"❌ Test {test.__name__} failed with exception: {str(e)}")
        
        # Summary
        print("\n" + "=" * 60)
        print(f"📊 TEST SUMMARY")
        print(f"Passed: {passed}/{total}")
        print(f"Success Rate: {(passed/total)*100:.1f}%")
        
        if passed == total:
            print("🎉 All tests passed!")
            return True
        else:
            print("⚠️  Some tests failed - see details above")
            return False


def main():
    """Main test runner"""
    tester = ContactAPITester()
    success = tester.run_all_tests()
    
    # Exit with appropriate code
    sys.exit(0 if success else 1)


if __name__ == "__main__":
    main()
# Portfolio Website - Backend Integration Contracts

## Overview
This document outlines the API contracts and integration plan for Harsh Bhakhar's portfolio website.

## Current State (Frontend Only)
- All data is in `/app/frontend/src/data/mock.js`
- Contact form does mock submission with toast notification
- No database persistence

## Backend Implementation Plan

### 1. Database Models

#### Contact Messages Model
```python
{
    "_id": ObjectId,
    "name": String,
    "email": String,
    "subject": String,
    "message": String,
    "created_at": DateTime,
    "read": Boolean (default: False)
}
```

### 2. API Endpoints

#### POST /api/contact
- **Purpose**: Submit contact form
- **Request Body**:
```json
{
    "name": "string (required)",
    "email": "string (required, valid email)",
    "subject": "string (required)",
    "message": "string (required)"
}
```
- **Response Success (201)**:
```json
{
    "success": true,
    "message": "Message sent successfully",
    "id": "contact_message_id"
}
```
- **Response Error (400)**:
```json
{
    "success": false,
    "message": "Error message"
}
```

#### GET /api/contact
- **Purpose**: Get all contact messages (for future admin panel)
- **Response**:
```json
{
    "success": true,
    "messages": [
        {
            "id": "string",
            "name": "string",
            "email": "string",
            "subject": "string",
            "message": "string",
            "created_at": "datetime",
            "read": boolean
        }
    ]
}
```

### 3. Frontend Integration Changes

#### File: `/app/frontend/src/components/Contact.jsx`

**Current (Mock)**:
```javascript
const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    toast({ title: "Message Sent!", description: "..." });
    setFormData({ name: '', email: '', subject: '', message: '' });
};
```

**After Integration**:
```javascript
const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        const response = await axios.post(`${BACKEND_URL}/api/contact`, formData);
        toast({ title: "Message Sent!", description: response.data.message });
        setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
        toast({ 
            title: "Error", 
            description: error.response?.data?.message || "Failed to send message",
            variant: "destructive"
        });
    }
};
```

### 4. Mock Data Status

**Keeping as Frontend Static Data** (No backend needed):
- `personalInfo` - Static personal information
- `skills` - Static skills data
- `projects` - Static project showcase
- `experience` - Static work history
- `education` - Static education info
- `certifications` - Static certifications
- `socialLinks` - Static social media links

**Implementing Backend**:
- Contact form submissions → MongoDB storage

### 5. Implementation Steps

1. ✅ Create MongoDB model for contact messages
2. ✅ Implement POST /api/contact endpoint with validation
3. ✅ Implement GET /api/contact endpoint
4. ✅ Add error handling and validation
5. ✅ Update frontend Contact.jsx to use real API
6. ✅ Test contact form submission
7. ✅ Verify data persistence in MongoDB

### 6. Validation Rules

**Contact Form**:
- name: min 2 chars, max 100 chars, required
- email: valid email format, required
- subject: min 5 chars, max 200 chars, required
- message: min 10 chars, max 2000 chars, required

### 7. Error Handling
- 400: Validation errors
- 500: Server errors
- Proper error messages returned to frontend

### 8. Testing Checklist
- [ ] Submit valid contact form
- [ ] Test validation errors
- [ ] Verify data saved to MongoDB
- [ ] Test error handling
- [ ] Check toast notifications

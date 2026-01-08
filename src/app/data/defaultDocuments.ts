/**
 * Default Documents for New Users
 * These documents are automatically created when a new user registers
 */

import type { Document } from '../types/document';

// About VSPEC - Introduction document
export const ABOUT_VSPEC_CONTENT = `# Welcome to VSPEC

## Your AI-Powered Document Intelligence Platform

VSPEC is a next-generation document creation and optimization platform that leverages advanced AI technology to help you create, edit, and perfect your professional documents.

---

## Key Features

### 1. AI-Powered Error Detection
Our intelligent system automatically scans your documents to identify:
- Grammar and spelling errors
- Style inconsistencies
- Formatting issues
- Technical terminology mistakes

### 2. Smart Document Organization
VSPEC helps you structure your documents logically:
- Automatic section reorganization
- Table of contents generation
- Cross-reference management

### 3. Real-time Collaboration
Work seamlessly with your team:
- Live editing and commenting
- Version history tracking
- Role-based permissions

### 4. Professional Templates
Access our library of industry-standard templates:
- API Documentation
- Legal Contracts
- Technical Specifications
- Business Proposals

---

## Getting Started

1. **Create a Document** - Click the "+" button in the file tree
2. **Write Your Content** - Use our rich text editor with Markdown support
3. **Let AI Assist** - The AI panel on the right will analyze your content
4. **Export & Share** - Download in multiple formats or share directly

---

## Need Help?

- Visit our [Help Center](https://vspec.app/help)
- Contact support at support@vspec.app
- Join our community forum

Thank you for choosing VSPEC. Let's create something amazing together!
`;

// Sample document with intentional errors for AI correction demo
export const SAMPLE_DOCUMENT_CONTENT = `# API Specification Document

## 1. Overview

This document describe the REST API endpoint for our data access service. The API use json format for all request and response.

## 2. Authentication

All API request requires Bearer token authentication. You must include the Authorization header in every requests.

\`\`\`
Authorization: Bearer <your_token>
\`\`\`

## 3. Endpoints

### GET /api/users

Retreive a list of all user in the system.

**Response:**
\`\`\`json
{
  "users": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com"
    }
  ]
}
\`\`\`

### POST /api/users

Create a new user. The request body should contains the following fields:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | string | Yes | User's full name |
| email | string | Yes | User's email adress |
| role | string | No | User role (admin, user) |

### PUT /api/users/{id}

Update an existing user. Only the fileds included in the request body will be updated.

### DELETE /api/users/{id}

Permanantly delete a user from the system. This action cannot be undone.

## 4. Error Handling

The API return standard HTTP status codes:

- 200: Sucess
- 400: Bad Request
- 401: Unathorized
- 404: Not Found
- 500: Internal Server Error

## 5. Rate Limiting

API request are limited to 100 request per minute per user. If you exeed this limit, you will recieve a 429 Too Many Requests response.
`;

// Generate default documents for new users
export function generateDefaultDocuments(): Omit<Document, 'id' | 'createdAt' | 'updatedAt' | 'version'>[] {
  return [
    {
      title: 'Welcome to VSPEC',
      content: ABOUT_VSPEC_CONTENT,
      category: 'other',
      tags: ['welcome', 'guide', 'getting-started'],
      isFavorite: true,
      isDeleted: false,
      folderId: null,
      isAIGenerated: false,
    },
    {
      title: 'Sample API Specification',
      content: SAMPLE_DOCUMENT_CONTENT,
      category: 'api',
      tags: ['sample', 'api', 'demo'],
      isFavorite: false,
      isDeleted: false,
      folderId: null,
      isAIGenerated: false,
    },
  ];
}

// Storage key for tracking initialization
export const DEFAULT_DOCS_INITIALIZED_KEY = 'vspec_default_docs_initialized';

/**
 * API Documentation System - OpenAPI Integration + Interactive Testing
 * Similar to Postman/Swagger UI documentation experience
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Code, Play, Copy, Check, FileText, Zap, Settings, ArrowLeft, Home } from 'lucide-react';
import VspecLogoWithWordmark from './VspecLogoWithWordmark';

interface APIEndpoint {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  path: string;
  summary: string;
  description: string;
  parameters?: APIParameter[];
  requestBody?: {
    required: boolean;
    content: Record<string, any>;
  };
  responses: Record<string, APIResponse>;
}

interface APIParameter {
  name: string;
  in: 'query' | 'header' | 'path' | 'body';
  required: boolean;
  type: string;
  description: string;
  example?: any;
}

interface APIResponse {
  description: string;
  content?: Record<string, any>;
}

export default function APIDocumentationSystem() {
  const [selectedEndpoint, setSelectedEndpoint] = useState<APIEndpoint | null>(null);
  const [requestData, setRequestData] = useState<Record<string, any>>({});
  const [response, setResponse] = useState<any>(null);
  const [isTesting, setIsTesting] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  // Mock API endpoints
  const endpoints: APIEndpoint[] = [
    {
      method: 'POST',
      path: '/api/documents/analyze',
      summary: 'AI Document Analysis',
      description: 'Upload document for AI quality detection, deduplication, structure analysis',
      parameters: [
        {
          name: 'Authorization',
          in: 'header',
          required: true,
          type: 'string',
          description: 'Bearer token',
          example: 'Bearer vspec_sk_xxxxxxxx',
        },
      ],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              content: 'string',
              options: {
                checkDuplicates: true,
                checkGrammar: true,
                generateStructure: true,
              },
            },
          },
        },
      },
      responses: {
        '200': {
          description: 'Analysis successful',
          content: {
            'application/json': {
              duplicates: 12,
              issues: [],
              structure: {},
            },
          },
        },
        '401': { description: 'Unauthorized' },
      },
    },
    {
      method: 'GET',
      path: '/api/documents/:id',
      summary: 'Get Document Details',
      description: 'Get complete document information by ID',
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          type: 'string',
          description: 'Document ID',
        },
        {
          name: 'include',
          in: 'query',
          required: false,
          type: 'string',
          description: 'Include related data: versions,comments,stats',
        },
      ],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              id: 'doc_123',
              title: 'API Reference',
              content: '...',
            },
          },
        },
      },
    },
  ];

  const handleTest = async () => {
    if (!selectedEndpoint) return;
    setIsTesting(true);

    // Simulate API request
    await new Promise(resolve => setTimeout(resolve, 1500));

    const mockResponse = {
      status: 200,
      data: selectedEndpoint.responses['200']?.content?.['application/json'] || {},
      headers: {
        'content-type': 'application/json',
        'x-request-id': 'req_' + Math.random().toString(36).substr(2, 9),
      },
      timing: Math.random() * 500 + 200,
    };

    setResponse(mockResponse);
    setIsTesting(false);
  };

  const generateCodeExample = (endpoint: APIEndpoint, language: string) => {
    const examples: Record<string, string> = {
      javascript: `// JavaScript/Node.js
const response = await fetch('https://api.vspec.app${endpoint.path}', {
  method: '${endpoint.method}',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(${JSON.stringify(endpoint.requestBody?.content['application/json']?.schema || {}, null, 2)})
});

const data = await response.json();
console.log(data);`,
      python: `# Python
import requests

response = requests.${endpoint.method.toLowerCase()}(
  'https://api.vspec.app${endpoint.path}',
  headers={
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  },
  json=${JSON.stringify(endpoint.requestBody?.content['application/json']?.schema || {})}
)

print(response.json())`,
      curl: `# cURL
curl -X ${endpoint.method} 'https://api.vspec.app${endpoint.path}' \\
  -H 'Authorization: Bearer YOUR_API_KEY' \\
  -H 'Content-Type: application/json' \\
  -d '${JSON.stringify(endpoint.requestBody?.content['application/json']?.schema || {})}'`,
    };
    return examples[language] || examples.javascript;
  };

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link 
              to="/dashboard" 
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Back</span>
            </Link>
            <div className="w-px h-6 bg-gray-200" />
            <VspecLogoWithWordmark size={28} />
          </div>
          <Link 
            to="/" 
            className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors"
          >
            <Home className="w-4 h-4" />
            <span className="text-sm">Home</span>
          </Link>
        </div>
      </header>

    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">API Documentation</h1>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Endpoints List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border p-4">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Endpoints
              </h2>
              <div className="space-y-2">
                {endpoints.map((endpoint, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedEndpoint(endpoint)}
                    className={`p-3 rounded-lg cursor-pointer transition-all ${
                      selectedEndpoint === endpoint
                        ? 'bg-[#6C63FF] text-white'
                        : 'hover:bg-gray-50 border'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`px-2 py-0.5 rounded text-xs font-bold ${
                          endpoint.method === 'GET'
                            ? 'bg-blue-100 text-blue-700'
                            : endpoint.method === 'POST'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-orange-100 text-orange-700'
                        }`}
                      >
                        {endpoint.method}
                      </span>
                      <span className="text-xs font-mono">{endpoint.path}</span>
                    </div>
                    <p className="text-sm">{endpoint.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Details + Testing */}
          {selectedEndpoint && (
            <div className="lg:col-span-2 space-y-6">
              {/* Endpoint Info */}
              <div className="bg-white rounded-xl border p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span
                        className={`px-3 py-1 rounded font-bold ${
                          selectedEndpoint.method === 'GET'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-green-100 text-green-700'
                        }`}
                      >
                        {selectedEndpoint.method}
                      </span>
                      <code className="text-lg font-mono">{selectedEndpoint.path}</code>
                    </div>
                    <h2 className="text-2xl font-bold mb-2">{selectedEndpoint.summary}</h2>
                    <p className="text-gray-600">{selectedEndpoint.description}</p>
                  </div>
                </div>

                {/* Parameters */}
                {selectedEndpoint.parameters && (
                  <div className="mt-6">
                    <h3 className="font-semibold mb-3">Parameters</h3>
                    <div className="space-y-3">
                      {selectedEndpoint.parameters.map((param, idx) => (
                        <div key={idx} className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <code className="font-mono text-sm">{param.name}</code>
                            <span className="text-xs px-2 py-0.5 bg-gray-200 rounded">
                              {param.in}
                            </span>
                            {param.required && (
                              <span className="text-xs text-red-600">required</span>
                            )}
                          </div>
                          <p className="text-sm text-gray-600">{param.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Code Example */}
                <div className="mt-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold flex items-center gap-2">
                      <Code className="w-4 h-4" />
                      Code Example
                    </h3>
                    <button
                      onClick={() => copyCode(generateCodeExample(selectedEndpoint, 'javascript'))}
                      className="flex items-center gap-2 px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded transition-colors"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="w-4 h-4 text-green-600" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="p-4 bg-gray-900 text-white rounded-lg overflow-x-auto text-sm">
                    <code>{generateCodeExample(selectedEndpoint, 'javascript')}</code>
                  </pre>
                </div>
              </div>

              {/* Interactive Testing */}
              <div className="bg-white rounded-xl border p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-600" />
                  Try it out
                </h3>
                <button
                  onClick={handleTest}
                  disabled={isTesting}
                  className="w-full py-3 px-6 bg-[#6C63FF] text-white rounded-lg font-medium hover:bg-[#6B70E0] disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
                >
                  {isTesting ? (
                    <>
                      <Settings className="w-5 h-5 animate-spin" />
                      Testing...
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5" />
                      Send Request
                    </>
                  )}
                </button>

                {/* Response */}
                {response && (
                  <div className="mt-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium">Response</span>
                      <div className="flex items-center gap-3 text-sm">
                        <span className="text-green-600 font-medium">
                          {response.status} OK
                        </span>
                        <span className="text-gray-500">{response.timing.toFixed(0)}ms</span>
                      </div>
                    </div>
                    <pre className="p-4 bg-gray-900 text-green-400 rounded-lg overflow-x-auto text-sm">
                      <code>{JSON.stringify(response.data, null, 2)}</code>
                    </pre>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
    </div>
  );
}

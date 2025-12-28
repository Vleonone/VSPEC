/**
 * Git Sync & Publish System
 * Supports: GitHub/GitLab sync + Auto deploy + Version rollback
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { GitBranch, Globe, ArrowRight, Check, Clock, RefreshCw, AlertCircle, ArrowLeft, Home } from 'lucide-react';
import VspecLogoWithWordmark from './VspecLogoWithWordmark';

interface GitRepo {
  id: string;
  provider: 'github' | 'gitlab';
  name: string;
  url: string;
  branch: string;
  lastSync?: string;
}

interface Deployment {
  id: string;
  version: string;
  status: 'success' | 'building' | 'failed';
  url: string;
  timestamp: string;
  commit: string;
}

export default function GitSyncPublish() {
  const [connectedRepo, setConnectedRepo] = useState<GitRepo | null>(null);
  const [deployments, setDeployments] = useState<Deployment[]>([]);
  const [isDeploying, setIsDeploying] = useState(false);

  const handleConnectGitHub = () => {
    // OAuth flow
    const githubAuthUrl = `https://github.com/login/oauth/authorize?client_id=YOUR_CLIENT_ID&scope=repo,read:user`;
    window.location.href = githubAuthUrl;
  };

  const handleDeploy = async () => {
    setIsDeploying(true);
    
    // Simulate deployment
    await new Promise(resolve => setTimeout(resolve, 3000));

    const newDeployment: Deployment = {
      id: `dep_${Date.now()}`,
      version: 'v1.2.3',
      status: 'success',
      url: 'https://vspec-app.vercel.app',
      timestamp: new Date().toISOString(),
      commit: 'a3b7c9d',
    };

    setDeployments(prev => [newDeployment, ...prev]);
    setIsDeploying(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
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

      <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Git Sync & Publish</h2>

      {/* Connect Git Repository */}
      {!connectedRepo ? (
        <div className="p-8 bg-white border rounded-xl text-center">
          <GitBranch className="w-16 h-16 mx-auto mb-4 text-gray-400" />
          <h3 className="text-xl font-semibold mb-2">Connect Git Repository</h3>
          <p className="text-gray-600 mb-6">
            Sync documents to GitHub/GitLab, enable auto deployment
          </p>
          <div className="flex justify-center gap-4">
            <button
              onClick={handleConnectGitHub}
              className="px-6 py-3 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 flex items-center gap-2"
            >
              <GitBranch className="w-5 h-5" />
              Connect GitHub
            </button>
            <button className="px-6 py-3 border border-orange-500 text-orange-600 rounded-lg font-medium hover:bg-orange-50 flex items-center gap-2">
              <GitBranch className="w-5 h-5" />
              Connect GitLab
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Repository Info */}
          <div className="p-6 bg-white border rounded-xl">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-gray-100 rounded-lg">
                  <GitBranch className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold">{connectedRepo.name}</h3>
                  <a
                    href={connectedRepo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:underline"
                  >
                    {connectedRepo.url}
                  </a>
                </div>
              </div>
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                Connected
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Branch:</span>{' '}
                <code className="ml-2 px-2 py-1 bg-gray-100 rounded">{connectedRepo.branch}</code>
              </div>
              <div>
                <span className="text-gray-600">Last Sync:</span>{' '}
                <span className="ml-2">{connectedRepo.lastSync || 'Never'}</span>
              </div>
            </div>
          </div>

          {/* Deploy Control */}
          <div className="p-6 bg-gradient-to-r from-[#7C85ED] to-[#6366D9] text-white rounded-xl">
            <h3 className="text-lg font-semibold mb-4">Deploy to Production</h3>
            <button
              onClick={handleDeploy}
              disabled={isDeploying}
              className="px-6 py-3 bg-white text-[#7C85ED] rounded-lg font-medium hover:bg-gray-100 disabled:opacity-50 flex items-center gap-2"
            >
              {isDeploying ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Deploying...
                </>
              ) : (
                <>
                  <Globe className="w-5 h-5" />
                  Deploy Now
                </>
              )}
            </button>
          </div>

          {/* Deployment History */}
          <div className="p-6 bg-white border rounded-xl">
            <h3 className="text-lg font-semibold mb-4">Deployment History</h3>
            <div className="space-y-3">
              {deployments.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No deployment records</p>
              ) : (
                deployments.map(dep => (
                  <div
                    key={dep.id}
                    className="p-4 border rounded-lg hover:border-[#7C85ED] transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="font-medium">{dep.version}</span>
                          <span
                            className={`px-2 py-1 rounded text-xs font-medium ${
                              dep.status === 'success'
                                ? 'bg-green-100 text-green-700'
                                : dep.status === 'building'
                                ? 'bg-yellow-100 text-yellow-700'
                                : 'bg-red-100 text-red-700'
                            }`}
                          >
                            {dep.status === 'success' && <Check className="w-3 h-3 inline mr-1" />}
                            {dep.status}
                          </span>
                          <code className="text-xs px-2 py-1 bg-gray-100 rounded">
                            {dep.commit}
                          </code>
                        </div>
                        <a
                          href={dep.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-blue-600 hover:underline flex items-center gap-1"
                        >
                          {dep.url}
                          <ArrowRight className="w-3 h-3" />
                        </a>
                      </div>
                      <div className="text-right text-sm text-gray-500">
                        <Clock className="w-4 h-4 inline mr-1" />
                        {new Date(dep.timestamp).toLocaleString()}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Webhook Config */}
          <div className="p-6 bg-blue-50 border border-blue-200 rounded-xl">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-blue-600" />
              Auto Deploy Configuration
            </h3>
            <p className="text-sm text-gray-700 mb-4">
              Add Webhook in GitHub repository settings for push auto-deploy:
            </p>
            <div className="p-3 bg-white rounded border font-mono text-sm">
              <div className="mb-2">
                <span className="text-gray-600">Payload URL:</span>
                <code className="ml-2 text-blue-600">
                  https://api.vspec.app/webhooks/github
                </code>
              </div>
              <div>
                <span className="text-gray-600">Secret:</span>
                <code className="ml-2 text-blue-600">vspec_webhook_xxxxx</code>
              </div>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}

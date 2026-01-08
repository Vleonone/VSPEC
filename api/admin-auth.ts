/**
 * Admin Authentication API - Vercel Serverless Function
 * SECURITY: Password is stored server-side only (ADMIN_PASSWORD env var, no VITE_ prefix)
 */

import type { VercelRequest, VercelResponse } from '@vercel/node';
import crypto from 'crypto';

// Admin password from server-side environment variable (NOT exposed to client)
// Set ADMIN_PASSWORD in Vercel environment settings
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';

// Generate a simple session token
function generateToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

// Timing-safe password comparison to prevent timing attacks
function secureCompare(a: string, b: string): boolean {
  if (a.length !== b.length) {
    // Still do comparison to maintain constant time
    crypto.timingSafeEqual(Buffer.from(a), Buffer.from(a));
    return false;
  }
  return crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
}

// Allowed origins for CORS
const ALLOWED_ORIGINS = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:5175',
  'http://localhost:3000',
  'https://vspec.app',
  'https://www.vspec.app',
  'https://vspec.vercel.app',
];

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // CORS headers
  const origin = req.headers.origin || '';
  if (ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Only POST allowed
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Check if admin password is configured
  if (!ADMIN_PASSWORD) {
    console.error('ADMIN_PASSWORD environment variable not configured');
    return res.status(500).json({
      error: 'Admin authentication not configured',
      success: false
    });
  }

  try {
    const { password } = req.body;

    if (!password || typeof password !== 'string') {
      return res.status(400).json({
        error: 'Password is required',
        success: false
      });
    }

    // Rate limiting - in production, use Redis or similar
    // For now, add a small delay to slow down brute force attempts
    await new Promise(resolve => setTimeout(resolve, 500));

    // Secure password comparison
    if (secureCompare(password, ADMIN_PASSWORD)) {
      const token = generateToken();

      return res.status(200).json({
        success: true,
        token,
        expiresIn: 4 * 60 * 60 * 1000, // 4 hours
      });
    } else {
      // Log failed attempts (in production, implement proper rate limiting)
      const clientIp = (req.headers['x-forwarded-for'] as string)?.split(',')[0] || 'unknown';
      console.warn(`Failed admin login attempt from IP: ${clientIp}`);

      return res.status(401).json({
        error: 'Incorrect password',
        success: false,
      });
    }
  } catch (error) {
    console.error('Admin auth error:', error);
    return res.status(500).json({
      error: 'Authentication failed',
      success: false,
    });
  }
}

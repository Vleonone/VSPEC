import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { logger } from './logger';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

/**
 * Validate if a Supabase URL is properly configured
 * Returns false for placeholder values or invalid URLs
 */
function isValidSupabaseUrl(url: string | undefined): boolean {
  if (!url) return false;

  // Check for placeholder values
  const placeholders = ['your-project', 'xxxx', 'example', 'placeholder'];
  if (placeholders.some(p => url.toLowerCase().includes(p))) {
    return false;
  }

  // Must be a valid HTTPS URL
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' && url.includes('.supabase.co');
  } catch {
    return false;
  }
}

/**
 * Validate if an anon key looks valid
 */
function isValidAnonKey(key: string | undefined): boolean {
  if (!key) return false;
  // Anon keys are typically long JWT-like strings
  return key.length > 50 && !key.includes('your-') && !key.includes('xxxx');
}

// Initialize Supabase client only if properly configured
let supabase: SupabaseClient | null = null;

if (isValidSupabaseUrl(supabaseUrl) && isValidAnonKey(supabaseAnonKey)) {
  supabase = createClient(supabaseUrl!, supabaseAnonKey!);
  logger.info('Supabase client initialized');
} else {
  logger.warn('Supabase not configured - running in demo mode without authentication');
}

export { supabase };

// ============================================
// 数据库类型定义
// ============================================

export interface User {
  id: string;
  username: string;
  name?: string;
  email: string;
  avatar?: string;
  bio?: string;
  location?: string;
  website?: string;
  social?: {
    twitter?: string;
    github?: string;
    linkedin?: string;
  };
  created_at: string;
  updated_at: string;
}

export interface Document {
  id: string;
  user_id: string;
  title: string;
  slug: string;
  content?: string;
  description?: string;
  cover_image?: string;
  category?: 'paper' | 'report' | 'tutorial' | 'book';
  tags: string[];
  visibility: 'private' | 'unlisted' | 'public';
  published_at?: string;
  created_at: string;
  updated_at: string;
}

export interface DocumentStats {
  document_id: string;
  views: number;
  likes: number;
  comments: number;
  downloads: number;
  updated_at: string;
}

export interface Interaction {
  id: string;
  user_id: string;
  document_id: string;
  type: 'like' | 'bookmark' | 'view' | 'download';
  created_at: string;
}

export interface Comment {
  id: string;
  document_id: string;
  user_id: string;
  content: string;
  parent_id?: string;
  likes: number;
  created_at: string;
  updated_at: string;
}

export interface Follow {
  follower_id: string;
  following_id: string;
  created_at: string;
}

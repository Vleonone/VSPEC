import { supabase } from './supabase';
import type { Document, User, DocumentStats } from './supabase';
import { logger } from './logger';

// ============================================
// 用户相关 API
// ============================================

export async function getUserByUsername(username: string): Promise<User | null> {
  if (!supabase) {
    logger.warn('Supabase not initialized - returning mock data');
    return mockUsers.find(u => u.username === username) || null;
  }

  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('username', username)
    .single();

  if (error) {
    logger.error('Error fetching user:', error);
    return null;
  }

  return data as User;
}

export async function getCurrentUser(): Promise<User | null> {
  if (!supabase) {
    return null;
  }

  const { data: { user: authUser } } = await supabase.auth.getUser();
  
  if (!authUser) return null;

  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', authUser.id)
    .single();

  if (error) {
    logger.error('Error fetching current user:', error);
    return null;
  }

  return data as User;
}

export async function updateUserProfile(updates: Partial<User>): Promise<User | null> {
  if (!supabase) {
    logger.warn('Supabase not initialized');
    return null;
  }

  const { data: { user: authUser } } = await supabase.auth.getUser();
  
  if (!authUser) {
    throw new Error('Not authenticated');
  }

  const { data, error } = await supabase
    .from('users')
    .update(updates)
    .eq('id', authUser.id)
    .select()
    .single();

  if (error) {
    logger.error('Error updating profile:', error);
    throw error;
  }

  return data as User;
}

// ============================================
// 文档相关 API
// ============================================

export async function publishDocument(documentData: {
  title: string;
  slug: string;
  content: string;
  description?: string;
  tags?: string[];
  category?: 'paper' | 'report' | 'tutorial' | 'book';
  visibility: 'private' | 'unlisted' | 'public';
}): Promise<Document | null> {
  if (!supabase) {
    logger.warn('Supabase not initialized - returning mock data');
    return {
      id: Math.random().toString(),
      user_id: 'mock-user-id',
      ...documentData,
      tags: documentData.tags || [],
      published_at: documentData.visibility !== 'private' ? new Date().toISOString() : undefined,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
  }

  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    throw new Error('Not authenticated');
  }

  const { data, error } = await supabase
    .from('documents')
    .insert({
      user_id: user.id,
      ...documentData,
      published_at: documentData.visibility !== 'private' ? new Date().toISOString() : null
    })
    .select()
    .single();

  if (error) {
    logger.error('Error publishing document:', error);
    throw error;
  }

  return data as Document;
}

export async function updateDocument(
  documentId: string, 
  updates: Partial<Document>
): Promise<Document | null> {
  if (!supabase) {
    logger.warn('Supabase not initialized');
    return null;
  }

  const { data, error } = await supabase
    .from('documents')
    .update(updates)
    .eq('id', documentId)
    .select()
    .single();

  if (error) {
    logger.error('Error updating document:', error);
    throw error;
  }

  return data as Document;
}

export async function getPublicDocuments(userId: string) {
  if (!supabase) {
    logger.warn('Supabase not initialized - returning mock data');
    return mockDocuments.filter(d => d.user_id === userId);
  }

  const { data, error } = await supabase
    .from('documents')
    .select(`
      *,
      document_stats (
        views,
        likes,
        comments
      )
    `)
    .eq('user_id', userId)
    .eq('visibility', 'public')
    .order('published_at', { ascending: false });

  if (error) {
    logger.error('Error fetching documents:', error);
    return [];
  }

  return data;
}

export async function getDocumentBySlug(username: string, slug: string) {
  if (!supabase) {
    logger.warn('Supabase not initialized - returning mock data');
    const mockDoc = mockDocuments.find(d => d.slug === slug);
    return mockDoc || null;
  }

  // 先获取用户
  const user = await getUserByUsername(username);
  
  if (!user) {
    throw new Error('User not found');
  }
  
  // 再获取文档
  const { data, error } = await supabase
    .from('documents')
    .select(`
      *,
      document_stats (
        views,
        likes,
        comments
      ),
      users (
        username,
        name,
        avatar
      )
    `)
    .eq('user_id', user.id)
    .eq('slug', slug)
    .single();

  if (error) {
    logger.error('Error fetching document:', error);
    return null;
  }

  return data;
}

export async function getUserDocuments(userId: string) {
  if (!supabase) {
    logger.warn('Supabase not initialized - returning mock data');
    return mockDocuments.filter(d => d.user_id === userId);
  }

  const { data, error } = await supabase
    .from('documents')
    .select('*')
    .eq('user_id', userId)
    .order('updated_at', { ascending: false });

  if (error) {
    logger.error('Error fetching user documents:', error);
    return [];
  }

  return data as Document[];
}

// ============================================
// 互动相关 API
// ============================================

export async function recordView(documentId: string): Promise<void> {
  if (!supabase) {
    logger.warn('Supabase not initialized');
    return;
  }

  const { error } = await supabase.rpc('increment_views', {
    doc_id: documentId
  });

  if (error) {
    logger.error('Failed to record view:', error);
  }
}

export async function toggleLike(documentId: string): Promise<boolean> {
  if (!supabase) {
    logger.warn('Supabase not initialized');
    return false;
  }

  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    throw new Error('Not authenticated');
  }

  // 检查是否已点赞
  const { data: existing } = await supabase
    .from('interactions')
    .select('id')
    .eq('user_id', user.id)
    .eq('document_id', documentId)
    .eq('type', 'like')
    .single();

  if (existing) {
    // 取消点赞
    await supabase
      .from('interactions')
      .delete()
      .eq('id', existing.id);
    
    // 减少点赞数
    await supabase.rpc('decrement_likes', { doc_id: documentId });
    
    return false;
  } else {
    // 添加点赞
    await supabase
      .from('interactions')
      .insert({
        user_id: user.id,
        document_id: documentId,
        type: 'like'
      });
    
    // 增加点赞数
    await supabase.rpc('increment_likes', { doc_id: documentId });
    
    return true;
  }
}

export async function checkIfLiked(documentId: string): Promise<boolean> {
  if (!supabase) {
    return false;
  }

  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) return false;

  const { data } = await supabase
    .from('interactions')
    .select('id')
    .eq('user_id', user.id)
    .eq('document_id', documentId)
    .eq('type', 'like')
    .single();

  return !!data;
}

// ============================================
// Gallery 相关 API
// ============================================

export async function getGalleryDocuments(options: {
  category?: string;
  sort?: 'latest' | 'popular';
  page?: number;
  limit?: number;
}) {
  const { category, sort = 'latest', page = 1, limit = 12 } = options;

  if (!supabase) {
    logger.warn('Supabase not initialized - returning mock data');
    return {
      documents: mockDocuments.slice(0, limit),
      total: mockDocuments.length,
      hasMore: mockDocuments.length > limit
    };
  }

  let query = supabase
    .from('documents')
    .select(`
      *,
      document_stats (
        views,
        likes,
        comments
      ),
      users (
        username,
        name,
        avatar
      )
    `, { count: 'exact' })
    .eq('visibility', 'public');

  if (category) {
    query = query.eq('category', category);
  }

  if (sort === 'latest') {
    query = query.order('published_at', { ascending: false });
  } else if (sort === 'popular') {
    // Note: Ordering by foreign table requires special handling
    query = query.order('created_at', { ascending: false });
  }

  const from = (page - 1) * limit;
  const to = from + limit - 1;
  query = query.range(from, to);

  const { data, error, count } = await query;

  if (error) {
    logger.error('Error fetching gallery documents:', error);
    return {
      documents: [],
      total: 0,
      hasMore: false
    };
  }

  return {
    documents: data,
    total: count || 0,
    hasMore: count ? (page * limit) < count : false
  };
}

// ============================================
// Mock 数据（开发使用）
// ============================================

const mockUsers: User[] = [
  {
    id: '1',
    username: 'alice',
    name: 'Alice Chen',
    email: 'alice@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
    bio: 'Research Scientist specializing in Natural Language Processing and AI Ethics',
    location: 'San Francisco, CA',
    website: 'https://alice-research.com',
    social: {
      twitter: 'alice_research',
      github: 'alice-chen',
      linkedin: 'alice-chen-phd'
    },
    created_at: '2024-01-15T00:00:00Z',
    updated_at: '2024-01-15T00:00:00Z'
  }
];

const mockDocuments: (Document & { document_stats?: DocumentStats })[] = [
  {
    id: '1',
    user_id: '1',
    title: 'Advances in Transformer Architecture for NLP',
    slug: 'transformer-architecture-nlp',
    content: '# Advances in Transformer Architecture\n\nThis is a comprehensive study...',
    description: 'A comprehensive study on the latest improvements in transformer models and their applications in natural language processing tasks.',
    category: 'paper',
    tags: ['NLP', 'Transformers', 'Deep Learning'],
    visibility: 'public',
    published_at: '2024-12-15T00:00:00Z',
    created_at: '2024-12-15T00:00:00Z',
    updated_at: '2024-12-15T00:00:00Z',
    document_stats: {
      document_id: '1',
      views: 3245,
      likes: 156,
      comments: 23,
      downloads: 89,
      updated_at: '2024-12-15T00:00:00Z'
    }
  }
];

/**
 * Document Types - Shared type definitions for documents and folders
 */

// Document type definition
export interface Document {
  id: string;
  title: string;
  content: string;
  category: 'api' | 'product' | 'technical' | 'legal' | 'other';
  tags: string[];
  createdAt: number; // timestamp
  updatedAt: number; // timestamp
  isFavorite: boolean;
  isDeleted: boolean;
  version: number;
  parentId?: string; // For folder structure (parent document for sub-documents)
  folderId?: string | null; // For folder organization
  isAIGenerated?: boolean; // Marks AI-generated documents
  isLocked?: boolean; // Lock status - locked documents cannot be edited
  lockPassword?: string; // Password hash for locked documents
  order?: number; // Sort order for drag-drop reordering
}

// Folder type
export interface Folder {
  id: string;
  name: string;
  parentId?: string;
  isExpanded: boolean;
  createdAt: string;
  order?: number; // Sort order for drag-drop reordering
}

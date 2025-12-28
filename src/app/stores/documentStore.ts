/**
 * Document Store - Global Document State Management
 * Using Zustand for lightweight state management
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

// Import and re-export types from dedicated types file
import type { Document, Folder } from '../types/document';
export type { Document, Folder };

// Import default documents for new users
import { generateDefaultDocuments, DEFAULT_DOCS_INITIALIZED_KEY } from '../data/defaultDocuments';

// Document state interface
interface DocumentState {
  // Hydration state
  _hasHydrated: boolean;
  setHasHydrated: (state: boolean) => void;

  // Data
  documents: Document[];
  folders: Folder[];

  // Selection state
  selectedDocIds: string[];
  activeDocId: string | null;

  // UI state
  isMultiSelectMode: boolean;
  searchQuery: string;
  filterCategory: string | null;
  filterTag: string | null;
  sortBy: 'title' | 'updatedAt' | 'createdAt';
  sortOrder: 'asc' | 'desc';
  viewMode: 'grid' | 'list' | 'tree';

  // Actions - Documents
  addDocument: (doc: Partial<Omit<Document, 'id' | 'createdAt' | 'updatedAt' | 'version'>> & { title: string }) => Document;
  updateDocument: (id: string, updates: Partial<Document>) => void;
  deleteDocument: (id: string) => void;
  restoreDocument: (id: string) => void;
  permanentDeleteDocument: (id: string) => void;
  duplicateDocument: (id: string) => string;

  // Actions - Selection
  selectDocument: (id: string) => void;
  deselectDocument: (id: string) => void;
  toggleDocumentSelection: (id: string) => void;
  selectAllDocuments: () => void;
  clearSelection: () => void;
  setActiveDocument: (id: string | null) => void;

  // Actions - Multi-select mode
  setMultiSelectMode: (enabled: boolean) => void;
  toggleMultiSelectMode: () => void;

  // Actions - Folders
  addFolder: (folder: { name: string; parentId?: string | null }) => string;
  renameFolder: (id: string, name: string) => void;
  deleteFolder: (id: string) => void;
  toggleFolderExpand: (id: string) => void;
  moveDocumentToFolder: (docId: string, folderId: string | null) => void;
  reorderDocument: (docId: string, targetDocId: string, position: 'before' | 'after') => void;
  reorderFolder: (folderId: string, targetFolderId: string, position: 'before' | 'after') => void;

  // Actions - Filters & Search
  setSearchQuery: (query: string) => void;
  setFilterCategory: (category: string | null) => void;
  setFilterTag: (tag: string | null) => void;
  setSortBy: (sortBy: 'title' | 'updatedAt' | 'createdAt') => void;
  setSortOrder: (order: 'asc' | 'desc') => void;
  setViewMode: (mode: 'grid' | 'list' | 'tree') => void;

  // Actions - Lock & Sub-documents
  lockDocument: (docId: string, password: string) => void;
  unlockDocument: (docId: string, password: string) => boolean;
  removeDocumentLock: (docId: string, password: string) => boolean;
  isDocumentUnlockedInSession: (docId: string) => boolean;
  createSubDocument: (parentDocId: string, title: string) => string;

  // Session unlocked documents (not persisted)
  sessionUnlockedDocs: Set<string>;

  // Initialization
  initializeDefaultDocuments: () => void;

  // Computed
  getFilteredDocuments: () => Document[];
  getSelectedDocuments: () => Document[];
  getDocumentById: (id: string) => Document | undefined;
  getFolderDocuments: (folderId: string | null) => Document[];
  getChildDocuments: (parentDocId: string) => Document[];
  getAllTags: () => string[];
}

// Generate unique ID
const generateId = () => `doc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

// Create store with persistence
export const useDocumentStore = create<DocumentState>()(
  persist(
    immer((set, get) => ({
      // Hydration state - prevents initialization before data is loaded
      _hasHydrated: false,
      setHasHydrated: (state: boolean) => {
        set({ _hasHydrated: state });
      },

      // Initial state
      documents: [],
      folders: [],
      selectedDocIds: [],
      activeDocId: null,
      isMultiSelectMode: false,
      searchQuery: '',
      filterCategory: null,
      filterTag: null,
      sortBy: 'updatedAt',
      sortOrder: 'desc',
      viewMode: 'grid',

      // Document actions
      addDocument: (doc) => {
        const id = generateId();
        const now = Date.now();
        const newDoc: Document = {
          id,
          title: doc.title,
          content: doc.content || '',
          category: doc.category || 'other',
          tags: doc.tags || [],
          createdAt: now,
          updatedAt: now,
          version: 1,
          isFavorite: doc.isFavorite || false,
          isDeleted: false,
          folderId: doc.folderId || null,
          isAIGenerated: doc.isAIGenerated || false,
        };
        set((state) => {
          state.documents.push(newDoc);
        });
        return newDoc;
      },

      updateDocument: (id, updates) => {
        set((state) => {
          const doc = state.documents.find((d) => d.id === id);
          if (doc) {
            Object.assign(doc, updates, {
              updatedAt: Date.now(),
              version: doc.version + 1,
            });
          }
        });
      },

      deleteDocument: (id) => {
        set((state) => {
          const doc = state.documents.find((d) => d.id === id);
          if (doc) {
            doc.isDeleted = true;
            doc.updatedAt = Date.now();
          }
          // Remove from selection
          state.selectedDocIds = state.selectedDocIds.filter((i) => i !== id);
          if (state.activeDocId === id) {
            state.activeDocId = null;
          }
        });
      },

      restoreDocument: (id) => {
        set((state) => {
          const doc = state.documents.find((d) => d.id === id);
          if (doc) {
            doc.isDeleted = false;
            doc.updatedAt = Date.now();
          }
        });
      },

      permanentDeleteDocument: (id) => {
        set((state) => {
          state.documents = state.documents.filter((d) => d.id !== id);
          state.selectedDocIds = state.selectedDocIds.filter((i) => i !== id);
          if (state.activeDocId === id) {
            state.activeDocId = null;
          }
        });
      },

      duplicateDocument: (id) => {
        const state = get();
        const original = state.documents.find((d) => d.id === id);
        if (!original) return '';

        const newId = generateId();
        const now = Date.now();
        set((state) => {
          state.documents.push({
            ...original,
            id: newId,
            title: `${original.title} (Copy)`,
            createdAt: now,
            updatedAt: now,
            version: 1,
            isFavorite: false,
          });
        });
        return newId;
      },

      // Selection actions
      selectDocument: (id) => {
        set((state) => {
          if (!state.selectedDocIds.includes(id)) {
            state.selectedDocIds.push(id);
          }
        });
      },

      deselectDocument: (id) => {
        set((state) => {
          state.selectedDocIds = state.selectedDocIds.filter((i) => i !== id);
        });
      },

      toggleDocumentSelection: (id) => {
        set((state) => {
          if (state.selectedDocIds.includes(id)) {
            state.selectedDocIds = state.selectedDocIds.filter((i) => i !== id);
          } else {
            state.selectedDocIds.push(id);
          }
        });
      },

      selectAllDocuments: () => {
        const filtered = get().getFilteredDocuments();
        set((state) => {
          state.selectedDocIds = filtered.map((d) => d.id);
        });
      },

      clearSelection: () => {
        set((state) => {
          state.selectedDocIds = [];
        });
      },

      setActiveDocument: (id) => {
        set((state) => {
          state.activeDocId = id;
        });
      },

      setMultiSelectMode: (enabled) => {
        set((state) => {
          state.isMultiSelectMode = enabled;
          if (!enabled) {
            state.selectedDocIds = [];
          }
        });
      },

      toggleMultiSelectMode: () => {
        set((state) => {
          state.isMultiSelectMode = !state.isMultiSelectMode;
          if (!state.isMultiSelectMode) {
            state.selectedDocIds = [];
          }
        });
      },

      // Folder actions
      addFolder: (folder) => {
        const id = `folder_${Date.now()}`;
        set((state) => {
          state.folders.push({
            id,
            name: folder.name,
            parentId: folder.parentId || undefined,
            isExpanded: true,
            createdAt: new Date().toISOString(),
          });
        });
        return id;
      },

      renameFolder: (id, name) => {
        set((state) => {
          const folder = state.folders.find((f) => f.id === id);
          if (folder) {
            folder.name = name;
          }
        });
      },

      deleteFolder: (id) => {
        set((state) => {
          state.folders = state.folders.filter((f) => f.id !== id);
          // Move documents in this folder to root
          state.documents.forEach((doc) => {
            if (doc.parentId === id) {
              doc.parentId = undefined;
            }
          });
        });
      },

      toggleFolderExpand: (id) => {
        set((state) => {
          const folder = state.folders.find((f) => f.id === id);
          if (folder) {
            folder.isExpanded = !folder.isExpanded;
          }
        });
      },

      moveDocumentToFolder: (docId, folderId) => {
        set((state) => {
          const doc = state.documents.find((d) => d.id === docId);
          if (doc) {
            doc.parentId = folderId || undefined;
            doc.folderId = folderId;
            doc.updatedAt = Date.now();
          }
        });
      },

      reorderDocument: (docId, targetDocId, position) => {
        set((state) => {
          const doc = state.documents.find((d) => d.id === docId);
          const targetDoc = state.documents.find((d) => d.id === targetDocId);
          if (!doc || !targetDoc) return;

          // Get documents in the same folder
          const sameFolderDocs = state.documents.filter(
            (d) => !d.isDeleted && d.folderId === targetDoc.folderId && !d.parentId
          );

          // Assign order values if not set
          sameFolderDocs.forEach((d, i) => {
            if (d.order === undefined) {
              d.order = i * 1000;
            }
          });

          // Move document to target folder if different
          if (doc.folderId !== targetDoc.folderId) {
            doc.folderId = targetDoc.folderId;
            doc.parentId = undefined;
          }

          // Calculate new order
          const targetOrder = targetDoc.order || 0;
          if (position === 'before') {
            doc.order = targetOrder - 1;
          } else {
            doc.order = targetOrder + 1;
          }

          doc.updatedAt = Date.now();
        });
      },

      reorderFolder: (folderId, targetFolderId, position) => {
        set((state) => {
          const folder = state.folders.find((f) => f.id === folderId);
          const targetFolder = state.folders.find((f) => f.id === targetFolderId);
          if (!folder || !targetFolder) return;

          // Assign order values if not set
          state.folders.forEach((f, i) => {
            if (f.order === undefined) {
              f.order = i * 1000;
            }
          });

          // Calculate new order
          const targetOrder = targetFolder.order || 0;
          if (position === 'before') {
            folder.order = targetOrder - 1;
          } else {
            folder.order = targetOrder + 1;
          }
        });
      },

      // Filter & Search actions
      setSearchQuery: (query) => {
        set((state) => {
          state.searchQuery = query;
        });
      },

      setFilterCategory: (category) => {
        set((state) => {
          state.filterCategory = category;
        });
      },

      setFilterTag: (tag) => {
        set((state) => {
          state.filterTag = tag;
        });
      },

      setSortBy: (sortBy) => {
        set((state) => {
          state.sortBy = sortBy;
        });
      },

      setSortOrder: (order) => {
        set((state) => {
          state.sortOrder = order;
        });
      },

      setViewMode: (mode) => {
        set((state) => {
          state.viewMode = mode;
        });
      },

      // Session unlocked docs (in memory, not persisted)
      sessionUnlockedDocs: new Set<string>(),

      // Lock & Sub-document actions
      lockDocument: (docId, password) => {
        set((state) => {
          const doc = state.documents.find((d) => d.id === docId);
          if (doc) {
            doc.isLocked = true;
            doc.lockPassword = password; // In production, use proper hashing
            doc.updatedAt = Date.now();
          }
        });
      },

      unlockDocument: (docId, password) => {
        const doc = get().documents.find((d) => d.id === docId);
        if (doc && doc.lockPassword === password) {
          set((state) => {
            state.sessionUnlockedDocs.add(docId);
          });
          return true;
        }
        return false;
      },

      removeDocumentLock: (docId, password) => {
        const doc = get().documents.find((d) => d.id === docId);
        if (doc && doc.lockPassword === password) {
          set((state) => {
            const d = state.documents.find((d) => d.id === docId);
            if (d) {
              d.isLocked = false;
              d.lockPassword = undefined;
              d.updatedAt = Date.now();
            }
            state.sessionUnlockedDocs.delete(docId);
          });
          return true;
        }
        return false;
      },

      isDocumentUnlockedInSession: (docId) => {
        return get().sessionUnlockedDocs.has(docId);
      },

      createSubDocument: (parentDocId, title) => {
        const id = generateId();
        const now = Date.now();
        const parentDoc = get().documents.find((d) => d.id === parentDocId);

        const newDoc: Document = {
          id,
          title,
          content: '',
          category: parentDoc?.category || 'other',
          tags: [],
          createdAt: now,
          updatedAt: now,
          version: 1,
          isFavorite: false,
          isDeleted: false,
          parentId: parentDocId, // Link to parent document
          folderId: parentDoc?.folderId || null,
        };

        set((state) => {
          state.documents.push(newDoc);
        });

        return id;
      },

      // Computed getters
      getFilteredDocuments: () => {
        const state = get();
        let docs = state.documents.filter((d) => !d.isDeleted);

        // Search filter
        if (state.searchQuery) {
          const query = state.searchQuery.toLowerCase();
          docs = docs.filter(
            (d) =>
              d.title.toLowerCase().includes(query) ||
              d.content.toLowerCase().includes(query) ||
              d.tags.some((t) => t.toLowerCase().includes(query))
          );
        }

        // Category filter
        if (state.filterCategory) {
          docs = docs.filter((d) => d.category === state.filterCategory);
        }

        // Tag filter
        if (state.filterTag) {
          docs = docs.filter((d) => d.tags.includes(state.filterTag!));
        }

        // Sort
        docs.sort((a, b) => {
          let comparison = 0;
          switch (state.sortBy) {
            case 'title':
              comparison = a.title.localeCompare(b.title);
              break;
            case 'updatedAt':
              comparison = new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
              break;
            case 'createdAt':
              comparison = new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
              break;
          }
          return state.sortOrder === 'asc' ? comparison : -comparison;
        });

        return docs;
      },

      getSelectedDocuments: () => {
        const state = get();
        return state.documents.filter((d) => state.selectedDocIds.includes(d.id));
      },

      getDocumentById: (id) => {
        return get().documents.find((d) => d.id === id);
      },

      getFolderDocuments: (folderId) => {
        return get().documents.filter(
          (d) => !d.isDeleted && (folderId ? d.folderId === folderId : !d.folderId)
        );
      },

      getChildDocuments: (parentDocId) => {
        return get().documents.filter(
          (d) => !d.isDeleted && d.parentId === parentDocId
        );
      },

      getAllTags: () => {
        const state = get();
        const tags = new Set<string>();
        state.documents.forEach((d) => {
          d.tags.forEach((t) => tags.add(t));
        });
        return Array.from(tags).sort();
      },

      // Initialize default documents for new users
      initializeDefaultDocuments: () => {
        // CRITICAL: Wait for hydration to complete before checking documents
        // This prevents re-adding default documents after user deletes them
        const state = get();
        if (!state._hasHydrated) {
          // Hydration not complete, schedule retry
          setTimeout(() => get().initializeDefaultDocuments(), 100);
          return;
        }

        // Check if already initialized
        const isInitialized = localStorage.getItem(DEFAULT_DOCS_INITIALIZED_KEY);
        if (isInitialized) return;

        // Check if user already has documents (including soft-deleted ones)
        // This prevents re-adding defaults after user deletes them
        if (state.documents.length > 0) {
          // Mark as initialized to avoid future checks
          localStorage.setItem(DEFAULT_DOCS_INITIALIZED_KEY, 'true');
          return;
        }

        // Generate and add default documents
        const defaultDocs = generateDefaultDocuments();
        const now = Date.now();

        set((state) => {
          defaultDocs.forEach((doc, index) => {
            const id = `doc_default_${index}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
            state.documents.push({
              id,
              title: doc.title,
              content: doc.content,
              category: doc.category || 'other',
              tags: doc.tags || [],
              createdAt: now - index * 1000, // Slight offset for ordering
              updatedAt: now - index * 1000,
              version: 1,
              isFavorite: doc.isFavorite || false,
              isDeleted: false,
              folderId: doc.folderId || null,
              isAIGenerated: doc.isAIGenerated || false,
            });
          });
        });

        // Mark as initialized
        localStorage.setItem(DEFAULT_DOCS_INITIALIZED_KEY, 'true');
      },
    })),
    {
      name: 'vspec-documents',
      partialize: (state) => ({
        documents: state.documents,
        folders: state.folders,
        viewMode: state.viewMode,
        sortBy: state.sortBy,
        sortOrder: state.sortOrder,
      }),
      onRehydrateStorage: () => (state) => {
        // Mark hydration as complete so initializeDefaultDocuments knows it's safe to check
        state?.setHasHydrated(true);
      },
    }
  )
);

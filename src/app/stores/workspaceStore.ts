/**
 * Workspace Store - Global Workspace UI State
 * Controls layout, panels, tabs, and workspace settings
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

// Tab type for multi-document editing
export interface EditorTab {
  id: string;
  documentId: string;
  title: string;
  isDirty: boolean;
  scrollPosition: number;
  cursorPosition: { line: number; column: number };
}

// Split view configuration
export interface SplitPane {
  id: string;
  tabs: EditorTab[];
  activeTabId: string | null;
  width?: number; // percentage
  height?: number; // percentage
}

// Theme types - unified with ThemeSwitcher ('soft-dark' is the canonical dark mode name)
export type ThemeMode = 'light' | 'dark' | 'soft-dark' | 'sepia' | 'auto';

// Language types
export type LanguageCode = 'en' | 'zh-CN' | 'zh-TW' | 'ja' | 'ko' | 'de' | 'fr' | 'es';

// Workspace state
interface WorkspaceState {
  // Layout
  leftSidebarOpen: boolean;
  leftSidebarWidth: number;
  rightSidebarOpen: boolean;
  rightSidebarWidth: number;

  // Right panel active tab
  rightPanelTab: 'ai' | 'structure' | 'proofread' | 'graph' | 'collab';

  // Tabs & Splits
  splitPanes: SplitPane[];
  activePaneId: string;
  splitDirection: 'horizontal' | 'vertical';

  // Theme
  theme: ThemeMode;
  effectiveTheme: 'light' | 'dark' | 'soft-dark' | 'sepia';

  // Language
  language: LanguageCode;

  // Command palette
  isCommandPaletteOpen: boolean;

  // AI Panel
  isAIChatOpen: boolean;
  aiChatHistory: Array<{
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: string;
  }>;

  // Search
  isGlobalSearchOpen: boolean;
  globalSearchQuery: string;

  // Actions - Layout
  toggleLeftSidebar: () => void;
  toggleRightSidebar: () => void;
  setLeftSidebarWidth: (width: number) => void;
  setRightSidebarWidth: (width: number) => void;
  setRightPanelTab: (tab: 'ai' | 'structure' | 'proofread' | 'graph' | 'collab') => void;

  // Actions - Tabs
  openTab: (documentId: string, title: string) => void;
  closeTab: (paneId: string, tabId: string) => void;
  setActiveTab: (paneId: string, tabId: string) => void;
  moveTab: (fromPaneId: string, toPaneId: string, tabId: string) => void;
  updateTabDirty: (tabId: string, isDirty: boolean) => void;

  // Actions - Split
  splitPane: (direction: 'horizontal' | 'vertical') => void;
  closePane: (paneId: string) => void;
  setActivePane: (paneId: string) => void;

  // Actions - Theme
  setTheme: (theme: ThemeMode) => void;

  // Actions - Language
  setLanguage: (language: LanguageCode) => void;

  // Actions - Command Palette
  toggleCommandPalette: () => void;

  // Actions - AI
  toggleAIChat: () => void;
  addAIChatMessage: (role: 'user' | 'assistant', content: string) => void;
  clearAIChatHistory: () => void;

  // Actions - Search
  toggleGlobalSearch: () => void;
  setGlobalSearchQuery: (query: string) => void;

  // Getters
  getActiveTab: () => EditorTab | null;
  getAllOpenDocumentIds: () => string[];

  // Simplified accessors for single-pane use
  openTabs: Array<{ id: string; docId: string; title: string; isModified: boolean }>;
  activeTabId: string | null;

  // Simplified actions for single-pane use
  openDocumentTab: (docId: string, title: string) => void;
  closeTabSimple: (tabId: string) => void;
  setActiveTabSimple: (tabId: string) => void;
}

// Generate unique ID
const generateId = () => `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

// Create initial pane
const createInitialPane = (): SplitPane => ({
  id: 'main',
  tabs: [],
  activeTabId: null,
});

export const useWorkspaceStore = create<WorkspaceState>()(
  persist(
    immer((set, get) => ({
      // Initial state
      leftSidebarOpen: true,
      leftSidebarWidth: 240,
      rightSidebarOpen: true,
      rightSidebarWidth: 420,
      rightPanelTab: 'ai',
      splitPanes: [createInitialPane()],
      activePaneId: 'main',
      splitDirection: 'vertical',
      theme: 'light',
      effectiveTheme: 'light',
      language: 'en',
      isCommandPaletteOpen: false,
      isAIChatOpen: false,
      aiChatHistory: [],
      isGlobalSearchOpen: false,
      globalSearchQuery: '',

      // Layout actions
      toggleLeftSidebar: () => {
        set((state) => {
          state.leftSidebarOpen = !state.leftSidebarOpen;
        });
      },

      toggleRightSidebar: () => {
        set((state) => {
          state.rightSidebarOpen = !state.rightSidebarOpen;
        });
      },

      setLeftSidebarWidth: (width) => {
        set((state) => {
          state.leftSidebarWidth = Math.max(180, Math.min(400, width));
        });
      },

      setRightSidebarWidth: (width) => {
        set((state) => {
          state.rightSidebarWidth = Math.max(280, Math.min(600, width));
        });
      },

      setRightPanelTab: (tab) => {
        set((state) => {
          state.rightPanelTab = tab;
        });
      },

      // Tab actions
      openTab: (documentId, title) => {
        set((state) => {
          const activePane = state.splitPanes.find((p) => p.id === state.activePaneId);
          if (!activePane) return;

          // Check if already open
          const existingTab = activePane.tabs.find((t) => t.documentId === documentId);
          if (existingTab) {
            activePane.activeTabId = existingTab.id;
            return;
          }

          // Create new tab
          const newTab: EditorTab = {
            id: generateId(),
            documentId,
            title,
            isDirty: false,
            scrollPosition: 0,
            cursorPosition: { line: 1, column: 1 },
          };

          activePane.tabs.push(newTab);
          activePane.activeTabId = newTab.id;
        });
      },

      closeTab: (paneId, tabId) => {
        set((state) => {
          const pane = state.splitPanes.find((p) => p.id === paneId);
          if (!pane) return;

          const tabIndex = pane.tabs.findIndex((t) => t.id === tabId);
          if (tabIndex === -1) return;

          pane.tabs.splice(tabIndex, 1);

          // Update active tab if needed
          if (pane.activeTabId === tabId) {
            if (pane.tabs.length > 0) {
              // Activate the tab before or after
              const newIndex = Math.min(tabIndex, pane.tabs.length - 1);
              pane.activeTabId = pane.tabs[newIndex].id;
            } else {
              pane.activeTabId = null;
            }
          }
        });
      },

      setActiveTab: (paneId, tabId) => {
        set((state) => {
          const pane = state.splitPanes.find((p) => p.id === paneId);
          if (pane) {
            pane.activeTabId = tabId;
            state.activePaneId = paneId;
          }
        });
      },

      moveTab: (fromPaneId, toPaneId, tabId) => {
        set((state) => {
          const fromPane = state.splitPanes.find((p) => p.id === fromPaneId);
          const toPane = state.splitPanes.find((p) => p.id === toPaneId);
          if (!fromPane || !toPane) return;

          const tabIndex = fromPane.tabs.findIndex((t) => t.id === tabId);
          if (tabIndex === -1) return;

          const [tab] = fromPane.tabs.splice(tabIndex, 1);
          toPane.tabs.push(tab);
          toPane.activeTabId = tab.id;

          // Update from pane's active tab
          if (fromPane.activeTabId === tabId && fromPane.tabs.length > 0) {
            fromPane.activeTabId = fromPane.tabs[0].id;
          }
        });
      },

      updateTabDirty: (tabId, isDirty) => {
        set((state) => {
          for (const pane of state.splitPanes) {
            const tab = pane.tabs.find((t) => t.id === tabId);
            if (tab) {
              tab.isDirty = isDirty;
              break;
            }
          }
        });
      },

      // Split actions
      splitPane: (direction) => {
        set((state) => {
          const activePane = state.splitPanes.find((p) => p.id === state.activePaneId);
          if (!activePane || activePane.tabs.length === 0) return;

          // Create new pane
          const newPane: SplitPane = {
            id: generateId(),
            tabs: [],
            activeTabId: null,
          };

          state.splitPanes.push(newPane);
          state.splitDirection = direction;
        });
      },

      closePane: (paneId) => {
        set((state) => {
          if (state.splitPanes.length <= 1) return;

          const paneIndex = state.splitPanes.findIndex((p) => p.id === paneId);
          if (paneIndex === -1) return;

          state.splitPanes.splice(paneIndex, 1);

          // Update active pane if needed
          if (state.activePaneId === paneId && state.splitPanes.length > 0) {
            state.activePaneId = state.splitPanes[0].id;
          }
        });
      },

      setActivePane: (paneId) => {
        set((state) => {
          state.activePaneId = paneId;
        });
      },

      // Theme actions
      setTheme: (theme) => {
        set((state) => {
          state.theme = theme;
          if (theme === 'auto') {
            const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            state.effectiveTheme = isDark ? 'dark' : 'light';
          } else if (theme === 'soft-dark' || theme === 'dark') {
            // Normalize both 'dark' and 'soft-dark' to 'dark' for the effective theme
            state.effectiveTheme = 'dark';
          } else {
            state.effectiveTheme = theme;
          }
        });
      },

      // Language action
      setLanguage: (language) => {
        set((state) => {
          state.language = language;
        });
      },

      // Command palette
      toggleCommandPalette: () => {
        set((state) => {
          state.isCommandPaletteOpen = !state.isCommandPaletteOpen;
        });
      },

      // AI actions
      toggleAIChat: () => {
        set((state) => {
          state.isAIChatOpen = !state.isAIChatOpen;
        });
      },

      addAIChatMessage: (role, content) => {
        set((state) => {
          state.aiChatHistory.push({
            id: generateId(),
            role,
            content,
            timestamp: new Date().toISOString(),
          });
        });
      },

      clearAIChatHistory: () => {
        set((state) => {
          state.aiChatHistory = [];
        });
      },

      // Search actions
      toggleGlobalSearch: () => {
        set((state) => {
          state.isGlobalSearchOpen = !state.isGlobalSearchOpen;
        });
      },

      setGlobalSearchQuery: (query) => {
        set((state) => {
          state.globalSearchQuery = query;
        });
      },

      // Getters
      getActiveTab: () => {
        const state = get();
        const activePane = state.splitPanes.find((p) => p.id === state.activePaneId);
        if (!activePane || !activePane.activeTabId) return null;
        return activePane.tabs.find((t) => t.id === activePane.activeTabId) || null;
      },

      getAllOpenDocumentIds: () => {
        const state = get();
        const ids = new Set<string>();
        state.splitPanes.forEach((pane) => {
          pane.tabs.forEach((tab) => {
            ids.add(tab.documentId);
          });
        });
        return Array.from(ids);
      },

      // Simplified accessors - computed from splitPanes
      get openTabs() {
        const state = get();
        const mainPane = state.splitPanes.find(p => p.id === state.activePaneId) || state.splitPanes[0];
        if (!mainPane) return [];
        return mainPane.tabs.map(tab => ({
          id: tab.id,
          docId: tab.documentId,
          title: tab.title,
          isModified: tab.isDirty
        }));
      },

      get activeTabId() {
        const state = get();
        const mainPane = state.splitPanes.find(p => p.id === state.activePaneId) || state.splitPanes[0];
        return mainPane?.activeTabId || null;
      },

      // Simplified actions
      openDocumentTab: (docId, title) => {
        const state = get();
        state.openTab(docId, title);
      },

      closeTabSimple: (tabId) => {
        const state = get();
        const mainPane = state.splitPanes.find(p => p.id === state.activePaneId) || state.splitPanes[0];
        if (mainPane) {
          state.closeTab(mainPane.id, tabId);
        }
      },

      setActiveTabSimple: (tabId) => {
        const state = get();
        const mainPane = state.splitPanes.find(p => p.id === state.activePaneId) || state.splitPanes[0];
        if (mainPane) {
          state.setActiveTab(mainPane.id, tabId);
        }
      },
    })),
    {
      name: 'vspec-workspace',
      partialize: (state) => ({
        leftSidebarOpen: state.leftSidebarOpen,
        leftSidebarWidth: state.leftSidebarWidth,
        rightSidebarOpen: state.rightSidebarOpen,
        rightSidebarWidth: state.rightSidebarWidth,
        theme: state.theme,
        effectiveTheme: state.effectiveTheme,
        language: state.language,
      }),
    }
  )
);

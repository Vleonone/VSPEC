import { describe, it, expect, beforeEach } from 'vitest';
import { useWorkspaceStore } from '../app/stores/workspaceStore';

describe('WorkspaceStore', () => {
  beforeEach(() => {
    localStorage.clear();
    // Reset the store state between tests
    const { setState } = useWorkspaceStore;
    setState({
      leftSidebarOpen: true,
      leftSidebarWidth: 240,
      rightSidebarOpen: true,
      rightSidebarWidth: 420,
      rightPanelTab: 'ai',
      splitPanes: [{ id: 'main', tabs: [], activeTabId: null }],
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
    });
  });

  describe('Theme Management', () => {
    it('should default to light theme', () => {
      const state = useWorkspaceStore.getState();
      expect(state.theme).toBe('light');
      expect(state.effectiveTheme).toBe('light');
    });

    it('should set dark theme correctly', () => {
      useWorkspaceStore.getState().setTheme('dark');
      const state = useWorkspaceStore.getState();
      expect(state.theme).toBe('dark');
      expect(state.effectiveTheme).toBe('dark');
    });

    it('should set soft-dark theme and normalize effectiveTheme to dark', () => {
      useWorkspaceStore.getState().setTheme('soft-dark');
      const state = useWorkspaceStore.getState();
      expect(state.theme).toBe('soft-dark');
      expect(state.effectiveTheme).toBe('dark');
    });

    it('should set sepia theme correctly', () => {
      useWorkspaceStore.getState().setTheme('sepia');
      const state = useWorkspaceStore.getState();
      expect(state.theme).toBe('sepia');
      expect(state.effectiveTheme).toBe('sepia');
    });

    it('should resolve auto theme based on system preference', () => {
      useWorkspaceStore.getState().setTheme('auto');
      const state = useWorkspaceStore.getState();
      expect(state.theme).toBe('auto');
      // Default matchMedia returns false (light mode)
      expect(state.effectiveTheme).toBe('light');
    });

    it('should persist theme in state for Zustand persist middleware', () => {
      useWorkspaceStore.getState().setTheme('dark');
      const state = useWorkspaceStore.getState();
      expect(state.theme).toBe('dark');
      expect(state.effectiveTheme).toBe('dark');
    });
  });

  describe('Layout Management', () => {
    it('should toggle left sidebar', () => {
      expect(useWorkspaceStore.getState().leftSidebarOpen).toBe(true);
      useWorkspaceStore.getState().toggleLeftSidebar();
      expect(useWorkspaceStore.getState().leftSidebarOpen).toBe(false);
      useWorkspaceStore.getState().toggleLeftSidebar();
      expect(useWorkspaceStore.getState().leftSidebarOpen).toBe(true);
    });

    it('should toggle right sidebar', () => {
      expect(useWorkspaceStore.getState().rightSidebarOpen).toBe(true);
      useWorkspaceStore.getState().toggleRightSidebar();
      expect(useWorkspaceStore.getState().rightSidebarOpen).toBe(false);
    });

    it('should clamp left sidebar width', () => {
      useWorkspaceStore.getState().setLeftSidebarWidth(100);
      expect(useWorkspaceStore.getState().leftSidebarWidth).toBe(180); // min

      useWorkspaceStore.getState().setLeftSidebarWidth(500);
      expect(useWorkspaceStore.getState().leftSidebarWidth).toBe(400); // max
    });

    it('should clamp right sidebar width', () => {
      useWorkspaceStore.getState().setRightSidebarWidth(100);
      expect(useWorkspaceStore.getState().rightSidebarWidth).toBe(280); // min

      useWorkspaceStore.getState().setRightSidebarWidth(800);
      expect(useWorkspaceStore.getState().rightSidebarWidth).toBe(600); // max
    });
  });

  describe('Tab Management', () => {
    // Helper to get tabs from splitPanes directly (computed getters don't survive setState)
    const getMainPane = () => {
      const state = useWorkspaceStore.getState();
      return state.splitPanes.find(p => p.id === state.activePaneId) || state.splitPanes[0];
    };

    it('should open a new tab', () => {
      useWorkspaceStore.getState().openTab('doc-1', 'Test Document');
      const pane = getMainPane();
      expect(pane.tabs).toHaveLength(1);
      expect(pane.tabs[0].documentId).toBe('doc-1');
      expect(pane.tabs[0].title).toBe('Test Document');
    });

    it('should not duplicate tabs for the same document', () => {
      useWorkspaceStore.getState().openTab('doc-1', 'Test Document');
      useWorkspaceStore.getState().openTab('doc-1', 'Test Document');
      const pane = getMainPane();
      expect(pane.tabs).toHaveLength(1);
    });

    it('should close a tab', () => {
      useWorkspaceStore.getState().openTab('doc-1', 'Doc 1');
      useWorkspaceStore.getState().openTab('doc-2', 'Doc 2');
      let pane = getMainPane();
      expect(pane.tabs).toHaveLength(2);

      useWorkspaceStore.getState().closeTab(pane.id, pane.tabs[0].id);
      pane = getMainPane();
      expect(pane.tabs).toHaveLength(1);
      expect(pane.tabs[0].documentId).toBe('doc-2');
    });

    it('should set active tab', () => {
      useWorkspaceStore.getState().openTab('doc-1', 'Doc 1');
      useWorkspaceStore.getState().openTab('doc-2', 'Doc 2');
      const pane = getMainPane();
      // After opening doc-2, it should be active
      expect(pane.activeTabId).toBe(pane.tabs[1].id);
      // Switch to doc-1
      useWorkspaceStore.getState().setActiveTab(pane.id, pane.tabs[0].id);
      expect(getMainPane().activeTabId).toBe(pane.tabs[0].id);
    });

    it('should update tab dirty state', () => {
      useWorkspaceStore.getState().openTab('doc-1', 'Doc 1');
      const pane = getMainPane();
      expect(pane.tabs[0].isDirty).toBe(false);

      useWorkspaceStore.getState().updateTabDirty(pane.tabs[0].id, true);
      expect(getMainPane().tabs[0].isDirty).toBe(true);
    });
  });

  describe('Language Management', () => {
    it('should default to English', () => {
      expect(useWorkspaceStore.getState().language).toBe('en');
    });

    it('should change language', () => {
      useWorkspaceStore.getState().setLanguage('zh-CN');
      expect(useWorkspaceStore.getState().language).toBe('zh-CN');
    });
  });

  describe('AI Chat', () => {
    it('should toggle AI chat', () => {
      expect(useWorkspaceStore.getState().isAIChatOpen).toBe(false);
      useWorkspaceStore.getState().toggleAIChat();
      expect(useWorkspaceStore.getState().isAIChatOpen).toBe(true);
    });

    it('should add and clear chat messages', () => {
      useWorkspaceStore.getState().addAIChatMessage('user', 'Hello');
      useWorkspaceStore.getState().addAIChatMessage('assistant', 'Hi there');
      expect(useWorkspaceStore.getState().aiChatHistory).toHaveLength(2);
      expect(useWorkspaceStore.getState().aiChatHistory[0].role).toBe('user');
      expect(useWorkspaceStore.getState().aiChatHistory[1].role).toBe('assistant');

      useWorkspaceStore.getState().clearAIChatHistory();
      expect(useWorkspaceStore.getState().aiChatHistory).toHaveLength(0);
    });
  });

  describe('Command Palette', () => {
    it('should toggle command palette', () => {
      expect(useWorkspaceStore.getState().isCommandPaletteOpen).toBe(false);
      useWorkspaceStore.getState().toggleCommandPalette();
      expect(useWorkspaceStore.getState().isCommandPaletteOpen).toBe(true);
    });
  });

  describe('Global Search', () => {
    it('should toggle search and set query', () => {
      expect(useWorkspaceStore.getState().isGlobalSearchOpen).toBe(false);
      useWorkspaceStore.getState().toggleGlobalSearch();
      expect(useWorkspaceStore.getState().isGlobalSearchOpen).toBe(true);

      useWorkspaceStore.getState().setGlobalSearchQuery('test query');
      expect(useWorkspaceStore.getState().globalSearchQuery).toBe('test query');
    });
  });
});

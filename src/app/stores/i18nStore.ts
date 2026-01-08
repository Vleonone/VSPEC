/**
 * i18n Store - Internationalization State Management
 * Manages language selection and translations
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Supported languages in geographic order (West → East)
export const SUPPORTED_LOCALES = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸', region: 'Americas' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸', region: 'Europe' },
  { code: 'th', name: 'Thai', nativeName: 'ไทย', flag: '🇹🇭', region: 'Southeast Asia' },
  { code: 'zh-CN', name: 'Chinese (Simplified)', nativeName: '简体中文', flag: '🇨🇳', region: 'East Asia' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵', region: 'East Asia' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', flag: '🇰🇷', region: 'East Asia' },
] as const;

export type LocaleCode = typeof SUPPORTED_LOCALES[number]['code'];

// Translation keys structure
export interface TranslationKeys {
  // Navigation
  nav: {
    features: string;
    pricing: string;
    docs: string;
    templates: string;
    canvas: string;
    dashboard: string;
    settings: string;
    login: string;
    signup: string;
    logout: string;
    howItWorks: string;
    workspace: string;
    myDocuments: string;
    descriptions: {
      features: string;
      pricing: string;
      docs: string;
      templates: string;
      canvas: string;
      api: string;
    };
  };
  // Hero section
  hero: {
    title: string;
    titleHighlight: string;
    rotatingWords: string[];
    description: string;
    cta: {
      start: string;
      demo: string;
      signIn: string;
    };
  };
  // Common
  common: {
    loading: string;
    error: string;
    success: string;
    cancel: string;
    confirm: string;
    save: string;
    delete: string;
    edit: string;
    search: string;
    filter: string;
    all: string;
    free: string;
    premium: string;
    new: string;
    back: string;
    goHome: string;
    goBack: string;
  };
  // Auth
  auth: {
    email: string;
    password: string;
    forgotPassword: string;
    rememberMe: string;
    continueWith: string;
    orContinueWith: string;
    orUseEmail: string;
    noAccount: string;
    hasAccount: string;
    signUp: string;
    signIn: string;
    signInTitle: string;
    signInDesc: string;
    signingIn: string;
    createAccount: string;
    verifyEmail: string;
    checkEmail: string;
    connected: string;
    redirecting: string;
    endToEndEncryption: string;
    crossDeviceSync: string;
    termsAgree: string;
    and: string;
  };
  // Templates
  templates: {
    title: string;
    description: string;
    searchPlaceholder: string;
    categories: {
      all: string;
      invoice: string;
      legal: string;
      api: string;
      product: string;
      technical: string;
      sop: string;
      startup: string;
    };
    useTemplate: string;
    preview: string;
    downloads: string;
  };
  // Footer
  footer: {
    copyright: string;
    terms: string;
    privacy: string;
    contact: string;
    documentation: string;
    poweredBy: string;
  };
  // 404 Page
  notFound: {
    title: string;
    subtitle: string;
    description: string;
    helpText: string;
  };
  // Signup page
  signup: {
    title: string;
    description: string;
    features: {
      aiChecks: string;
      collaboration: string;
      versionControl: string;
      search: string;
    };
    trialInfo: string;
    orCreateAccount: string;
    signUpWith: string;
    useExistingAccount: string;
    continueWithGithub: string;
    continueWithGoogle: string;
    connecting: string;
    did: {
      title: string;
      promo: string;
      description: string;
      success: string;
      activated: string;
    };
    form: {
      firstName: string;
      lastName: string;
      workEmail: string;
      password: string;
      passwordPlaceholder: string;
      passwordHint: string;
      creatingAccount: string;
      createAccount: string;
    };
    haveAccount: string;
  };
  // Dashboard page
  dashboard: {
    header: {
      tagline: string;
      search: string;
      notifications: string;
      settings: string;
    };
    userMenu: {
      online: string;
      myDocuments: string;
      signOut: string;
    };
    notifications: {
      title: string;
      close: string;
      noNotifications: string;
    };
    search: {
      placeholder: string;
      results: string;
      result: string;
      noResults: string;
    };
    hero: {
      create: string;
      document: string;
      description: string;
      startWriting: string;
    };
    workspace: {
      title: string;
      subtitle: string;
      myDocuments: {
        title: string;
        description: string;
        linkText: string;
      };
      editor: {
        title: string;
        description: string;
        linkText: string;
      };
      canvas: {
        title: string;
        description: string;
        linkText: string;
      };
      templates: {
        title: string;
        description: string;
        linkText: string;
      };
    };
    stats: {
      totalDocuments: string;
      thisWeek: string;
      protected: string;
      folders: string;
    };
    activity: {
      title: string;
      documentCreated: string;
      documentUpdated: string;
      viewAll: string;
    };
    aiTools: {
      title: string;
      subtitle: string;
    };
    tour: {
      createDocument: {
        title: string;
        description: string;
      };
      myDocuments: {
        title: string;
        description: string;
      };
      editor: {
        title: string;
        description: string;
      };
      templates: {
        title: string;
        description: string;
      };
      canvas: {
        title: string;
        description: string;
      };
    };
  };
  // Workspace/Editor page
  workspace: {
    untitledDocument: string;
    save: string;
    saving: string;
    saved: string;
    unsaved: string;
    publish: string;
    publishing: string;
    published: string;
    newDocument: string;
    fromTemplate: string;
    saveDocument: string;
    exportDocument: string;
    publishDocument: string;
    structureView: string;
    keyboardShortcuts: string;
    incorrectPassword: string;
    documentPublished: string;
    documentSavedLocally: string;
    publishFailed: string;
    // Editor mode buttons
    edit: string;
    preview: string;
    export: string;
    // Toolbar items
    aiTools: string;
    team: string;
    templateMarketplace: string;
    // Sidebar/FileTree
    sidebar: {
      searchDocuments: string;
      newDocument: string;
      aiGenerated: string;
      aiGeneratedDesc: string;
      recent: string;
      recentDesc: string;
      favorites: string;
      favoritesDesc: string;
      trash: string;
      trashDesc: string;
      manualOrder: string;
      newestFirst: string;
      oldestFirst: string;
      byName: string;
      dragToReorder: string;
      recentlyUpdated: string;
      aToZ: string;
      earliestUpdated: string;
      dragFilesHere: string;
    };
    // Keyboard shortcuts
    shortcuts: {
      commandPalette: string;
      exportMenu: string;
      showShortcuts: string;
      closeModal: string;
      editorSection: string;
      copy: string;
      paste: string;
      cut: string;
      undo: string;
      redo: string;
      bold: string;
      italic: string;
      underline: string;
    };
    // Documents page
    documentsPage: {
      title: string;
      newDocument: string;
      searchPlaceholder: string;
      lastUpdated: string;
      dateCreated: string;
      sortByTitle: string;
      allDocuments: string;
      noDocuments: string;
      tryDifferentSearch: string;
      createFirst: string;
      duplicate: string;
      share: string;
      delete: string;
      starred: string;
      sharingComingSoon: string;
    };
    // Publish modal
    publishModal: {
      title: string;
      updateTitle: string;
      urlType: string;
      slug: string;
      visibility: string;
      public: string;
      publicDesc: string;
      unlisted: string;
      unlistedDesc: string;
      private: string;
      privateDesc: string;
      publishStyle: string;
      tags: string;
      tagsMax: string;
      description: string;
      optional: string;
      seoSettings: string;
      metaTitle: string;
      metaDescription: string;
      socialShareImage: string;
      hideFromSearch: string;
      addNoindex: string;
      passwordProtection: string;
      enabled: string;
      password: string;
      confirmPassword: string;
      passwordsDoNotMatch: string;
      removePasswordProtection: string;
      enterPassword: string;
      setPasswordFor: string;
      enterPasswordFor: string;
      removePasswordFor: string;
      cancel: string;
      publishNow: string;
      update: string;
      publishing: string;
      published: string;
      docStyle: string;
      pageStyle: string;
      postStyle: string;
      standardTheme: string;
      standardThemeDesc: string;
      minimalTheme: string;
      minimalThemeDesc: string;
      docsTheme: string;
      docsThemeDesc: string;
      blogTheme: string;
      blogThemeDesc: string;
      addTags: string;
      brieflyDescribe: string;
      customTitleForSearch: string;
      summaryForSearchEngines: string;
      recommended: string;
      shownWhenShared: string;
      requirePassword: string;
    };
    // Context menu (right-click)
    contextMenu: {
      rename: string;
      createSubDocument: string;
      copy: string;
      moveTo: string;
      addToFavorites: string;
      removeFromFavorites: string;
      addTags: string;
      unlockSession: string;
      removeLock: string;
      lockWithPassword: string;
      delete: string;
      restore: string;
      deletePermanently: string;
      deleteFolder: string;
      newDocument: string;
      lockDocument: string;
      unlockDocument: string;
      removeDocLock: string;
      moveDocument: string;
      selectFolder: string;
      rootNoFolder: string;
      move: string;
      manageTags: string;
      addRemoveTags: string;
      noTagsAdded: string;
      enterTagName: string;
      add: string;
      aiAutoTag: string;
      saveTags: string;
      confirmBatchDelete: string;
      batchDeleteDesc: string;
      deleteDocuments: string;
      passwordRequired: string;
      passwordMinLength: string;
    };
  };
  // Landing page sections
  landing: {
    whyVspec: {
      title: string;
      subtitle: string;
      features: {
        aiTitle: string;
        aiDesc: string;
        aiHighlight: string;
        graphTitle: string;
        graphDesc: string;
        graphHighlight: string;
        collabTitle: string;
        collabDesc: string;
        collabHighlight: string;
        qualityTitle: string;
        qualityDesc: string;
        qualityHighlight: string;
      };
    };
    howItWorks: {
      title: string;
      subtitle: string;
    };
    pricing: {
      title: string;
      subtitle: string;
      proTip: string;
    };
    stats: {
      title: string;
      documents: string;
      errors: string;
      saved: string;
      satisfaction: string;
    };
    useCases: {
      title: string;
      subtitle: string;
    };
    cta: {
      title: string;
      subtitle: string;
      startFree: string;
      viewPricing: string;
      joinTeams: string;
    };
  };
}

// Translations
const translations: Record<LocaleCode, TranslationKeys> = {
  en: {
    nav: {
      features: 'Features',
      pricing: 'Pricing',
      docs: 'Docs',
      templates: 'Templates',
      canvas: 'Canvas',
      dashboard: 'Dashboard',
      settings: 'Settings',
      login: 'Log in',
      signup: 'Sign up',
      logout: 'Log out',
      howItWorks: 'How it Works',
      workspace: 'Workspace',
      myDocuments: 'My Documents',
      descriptions: {
        features: 'AI-powered document creation',
        pricing: 'Simple, transparent pricing',
        docs: 'Learn how to use VSPEC',
        templates: 'Start with pre-built templates',
        canvas: 'Visual document builder',
        api: 'Developer documentation',
      },
    },
    hero: {
      title: 'Documentation platform,',
      titleHighlight: 'for every',
      rotatingWords: ['spec', 'API', 'guide', 'PRD'],
      description: 'VSPEC powers the complete documentation workflow — from AI-driven error checking to narrative integration. Create high-quality specs with automated structure analysis.',
      cta: {
        start: 'Get Started',
        demo: 'View Demo',
        signIn: 'Sign in',
      },
    },
    common: {
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
      cancel: 'Cancel',
      confirm: 'Confirm',
      save: 'Save',
      delete: 'Delete',
      edit: 'Edit',
      search: 'Search',
      filter: 'Filter',
      all: 'All',
      free: 'Free',
      premium: 'Premium',
      new: 'New',
      back: 'Back',
      goHome: 'Go Home',
      goBack: 'Go Back',
    },
    auth: {
      email: 'Email',
      password: 'Password',
      forgotPassword: 'Forgot password?',
      rememberMe: 'Remember me',
      continueWith: 'Continue with',
      orContinueWith: 'or continue with',
      orUseEmail: 'or use email',
      noAccount: "Don't have an account?",
      hasAccount: 'Already have an account?',
      signUp: 'Sign up',
      signIn: 'Sign in',
      signInTitle: 'Sign in',
      signInDesc: 'Access your documentation workspace and continue your work.',
      signingIn: 'Signing in...',
      createAccount: 'Create account',
      verifyEmail: 'Verify your email',
      checkEmail: 'Check your email for a verification link',
      connected: 'Connected!',
      redirecting: 'Redirecting...',
      endToEndEncryption: 'End-to-end encryption',
      crossDeviceSync: 'Cross-device synchronization',
      termsAgree: 'By signing in, you agree to our',
      and: 'and',
    },
    templates: {
      title: 'Template Marketplace',
      description: 'Professional documentation templates',
      searchPlaceholder: 'Search templates...',
      categories: {
        all: 'All Templates',
        invoice: 'Invoices',
        legal: 'Legal',
        api: 'API & SDK',
        product: 'Product',
        technical: 'Technical',
        sop: 'SOP & Process',
        startup: 'Startup',
      },
      useTemplate: 'Use Template',
      preview: 'Preview',
      downloads: 'downloads',
    },
    footer: {
      copyright: '© 2025 VSPEC. All rights reserved.',
      terms: 'Terms of Service',
      privacy: 'Privacy Policy',
      contact: 'Contact',
      documentation: 'Documentation',
      poweredBy: 'Powered by VelonLabs',
    },
    notFound: {
      title: 'Page Not Found',
      subtitle: "Sorry, the page you're looking for doesn't exist.",
      description: 'It might have been moved or deleted.',
      helpText: 'Looking for something? Try these:',
    },
    signup: {
      title: 'Create account',
      description: 'AI-driven documentation platform for specification writing and quality assurance.',
      features: {
        aiChecks: 'AI-powered quality checks',
        collaboration: 'Real-time collaboration',
        versionControl: 'Version control',
        search: 'Advanced search',
      },
      trialInfo: '14-day trial period • No payment required • Cancel anytime',
      orCreateAccount: 'or create account',
      signUpWith: 'Sign up with',
      useExistingAccount: 'Use existing account for quick setup',
      continueWithGithub: 'Continue with GitHub',
      continueWithGoogle: 'Continue with Google',
      connecting: 'Connecting...',
      did: {
        title: 'Decentralized Identity (DID)',
        promo: '1 MONTH PRO FREE',
        description: 'Secure, private authentication with your Web3 wallet',
        success: 'DID Authentication Successful',
        activated: '1 month PRO subscription activated • Redirecting...',
      },
      form: {
        firstName: 'First name',
        lastName: 'Last name',
        workEmail: 'Work email',
        password: 'Password',
        passwordPlaceholder: 'At least 8 characters',
        passwordHint: 'Minimum 8 characters with letters and numbers',
        creatingAccount: 'Creating account...',
        createAccount: 'Create Account',
      },
      haveAccount: 'Have an account?',
    },
    workspace: {
      untitledDocument: 'Untitled Document',
      save: 'Save',
      saving: 'Saving...',
      saved: 'Saved',
      unsaved: 'Save*',
      publish: 'Publish',
      publishing: 'Publishing...',
      published: 'Published!',
      newDocument: 'New Document',
      fromTemplate: 'From Template',
      saveDocument: 'Save Document',
      exportDocument: 'Export Document',
      publishDocument: 'Publish Document',
      structureView: 'Structure View',
      keyboardShortcuts: 'Keyboard Shortcuts',
      incorrectPassword: 'Incorrect password. Please try again.',
      documentPublished: 'Document published successfully!',
      documentSavedLocally: 'Document saved locally. Log in to publish to the cloud.',
      publishFailed: 'Publish failed',
      edit: 'Edit',
      preview: 'Preview',
      export: 'Export',
      aiTools: 'AI Tools',
      team: 'Team',
      templateMarketplace: 'Template Marketplace',
      sidebar: {
        searchDocuments: 'Search documents...',
        newDocument: 'New',
        aiGenerated: 'AI Generated',
        aiGeneratedDesc: 'Use AI tools to generate content',
        recent: 'Recent',
        recentDesc: 'Recently edited docs appear here',
        favorites: 'Favorites',
        favoritesDesc: 'Right-click document → Add to Favorites',
        trash: 'Trash',
        trashDesc: 'Deleted docs can be restored',
        manualOrder: 'Manual Order',
        newestFirst: 'Newest First',
        oldestFirst: 'Oldest First',
        byName: 'By Name',
        dragToReorder: 'Drag to reorder',
        recentlyUpdated: 'Recently updated',
        aToZ: 'A to Z',
        earliestUpdated: 'Earliest updated',
        dragFilesHere: 'Drag files here or create new',
      },
      shortcuts: {
        commandPalette: 'Command palette',
        exportMenu: 'Export menu',
        showShortcuts: 'Show shortcuts',
        closeModal: 'Close modal',
        editorSection: 'Editor',
        copy: 'Copy',
        paste: 'Paste',
        cut: 'Cut',
        undo: 'Undo',
        redo: 'Redo',
        bold: 'Bold',
        italic: 'Italic',
        underline: 'Underline',
      },
      documentsPage: {
        title: 'My Documents',
        newDocument: 'New Document',
        searchPlaceholder: 'Search documents...',
        lastUpdated: 'Last Updated',
        dateCreated: 'Date Created',
        sortByTitle: 'Title',
        allDocuments: 'All Documents',
        noDocuments: 'No documents found',
        tryDifferentSearch: 'Try a different search term',
        createFirst: 'Create your first document to get started',
        duplicate: 'Duplicate',
        share: 'Share',
        delete: 'Delete',
        starred: 'Starred',
        sharingComingSoon: 'Sharing coming soon',
      },
      publishModal: {
        title: 'Publish Document',
        updateTitle: 'Update Publication',
        urlType: 'URL Type',
        slug: 'Slug',
        visibility: 'Visibility',
        public: 'Public',
        publicDesc: 'Visible to everyone',
        unlisted: 'Unlisted',
        unlistedDesc: 'Anyone with link',
        private: 'Private',
        privateDesc: 'Only you',
        publishStyle: 'Publish Style',
        tags: 'Tags',
        tagsMax: 'max 5',
        description: 'Description',
        optional: 'optional',
        seoSettings: 'SEO Settings',
        metaTitle: 'Meta Title',
        metaDescription: 'Meta Description',
        socialShareImage: 'Social Share Image (Open Graph)',
        hideFromSearch: 'Hide from search engines',
        addNoindex: 'Add noindex meta tag to prevent indexing',
        passwordProtection: 'Password Protection',
        enabled: 'Enabled',
        password: 'Password',
        confirmPassword: 'Confirm Password',
        passwordsDoNotMatch: 'Passwords do not match',
        removePasswordProtection: 'Remove Password Protection',
        enterPassword: 'Enter password',
        setPasswordFor: 'Set a password to protect',
        enterPasswordFor: 'Enter password to view',
        removePasswordFor: 'Enter password to remove lock from',
        cancel: 'Cancel',
        publishNow: 'Publish Now',
        update: 'Update',
        publishing: 'Publishing...',
        published: 'Published',
        docStyle: 'Documentation style',
        pageStyle: 'Page/article style',
        postStyle: 'Blog post style',
        standardTheme: 'Standard',
        standardThemeDesc: 'Clean, professional reading experience',
        minimalTheme: 'Minimal',
        minimalThemeDesc: 'Focus on content, distraction-free',
        docsTheme: 'Docs',
        docsThemeDesc: 'Technical documentation with TOC',
        blogTheme: 'Blog',
        blogThemeDesc: 'Perfect for articles and stories',
        addTags: 'Add tags...',
        brieflyDescribe: 'Briefly describe this document...',
        customTitleForSearch: 'Custom title for search results',
        summaryForSearchEngines: 'Shown in search results',
        recommended: 'Recommended: 1200×630px',
        shownWhenShared: 'Shown when shared on social media',
        requirePassword: 'Require a password to view this published document.',
      },
      contextMenu: {
        rename: 'Rename',
        createSubDocument: 'Create Sub-document',
        copy: 'Copy',
        moveTo: 'Move to...',
        addToFavorites: 'Add to Favorites',
        removeFromFavorites: 'Remove from Favorites',
        addTags: 'Add Tags',
        unlockSession: 'Unlock (Session)',
        removeLock: 'Remove Lock',
        lockWithPassword: 'Lock with Password',
        delete: 'Delete',
        restore: 'Restore',
        deletePermanently: 'Delete Permanently',
        deleteFolder: 'Delete Folder',
        newDocument: 'New Document',
        lockDocument: 'Lock Document',
        unlockDocument: 'Unlock Document',
        removeDocLock: 'Remove Lock',
        moveDocument: 'Move Document',
        selectFolder: 'Select a folder for',
        rootNoFolder: 'Root (No folder)',
        move: 'Move',
        manageTags: 'Manage Tags',
        addRemoveTags: 'Add or remove tags for',
        noTagsAdded: 'No tags added',
        enterTagName: 'Enter tag name...',
        add: 'Add',
        aiAutoTag: 'AI Auto-Tag',
        saveTags: 'Save Tags',
        confirmBatchDelete: 'Confirm Batch Delete',
        batchDeleteDesc: 'This action can be undone from the Trash folder.',
        deleteDocuments: 'Delete Documents',
        passwordRequired: 'Please enter a password',
        passwordMinLength: 'Password must be at least 4 characters',
      },
    },
    dashboard: {
      header: {
        tagline: 'Corporate Knowledge OS',
        search: 'Search',
        notifications: 'Notifications',
        settings: 'Settings',
      },
      userMenu: {
        online: 'Online',
        myDocuments: 'My Documents',
        signOut: 'Sign Out',
      },
      notifications: {
        title: 'Notifications',
        close: 'Close',
        noNotifications: 'No recent notifications',
      },
      search: {
        placeholder: 'Search documents, templates, settings...',
        results: 'results',
        result: 'result',
        noResults: 'No results for',
      },
      hero: {
        create: 'Create',
        document: 'Document',
        description: 'Start a new document with AI-powered assistance, templates, and real-time collaboration',
        startWriting: 'Start Writing',
      },
      workspace: {
        title: 'Workspace',
        subtitle: 'Your tools and documents',
        myDocuments: {
          title: 'My Documents',
          description: 'Browse and manage your document library',
          linkText: 'Browse',
        },
        editor: {
          title: 'Workspace',
          description: 'Write with AI-powered assistance',
          linkText: 'Open Workspace',
        },
        canvas: {
          title: 'Canvas',
          description: 'Visual mind mapping workspace',
          linkText: 'Open Canvas',
        },
        templates: {
          title: 'Templates',
          description: '100+ professional templates',
          linkText: 'Browse',
        },
      },
      stats: {
        totalDocuments: 'Total Documents',
        thisWeek: 'This Week',
        protected: 'Protected',
        folders: 'Folders',
      },
      activity: {
        title: 'Recent Activity',
        documentCreated: 'Document created',
        documentUpdated: 'Document updated',
        viewAll: 'View all documents',
      },
      aiTools: {
        title: 'AI Tools Preview',
        subtitle: 'Preview of AI-powered document analysis features',
      },
      tour: {
        createDocument: {
          title: 'Create New Document',
          description: 'Click here to start a new document. You can write with AI assistance, use templates, or start from scratch.',
        },
        myDocuments: {
          title: 'My Documents',
          description: 'Access all your saved documents here. You can search, filter, organize into folders, and manage your library.',
        },
        editor: {
          title: 'AI Editor',
          description: 'Open the AI-powered editor. Get real-time suggestions, grammar fixes, and intelligent writing assistance.',
        },
        templates: {
          title: 'Templates Library',
          description: 'Browse 100+ professional templates for PRDs, API docs, legal documents, and more. Save time with ready-made formats.',
        },
        canvas: {
          title: 'Visual Canvas',
          description: 'Create mind maps and visual documentation plans. Perfect for brainstorming and organizing complex projects. (PRO feature)',
        },
      },
    },
    landing: {
      whyVspec: {
        title: 'Why teams choose Vspec',
        subtitle: 'The only documentation platform built for quality-first teams who need AI-powered error detection',
        features: {
          aiTitle: 'AI that actually understands',
          aiDesc: 'Not just spell-check. Our AI analyzes logic flow, terminology consistency, and structural coherence across your entire documentation.',
          aiHighlight: 'Save 10+ hours/week on reviews',
          graphTitle: 'Auto structure visualization',
          graphDesc: 'Obsidian-style graph view automatically generated from your content. See document relationships and gaps instantly.',
          graphHighlight: 'Find missing docs in seconds',
          collabTitle: 'Real-time collaboration',
          collabDesc: 'Multiple editors, live cursor tracking, conflict-free merging. Like Figma, but for documentation.',
          collabHighlight: '3x faster team updates',
          qualityTitle: 'Quality scoring built-in',
          qualityDesc: 'Every document gets a quality score. Track improvement over time and enforce documentation standards automatically.',
          qualityHighlight: '80% fewer errors in production',
        },
      },
      howItWorks: {
        title: 'How it works',
        subtitle: 'From draft to published documentation',
      },
      pricing: {
        title: 'Built for every team size',
        subtitle: 'Start free to experience AI-powered documentation. Upgrade when you need advanced features and team collaboration.',
        proTip: 'Pro users save 10+ hours per week with advanced AI analysis',
      },
      stats: {
        title: 'Trusted by documentation teams worldwide',
        documents: 'Documents analyzed',
        errors: 'Fewer errors in production',
        saved: 'Saved per week per team',
        satisfaction: 'Customer satisfaction',
      },
      useCases: {
        title: 'Built for every documentation need',
        subtitle: 'From startups to enterprises, Vspec adapts to your workflow',
      },
      cta: {
        title: 'Ready to elevate your documentation?',
        subtitle: 'Start free. No credit card required. Upgrade anytime.',
        startFree: 'Start for free',
        viewPricing: 'View pricing',
        joinTeams: 'Join 500+ teams using Vspec to build better documentation',
      },
    },
  },
  es: {
    nav: {
      features: 'Características',
      pricing: 'Precios',
      docs: 'Documentación',
      templates: 'Plantillas',
      canvas: 'Canvas',
      dashboard: 'Panel',
      settings: 'Configuración',
      login: 'Iniciar sesión',
      signup: 'Registrarse',
      logout: 'Cerrar sesión',
      howItWorks: 'Cómo Funciona',
      workspace: 'Espacio de trabajo',
      myDocuments: 'Mis Documentos',
      descriptions: {
        features: 'Creación de documentos con IA',
        pricing: 'Precios simples y transparentes',
        docs: 'Aprende a usar VSPEC',
        templates: 'Comienza con plantillas predefinidas',
        canvas: 'Constructor visual de documentos',
        api: 'Documentación para desarrolladores',
      },
    },
    hero: {
      title: 'Plataforma de documentación,',
      titleHighlight: 'para cada',
      rotatingWords: ['spec', 'API', 'guía', 'PRD'],
      description: 'VSPEC impulsa el flujo de trabajo de documentación completo — desde la verificación de errores con IA hasta la integración narrativa.',
      cta: {
        start: 'Comenzar',
        demo: 'Ver Demo',
        signIn: 'Iniciar sesión',
      },
    },
    common: {
      loading: 'Cargando...',
      error: 'Error',
      success: 'Éxito',
      cancel: 'Cancelar',
      confirm: 'Confirmar',
      save: 'Guardar',
      delete: 'Eliminar',
      edit: 'Editar',
      search: 'Buscar',
      filter: 'Filtrar',
      all: 'Todo',
      free: 'Gratis',
      premium: 'Premium',
      new: 'Nuevo',
      back: 'Volver',
      goHome: 'Ir al Inicio',
      goBack: 'Volver Atrás',
    },
    auth: {
      email: 'Correo electrónico',
      password: 'Contraseña',
      forgotPassword: '¿Olvidaste tu contraseña?',
      rememberMe: 'Recordarme',
      continueWith: 'Continuar con',
      orContinueWith: 'o continuar con',
      orUseEmail: 'o usar correo',
      noAccount: '¿No tienes una cuenta?',
      hasAccount: '¿Ya tienes una cuenta?',
      signUp: 'Registrarse',
      signIn: 'Iniciar sesión',
      signInTitle: 'Iniciar sesión',
      signInDesc: 'Accede a tu espacio de trabajo de documentación y continúa tu trabajo.',
      signingIn: 'Iniciando sesión...',
      createAccount: 'Crear cuenta',
      verifyEmail: 'Verifica tu correo',
      checkEmail: 'Revisa tu correo para el enlace de verificación',
      connected: '¡Conectado!',
      redirecting: 'Redirigiendo...',
      endToEndEncryption: 'Cifrado de extremo a extremo',
      crossDeviceSync: 'Sincronización entre dispositivos',
      termsAgree: 'Al iniciar sesión, aceptas nuestros',
      and: 'y',
    },
    templates: {
      title: 'Mercado de Plantillas',
      description: 'Plantillas profesionales de documentación',
      searchPlaceholder: 'Buscar plantillas...',
      categories: {
        all: 'Todas las Plantillas',
        invoice: 'Facturas',
        legal: 'Legal',
        api: 'API y SDK',
        product: 'Producto',
        technical: 'Técnico',
        sop: 'SOP y Procesos',
        startup: 'Startup',
      },
      useTemplate: 'Usar Plantilla',
      preview: 'Vista previa',
      downloads: 'descargas',
    },
    footer: {
      copyright: '© 2025 VSPEC. Todos los derechos reservados.',
      terms: 'Términos de Servicio',
      privacy: 'Política de Privacidad',
      contact: 'Contacto',
      documentation: 'Documentación',
      poweredBy: 'Desarrollado por VelonLabs',
    },
    notFound: {
      title: 'Página No Encontrada',
      subtitle: 'Lo sentimos, la página que buscas no existe.',
      description: 'Puede que haya sido movida o eliminada.',
      helpText: '¿Buscas algo? Prueba estos:',
    },
    signup: {
      title: 'Crear cuenta',
      description: 'Plataforma de documentación impulsada por IA para redacción de especificaciones y control de calidad.',
      features: {
        aiChecks: 'Verificaciones de calidad con IA',
        collaboration: 'Colaboración en tiempo real',
        versionControl: 'Control de versiones',
        search: 'Búsqueda avanzada',
      },
      trialInfo: '14 días de prueba • Sin pago requerido • Cancela cuando quieras',
      orCreateAccount: 'o crear cuenta',
      signUpWith: 'Registrarse con',
      useExistingAccount: 'Usa una cuenta existente para configuración rápida',
      continueWithGithub: 'Continuar con GitHub',
      continueWithGoogle: 'Continuar con Google',
      connecting: 'Conectando...',
      did: {
        title: 'Identidad Descentralizada (DID)',
        promo: '1 MES PRO GRATIS',
        description: 'Autenticación segura y privada con tu billetera Web3',
        success: 'Autenticación DID exitosa',
        activated: 'Suscripción PRO de 1 mes activada • Redirigiendo...',
      },
      form: {
        firstName: 'Nombre',
        lastName: 'Apellido',
        workEmail: 'Correo de trabajo',
        password: 'Contraseña',
        passwordPlaceholder: 'Al menos 8 caracteres',
        passwordHint: 'Mínimo 8 caracteres con letras y números',
        creatingAccount: 'Creando cuenta...',
        createAccount: 'Crear Cuenta',
      },
      haveAccount: '¿Ya tienes una cuenta?',
    },
    workspace: {
      untitledDocument: 'Documento sin título',
      save: 'Guardar',
      saving: 'Guardando...',
      saved: 'Guardado',
      unsaved: 'Guardar*',
      publish: 'Publicar',
      publishing: 'Publicando...',
      published: '¡Publicado!',
      newDocument: 'Nuevo Documento',
      fromTemplate: 'Desde Plantilla',
      saveDocument: 'Guardar Documento',
      exportDocument: 'Exportar Documento',
      publishDocument: 'Publicar Documento',
      structureView: 'Vista de Estructura',
      keyboardShortcuts: 'Atajos de Teclado',
      incorrectPassword: 'Contraseña incorrecta. Por favor, inténtalo de nuevo.',
      documentPublished: '¡Documento publicado exitosamente!',
      documentSavedLocally: 'Documento guardado localmente. Inicia sesión para publicar en la nube.',
      publishFailed: 'Error al publicar',
      edit: 'Editar',
      preview: 'Vista previa',
      export: 'Exportar',
      aiTools: 'Herramientas IA',
      team: 'Equipo',
      templateMarketplace: 'Mercado de Plantillas',
      sidebar: {
        searchDocuments: 'Buscar documentos...',
        newDocument: 'Nuevo',
        aiGenerated: 'Generado por IA',
        aiGeneratedDesc: 'Usa herramientas IA para generar contenido',
        recent: 'Recientes',
        recentDesc: 'Documentos editados recientemente',
        favorites: 'Favoritos',
        favoritesDesc: 'Clic derecho en documento → Agregar a Favoritos',
        trash: 'Papelera',
        trashDesc: 'Los documentos eliminados pueden restaurarse',
        manualOrder: 'Orden Manual',
        newestFirst: 'Más Recientes',
        oldestFirst: 'Más Antiguos',
        byName: 'Por Nombre',
        dragToReorder: 'Arrastra para reordenar',
        recentlyUpdated: 'Actualizados recientemente',
        aToZ: 'A a Z',
        earliestUpdated: 'Actualizado más antiguo',
        dragFilesHere: 'Arrastra archivos aquí o crea nuevos',
      },
      shortcuts: {
        commandPalette: 'Paleta de comandos',
        exportMenu: 'Menú de exportación',
        showShortcuts: 'Mostrar atajos',
        closeModal: 'Cerrar modal',
        editorSection: 'Editor',
        copy: 'Copiar',
        paste: 'Pegar',
        cut: 'Cortar',
        undo: 'Deshacer',
        redo: 'Rehacer',
        bold: 'Negrita',
        italic: 'Cursiva',
        underline: 'Subrayado',
      },
      documentsPage: {
        title: 'Mis Documentos',
        newDocument: 'Nuevo Documento',
        searchPlaceholder: 'Buscar documentos...',
        lastUpdated: 'Última Actualización',
        dateCreated: 'Fecha de Creación',
        sortByTitle: 'Título',
        allDocuments: 'Todos los Documentos',
        noDocuments: 'No se encontraron documentos',
        tryDifferentSearch: 'Intenta con otro término de búsqueda',
        createFirst: 'Crea tu primer documento para empezar',
        duplicate: 'Duplicar',
        share: 'Compartir',
        delete: 'Eliminar',
        starred: 'Destacados',
        sharingComingSoon: 'Compartir próximamente',
      },
      publishModal: {
        title: 'Publicar Documento',
        updateTitle: 'Actualizar Publicación',
        urlType: 'Tipo de URL',
        slug: 'Slug',
        visibility: 'Visibilidad',
        public: 'Público',
        publicDesc: 'Visible para todos',
        unlisted: 'No listado',
        unlistedDesc: 'Cualquiera con el enlace',
        private: 'Privado',
        privateDesc: 'Solo tú',
        publishStyle: 'Estilo de Publicación',
        tags: 'Etiquetas',
        tagsMax: 'máx. 5',
        description: 'Descripción',
        optional: 'opcional',
        seoSettings: 'Configuración SEO',
        metaTitle: 'Meta Título',
        metaDescription: 'Meta Descripción',
        socialShareImage: 'Imagen para Redes Sociales (Open Graph)',
        hideFromSearch: 'Ocultar de buscadores',
        addNoindex: 'Añadir etiqueta noindex para evitar indexación',
        passwordProtection: 'Protección con Contraseña',
        enabled: 'Activado',
        password: 'Contraseña',
        confirmPassword: 'Confirmar Contraseña',
        passwordsDoNotMatch: 'Las contraseñas no coinciden',
        removePasswordProtection: 'Eliminar Protección con Contraseña',
        enterPassword: 'Introduce la contraseña',
        setPasswordFor: 'Establece una contraseña para proteger',
        enterPasswordFor: 'Introduce la contraseña para ver',
        removePasswordFor: 'Introduce la contraseña para eliminar el bloqueo de',
        cancel: 'Cancelar',
        publishNow: 'Publicar Ahora',
        update: 'Actualizar',
        publishing: 'Publicando...',
        published: 'Publicado',
        docStyle: 'Estilo documentación',
        pageStyle: 'Estilo página/artículo',
        postStyle: 'Estilo entrada de blog',
        standardTheme: 'Estándar',
        standardThemeDesc: 'Experiencia de lectura limpia y profesional',
        minimalTheme: 'Mínimo',
        minimalThemeDesc: 'Enfoque en el contenido, sin distracciones',
        docsTheme: 'Docs',
        docsThemeDesc: 'Documentación técnica con TOC',
        blogTheme: 'Blog',
        blogThemeDesc: 'Perfecto para artículos e historias',
        addTags: 'Añadir etiquetas...',
        brieflyDescribe: 'Describe brevemente este documento...',
        customTitleForSearch: 'Título personalizado para resultados de búsqueda',
        summaryForSearchEngines: 'Se muestra en resultados de búsqueda',
        recommended: 'Recomendado: 1200×630px',
        shownWhenShared: 'Se muestra al compartir en redes sociales',
        requirePassword: 'Requiere contraseña para ver este documento publicado.',
      },
      contextMenu: {
        rename: 'Renombrar',
        createSubDocument: 'Crear Subdocumento',
        copy: 'Copiar',
        moveTo: 'Mover a...',
        addToFavorites: 'Añadir a Favoritos',
        removeFromFavorites: 'Quitar de Favoritos',
        addTags: 'Añadir Etiquetas',
        unlockSession: 'Desbloquear (Sesión)',
        removeLock: 'Eliminar Bloqueo',
        lockWithPassword: 'Bloquear con Contraseña',
        delete: 'Eliminar',
        restore: 'Restaurar',
        deletePermanently: 'Eliminar Permanentemente',
        deleteFolder: 'Eliminar Carpeta',
        newDocument: 'Nuevo Documento',
        lockDocument: 'Bloquear Documento',
        unlockDocument: 'Desbloquear Documento',
        removeDocLock: 'Eliminar Bloqueo',
        moveDocument: 'Mover Documento',
        selectFolder: 'Selecciona una carpeta para',
        rootNoFolder: 'Raíz (Sin carpeta)',
        move: 'Mover',
        manageTags: 'Gestionar Etiquetas',
        addRemoveTags: 'Añadir o eliminar etiquetas para',
        noTagsAdded: 'Sin etiquetas',
        enterTagName: 'Introduce nombre de etiqueta...',
        add: 'Añadir',
        aiAutoTag: 'Auto-Etiqueta IA',
        saveTags: 'Guardar Etiquetas',
        confirmBatchDelete: 'Confirmar Eliminación Masiva',
        batchDeleteDesc: 'Esta acción se puede deshacer desde la Papelera.',
        deleteDocuments: 'Eliminar Documentos',
        passwordRequired: 'Por favor introduce una contraseña',
        passwordMinLength: 'La contraseña debe tener al menos 4 caracteres',
      },
    },
    dashboard: {
      header: {
        tagline: 'Sistema Operativo de Conocimiento Corporativo',
        search: 'Buscar',
        notifications: 'Notificaciones',
        settings: 'Configuración',
      },
      userMenu: {
        online: 'En línea',
        myDocuments: 'Mis Documentos',
        signOut: 'Cerrar Sesión',
      },
      notifications: {
        title: 'Notificaciones',
        close: 'Cerrar',
        noNotifications: 'Sin notificaciones recientes',
      },
      search: {
        placeholder: 'Buscar documentos, plantillas, configuración...',
        results: 'resultados',
        result: 'resultado',
        noResults: 'Sin resultados para',
      },
      hero: {
        create: 'Crear',
        document: 'Documento',
        description: 'Comienza un nuevo documento con asistencia de IA, plantillas y colaboración en tiempo real',
        startWriting: 'Empezar a Escribir',
      },
      workspace: {
        title: 'Espacio de Trabajo',
        subtitle: 'Tus herramientas y documentos',
        myDocuments: {
          title: 'Mis Documentos',
          description: 'Explora y gestiona tu biblioteca de documentos',
          linkText: 'Explorar',
        },
        editor: {
          title: 'Espacio de Trabajo',
          description: 'Escribe con asistencia de IA',
          linkText: 'Abrir Espacio',
        },
        canvas: {
          title: 'Canvas',
          description: 'Espacio visual de mapas mentales',
          linkText: 'Abrir Canvas',
        },
        templates: {
          title: 'Plantillas',
          description: 'Más de 100 plantillas profesionales',
          linkText: 'Explorar',
        },
      },
      stats: {
        totalDocuments: 'Total de Documentos',
        thisWeek: 'Esta Semana',
        protected: 'Protegidos',
        folders: 'Carpetas',
      },
      activity: {
        title: 'Actividad Reciente',
        documentCreated: 'Documento creado',
        documentUpdated: 'Documento actualizado',
        viewAll: 'Ver todos los documentos',
      },
      aiTools: {
        title: 'Vista Previa de Herramientas IA',
        subtitle: 'Vista previa de funciones de análisis de documentos con IA',
      },
      tour: {
        createDocument: {
          title: 'Crear Nuevo Documento',
          description: 'Haz clic aquí para crear un nuevo documento. Puedes escribir con asistencia de IA, usar plantillas o empezar desde cero.',
        },
        myDocuments: {
          title: 'Mis Documentos',
          description: 'Accede a todos tus documentos guardados. Puedes buscar, filtrar, organizar en carpetas y gestionar tu biblioteca.',
        },
        editor: {
          title: 'Editor IA',
          description: 'Abre el editor con IA. Obtén sugerencias en tiempo real, correcciones gramaticales y asistencia inteligente.',
        },
        templates: {
          title: 'Biblioteca de Plantillas',
          description: 'Explora más de 100 plantillas profesionales para PRDs, documentos API, legales y más.',
        },
        canvas: {
          title: 'Canvas Visual',
          description: 'Crea mapas mentales y planes de documentación visual. Perfecto para lluvia de ideas. (Función PRO)',
        },
      },
    },
    landing: {
      whyVspec: {
        title: 'Por qué los equipos eligen Vspec',
        subtitle: 'La única plataforma de documentación construida para equipos que priorizan la calidad',
        features: {
          aiTitle: 'IA que realmente entiende',
          aiDesc: 'No solo corrección ortográfica. Nuestra IA analiza flujo lógico, consistencia terminológica y coherencia estructural.',
          aiHighlight: 'Ahorra 10+ horas/semana en revisiones',
          graphTitle: 'Visualización automática de estructura',
          graphDesc: 'Vista de gráfico estilo Obsidian generada automáticamente. Ve las relaciones entre documentos al instante.',
          graphHighlight: 'Encuentra documentos faltantes en segundos',
          collabTitle: 'Colaboración en tiempo real',
          collabDesc: 'Múltiples editores, seguimiento de cursores, fusión sin conflictos. Como Figma, pero para documentación.',
          collabHighlight: '3x más rápido en actualizaciones',
          qualityTitle: 'Puntuación de calidad integrada',
          qualityDesc: 'Cada documento recibe una puntuación. Rastrea mejoras y aplica estándares automáticamente.',
          qualityHighlight: '80% menos errores en producción',
        },
      },
      howItWorks: {
        title: 'Cómo funciona',
        subtitle: 'Desde el borrador hasta la documentación publicada',
      },
      pricing: {
        title: 'Para equipos de todos los tamaños',
        subtitle: 'Comienza gratis. Actualiza cuando necesites características avanzadas.',
        proTip: 'Los usuarios Pro ahorran 10+ horas por semana con análisis IA avanzado',
      },
      stats: {
        title: 'Confianza de equipos de documentación en todo el mundo',
        documents: 'Documentos analizados',
        errors: 'Menos errores en producción',
        saved: 'Ahorro por semana por equipo',
        satisfaction: 'Satisfacción del cliente',
      },
      useCases: {
        title: 'Para cada necesidad de documentación',
        subtitle: 'Desde startups hasta empresas, Vspec se adapta a tu flujo de trabajo',
      },
      cta: {
        title: '¿Listo para mejorar tu documentación?',
        subtitle: 'Comienza gratis. Sin tarjeta de crédito. Actualiza cuando quieras.',
        startFree: 'Comenzar gratis',
        viewPricing: 'Ver precios',
        joinTeams: 'Únete a 500+ equipos usando Vspec',
      },
    },
  },
  th: {
    nav: {
      features: 'คุณสมบัติ',
      pricing: 'ราคา',
      docs: 'เอกสาร',
      templates: 'เทมเพลต',
      canvas: 'แคนวาส',
      dashboard: 'แดชบอร์ด',
      settings: 'การตั้งค่า',
      login: 'เข้าสู่ระบบ',
      signup: 'สมัครสมาชิก',
      logout: 'ออกจากระบบ',
      howItWorks: 'วิธีการทำงาน',
      workspace: 'พื้นที่ทำงาน',
      myDocuments: 'เอกสารของฉัน',
      descriptions: {
        features: 'สร้างเอกสารด้วย AI',
        pricing: 'ราคาที่โปร่งใสและเรียบง่าย',
        docs: 'เรียนรู้วิธีใช้ VSPEC',
        templates: 'เริ่มต้นด้วยเทมเพลตสำเร็จรูป',
        canvas: 'ตัวสร้างเอกสารแบบภาพ',
        api: 'เอกสารสำหรับนักพัฒนา',
      },
    },
    hero: {
      title: 'แพลตฟอร์มเอกสาร,',
      titleHighlight: 'สำหรับทุก',
      rotatingWords: ['สเปค', 'API', 'คู่มือ', 'PRD'],
      description: 'VSPEC ขับเคลื่อนเวิร์กโฟลว์เอกสารที่สมบูรณ์ — ตั้งแต่การตรวจสอบข้อผิดพลาดด้วย AI ไปจนถึงการบูรณาการเนื้อหา',
      cta: {
        start: 'เริ่มต้นใช้งาน',
        demo: 'ดูตัวอย่าง',
        signIn: 'เข้าสู่ระบบ',
      },
    },
    common: {
      loading: 'กำลังโหลด...',
      error: 'ข้อผิดพลาด',
      success: 'สำเร็จ',
      cancel: 'ยกเลิก',
      confirm: 'ยืนยัน',
      save: 'บันทึก',
      delete: 'ลบ',
      edit: 'แก้ไข',
      search: 'ค้นหา',
      filter: 'กรอง',
      all: 'ทั้งหมด',
      free: 'ฟรี',
      premium: 'พรีเมียม',
      new: 'ใหม่',
      back: 'กลับ',
      goHome: 'ไปหน้าแรก',
      goBack: 'ย้อนกลับ',
    },
    auth: {
      email: 'อีเมล',
      password: 'รหัสผ่าน',
      forgotPassword: 'ลืมรหัสผ่าน?',
      rememberMe: 'จดจำฉัน',
      continueWith: 'ดำเนินการต่อด้วย',
      orContinueWith: 'หรือดำเนินการต่อด้วย',
      orUseEmail: 'หรือใช้อีเมล',
      noAccount: 'ยังไม่มีบัญชี?',
      hasAccount: 'มีบัญชีอยู่แล้ว?',
      signUp: 'สมัครสมาชิก',
      signIn: 'เข้าสู่ระบบ',
      signInTitle: 'เข้าสู่ระบบ',
      signInDesc: 'เข้าถึงพื้นที่ทำงานเอกสารของคุณและทำงานต่อ',
      signingIn: 'กำลังเข้าสู่ระบบ...',
      createAccount: 'สร้างบัญชี',
      verifyEmail: 'ยืนยันอีเมลของคุณ',
      checkEmail: 'ตรวจสอบอีเมลของคุณเพื่อรับลิงก์ยืนยัน',
      connected: 'เชื่อมต่อแล้ว!',
      redirecting: 'กำลังเปลี่ยนเส้นทาง...',
      endToEndEncryption: 'การเข้ารหัสแบบ end-to-end',
      crossDeviceSync: 'ซิงค์ข้ามอุปกรณ์',
      termsAgree: 'เมื่อเข้าสู่ระบบ คุณยอมรับ',
      and: 'และ',
    },
    templates: {
      title: 'ตลาดเทมเพลต',
      description: 'เทมเพลตเอกสารระดับมืออาชีพ',
      searchPlaceholder: 'ค้นหาเทมเพลต...',
      categories: {
        all: 'เทมเพลตทั้งหมด',
        invoice: 'ใบแจ้งหนี้',
        legal: 'กฎหมาย',
        api: 'API และ SDK',
        product: 'ผลิตภัณฑ์',
        technical: 'เทคนิค',
        sop: 'SOP และกระบวนการ',
        startup: 'สตาร์ทอัพ',
      },
      useTemplate: 'ใช้เทมเพลต',
      preview: 'ดูตัวอย่าง',
      downloads: 'ดาวน์โหลด',
    },
    footer: {
      copyright: '© 2025 VSPEC สงวนลิขสิทธิ์',
      terms: 'ข้อกำหนดการใช้งาน',
      privacy: 'นโยบายความเป็นส่วนตัว',
      contact: 'ติดต่อ',
      documentation: 'เอกสาร',
      poweredBy: 'พัฒนาโดย VelonLabs',
    },
    notFound: {
      title: 'ไม่พบหน้า',
      subtitle: 'ขออภัย หน้าที่คุณกำลังมองหาไม่มีอยู่',
      description: 'อาจถูกย้ายหรือลบไปแล้ว',
      helpText: 'กำลังมองหาอะไร? ลองเหล่านี้:',
    },
    signup: {
      title: 'สร้างบัญชี',
      description: 'แพลตฟอร์มเอกสารที่ขับเคลื่อนด้วย AI สำหรับการเขียนข้อกำหนดและการควบคุมคุณภาพ',
      features: {
        aiChecks: 'ตรวจสอบคุณภาพด้วย AI',
        collaboration: 'การทำงานร่วมกันแบบเรียลไทม์',
        versionControl: 'การควบคุมเวอร์ชัน',
        search: 'การค้นหาขั้นสูง',
      },
      trialInfo: 'ทดลองใช้ 14 วัน • ไม่ต้องชำระเงิน • ยกเลิกได้ทุกเมื่อ',
      orCreateAccount: 'หรือสร้างบัญชี',
      signUpWith: 'สมัครด้วย',
      useExistingAccount: 'ใช้บัญชีที่มีอยู่เพื่อการตั้งค่าที่รวดเร็ว',
      continueWithGithub: 'ดำเนินการต่อด้วย GitHub',
      continueWithGoogle: 'ดำเนินการต่อด้วย Google',
      connecting: 'กำลังเชื่อมต่อ...',
      did: {
        title: 'ตัวตนแบบกระจายศูนย์ (DID)',
        promo: 'PRO ฟรี 1 เดือน',
        description: 'การยืนยันตัวตนที่ปลอดภัยและเป็นส่วนตัวด้วยกระเป๋า Web3 ของคุณ',
        success: 'การยืนยันตัวตน DID สำเร็จ',
        activated: 'เปิดใช้งานสมาชิก PRO 1 เดือนแล้ว • กำลังเปลี่ยนเส้นทาง...',
      },
      form: {
        firstName: 'ชื่อ',
        lastName: 'นามสกุล',
        workEmail: 'อีเมลที่ทำงาน',
        password: 'รหัสผ่าน',
        passwordPlaceholder: 'อย่างน้อย 8 ตัวอักษร',
        passwordHint: 'อย่างน้อย 8 ตัวอักษร มีตัวอักษรและตัวเลข',
        creatingAccount: 'กำลังสร้างบัญชี...',
        createAccount: 'สร้างบัญชี',
      },
      haveAccount: 'มีบัญชีอยู่แล้ว?',
    },
    workspace: {
      untitledDocument: 'เอกสารไม่มีชื่อ',
      save: 'บันทึก',
      saving: 'กำลังบันทึก...',
      saved: 'บันทึกแล้ว',
      unsaved: 'บันทึก*',
      publish: 'เผยแพร่',
      publishing: 'กำลังเผยแพร่...',
      published: 'เผยแพร่แล้ว!',
      newDocument: 'เอกสารใหม่',
      fromTemplate: 'จากเทมเพลต',
      saveDocument: 'บันทึกเอกสาร',
      exportDocument: 'ส่งออกเอกสาร',
      publishDocument: 'เผยแพร่เอกสาร',
      structureView: 'มุมมองโครงสร้าง',
      keyboardShortcuts: 'แป้นพิมพ์ลัด',
      incorrectPassword: 'รหัสผ่านไม่ถูกต้อง กรุณาลองอีกครั้ง',
      documentPublished: 'เผยแพร่เอกสารสำเร็จ!',
      documentSavedLocally: 'บันทึกเอกสารในเครื่องแล้ว เข้าสู่ระบบเพื่อเผยแพร่บนคลาวด์',
      publishFailed: 'การเผยแพร่ล้มเหลว',
      edit: 'แก้ไข',
      preview: 'ดูตัวอย่าง',
      export: 'ส่งออก',
      aiTools: 'เครื่องมือ AI',
      team: 'ทีม',
      templateMarketplace: 'ตลาดเทมเพลต',
      sidebar: {
        searchDocuments: 'ค้นหาเอกสาร...',
        newDocument: 'ใหม่',
        aiGenerated: 'สร้างโดย AI',
        aiGeneratedDesc: 'ใช้เครื่องมือ AI สร้างเนื้อหา',
        recent: 'ล่าสุด',
        recentDesc: 'เอกสารที่แก้ไขล่าสุดจะปรากฏที่นี่',
        favorites: 'รายการโปรด',
        favoritesDesc: 'คลิกขวาเอกสาร → เพิ่มในรายการโปรด',
        trash: 'ถังขยะ',
        trashDesc: 'เอกสารที่ลบสามารถกู้คืนได้',
        manualOrder: 'เรียงลำดับเอง',
        newestFirst: 'ใหม่สุดก่อน',
        oldestFirst: 'เก่าสุดก่อน',
        byName: 'ตามชื่อ',
        dragToReorder: 'ลากเพื่อจัดเรียงใหม่',
        recentlyUpdated: 'อัปเดตล่าสุด',
        aToZ: 'ก ถึง ฮ',
        earliestUpdated: 'อัปเดตเก่าสุด',
        dragFilesHere: 'ลากไฟล์มาที่นี่หรือสร้างใหม่',
      },
      shortcuts: {
        commandPalette: 'พาเลทคำสั่ง',
        exportMenu: 'เมนูส่งออก',
        showShortcuts: 'แสดงปุ่มลัด',
        closeModal: 'ปิดหน้าต่าง',
        editorSection: 'โปรแกรมแก้ไข',
        copy: 'คัดลอก',
        paste: 'วาง',
        cut: 'ตัด',
        undo: 'เลิกทำ',
        redo: 'ทำซ้ำ',
        bold: 'ตัวหนา',
        italic: 'ตัวเอียง',
        underline: 'ขีดเส้นใต้',
      },
      documentsPage: {
        title: 'เอกสารของฉัน',
        newDocument: 'เอกสารใหม่',
        searchPlaceholder: 'ค้นหาเอกสาร...',
        lastUpdated: 'อัปเดตล่าสุด',
        dateCreated: 'วันที่สร้าง',
        sortByTitle: 'ชื่อเรื่อง',
        allDocuments: 'เอกสารทั้งหมด',
        noDocuments: 'ไม่พบเอกสาร',
        tryDifferentSearch: 'ลองใช้คำค้นหาอื่น',
        createFirst: 'สร้างเอกสารแรกของคุณเพื่อเริ่มต้น',
        duplicate: 'ทำสำเนา',
        share: 'แชร์',
        delete: 'ลบ',
        starred: 'ติดดาว',
        sharingComingSoon: 'การแชร์จะเปิดให้บริการเร็วๆ นี้',
      },
      publishModal: {
        title: 'เผยแพร่เอกสาร',
        updateTitle: 'อัปเดตการเผยแพร่',
        urlType: 'ประเภท URL',
        slug: 'Slug',
        visibility: 'การมองเห็น',
        public: 'สาธารณะ',
        publicDesc: 'ทุกคนมองเห็นได้',
        unlisted: 'ไม่แสดงในรายการ',
        unlistedDesc: 'ใครก็ได้ที่มีลิงก์',
        private: 'ส่วนตัว',
        privateDesc: 'คุณเท่านั้น',
        publishStyle: 'รูปแบบการเผยแพร่',
        tags: 'แท็ก',
        tagsMax: 'สูงสุด 5',
        description: 'คำอธิบาย',
        optional: 'ไม่บังคับ',
        seoSettings: 'การตั้งค่า SEO',
        metaTitle: 'Meta Title',
        metaDescription: 'Meta Description',
        socialShareImage: 'รูปภาพแชร์โซเชียล (Open Graph)',
        hideFromSearch: 'ซ่อนจากเครื่องมือค้นหา',
        addNoindex: 'เพิ่มแท็ก noindex เพื่อป้องกันการจัดทำดัชนี',
        passwordProtection: 'การป้องกันด้วยรหัสผ่าน',
        enabled: 'เปิดใช้งาน',
        password: 'รหัสผ่าน',
        confirmPassword: 'ยืนยันรหัสผ่าน',
        passwordsDoNotMatch: 'รหัสผ่านไม่ตรงกัน',
        removePasswordProtection: 'ลบการป้องกันด้วยรหัสผ่าน',
        enterPassword: 'ใส่รหัสผ่าน',
        setPasswordFor: 'ตั้งรหัสผ่านเพื่อปกป้อง',
        enterPasswordFor: 'ใส่รหัสผ่านเพื่อดู',
        removePasswordFor: 'ใส่รหัสผ่านเพื่อลบการล็อคจาก',
        cancel: 'ยกเลิก',
        publishNow: 'เผยแพร่เลย',
        update: 'อัปเดต',
        publishing: 'กำลังเผยแพร่...',
        published: 'เผยแพร่แล้ว',
        docStyle: 'รูปแบบเอกสาร',
        pageStyle: 'รูปแบบหน้า/บทความ',
        postStyle: 'รูปแบบโพสต์บล็อก',
        standardTheme: 'มาตรฐาน',
        standardThemeDesc: 'ประสบการณ์การอ่านที่สะอาดและเป็นมืออาชีพ',
        minimalTheme: 'มินิมอล',
        minimalThemeDesc: 'เน้นเนื้อหา ไม่มีสิ่งรบกวน',
        docsTheme: 'Docs',
        docsThemeDesc: 'เอกสารทางเทคนิคพร้อม TOC',
        blogTheme: 'บล็อก',
        blogThemeDesc: 'เหมาะสำหรับบทความและเรื่องราว',
        addTags: 'เพิ่มแท็ก...',
        brieflyDescribe: 'อธิบายเอกสารนี้โดยย่อ...',
        customTitleForSearch: 'ชื่อที่กำหนดเองสำหรับผลการค้นหา',
        summaryForSearchEngines: 'แสดงในผลการค้นหา',
        recommended: 'แนะนำ: 1200×630px',
        shownWhenShared: 'แสดงเมื่อแชร์บนโซเชียลมีเดีย',
        requirePassword: 'ต้องใช้รหัสผ่านเพื่อดูเอกสารที่เผยแพร่นี้',
      },
      contextMenu: {
        rename: 'เปลี่ยนชื่อ',
        createSubDocument: 'สร้างเอกสารย่อย',
        copy: 'คัดลอก',
        moveTo: 'ย้ายไปที่...',
        addToFavorites: 'เพิ่มในรายการโปรด',
        removeFromFavorites: 'ลบออกจากรายการโปรด',
        addTags: 'เพิ่มแท็ก',
        unlockSession: 'ปลดล็อค (เซสชัน)',
        removeLock: 'ลบการล็อค',
        lockWithPassword: 'ล็อคด้วยรหัสผ่าน',
        delete: 'ลบ',
        restore: 'กู้คืน',
        deletePermanently: 'ลบถาวร',
        deleteFolder: 'ลบโฟลเดอร์',
        newDocument: 'เอกสารใหม่',
        lockDocument: 'ล็อคเอกสาร',
        unlockDocument: 'ปลดล็อคเอกสาร',
        removeDocLock: 'ลบการล็อค',
        moveDocument: 'ย้ายเอกสาร',
        selectFolder: 'เลือกโฟลเดอร์สำหรับ',
        rootNoFolder: 'Root (ไม่มีโฟลเดอร์)',
        move: 'ย้าย',
        manageTags: 'จัดการแท็ก',
        addRemoveTags: 'เพิ่มหรือลบแท็กสำหรับ',
        noTagsAdded: 'ไม่มีแท็ก',
        enterTagName: 'ใส่ชื่อแท็ก...',
        add: 'เพิ่ม',
        aiAutoTag: 'AI แท็กอัตโนมัติ',
        saveTags: 'บันทึกแท็ก',
        confirmBatchDelete: 'ยืนยันการลบหลายรายการ',
        batchDeleteDesc: 'การดำเนินการนี้สามารถยกเลิกได้จากถังขยะ',
        deleteDocuments: 'ลบเอกสาร',
        passwordRequired: 'กรุณาใส่รหัสผ่าน',
        passwordMinLength: 'รหัสผ่านต้องมีอย่างน้อย 4 ตัวอักษร',
      },
    },
    dashboard: {
      header: {
        tagline: 'ระบบปฏิบัติการความรู้องค์กร',
        search: 'ค้นหา',
        notifications: 'การแจ้งเตือน',
        settings: 'การตั้งค่า',
      },
      userMenu: {
        online: 'ออนไลน์',
        myDocuments: 'เอกสารของฉัน',
        signOut: 'ออกจากระบบ',
      },
      notifications: {
        title: 'การแจ้งเตือน',
        close: 'ปิด',
        noNotifications: 'ไม่มีการแจ้งเตือนล่าสุด',
      },
      search: {
        placeholder: 'ค้นหาเอกสาร, เทมเพลต, การตั้งค่า...',
        results: 'ผลลัพธ์',
        result: 'ผลลัพธ์',
        noResults: 'ไม่พบผลลัพธ์สำหรับ',
      },
      hero: {
        create: 'สร้าง',
        document: 'เอกสาร',
        description: 'เริ่มต้นเอกสารใหม่ด้วยความช่วยเหลือจาก AI, เทมเพลต และการทำงานร่วมกันแบบเรียลไทม์',
        startWriting: 'เริ่มเขียน',
      },
      workspace: {
        title: 'พื้นที่ทำงาน',
        subtitle: 'เครื่องมือและเอกสารของคุณ',
        myDocuments: {
          title: 'เอกสารของฉัน',
          description: 'เรียกดูและจัดการไลบรารีเอกสารของคุณ',
          linkText: 'เรียกดู',
        },
        editor: {
          title: 'พื้นที่ทำงาน',
          description: 'เขียนด้วยความช่วยเหลือจาก AI',
          linkText: 'เปิดพื้นที่ทำงาน',
        },
        canvas: {
          title: 'แคนวาส',
          description: 'พื้นที่ทำงานแผนที่ความคิดแบบภาพ',
          linkText: 'เปิดแคนวาส',
        },
        templates: {
          title: 'เทมเพลต',
          description: 'เทมเพลตมืออาชีพกว่า 100 รายการ',
          linkText: 'เรียกดู',
        },
      },
      stats: {
        totalDocuments: 'เอกสารทั้งหมด',
        thisWeek: 'สัปดาห์นี้',
        protected: 'ได้รับการป้องกัน',
        folders: 'โฟลเดอร์',
      },
      activity: {
        title: 'กิจกรรมล่าสุด',
        documentCreated: 'สร้างเอกสารแล้ว',
        documentUpdated: 'อัปเดตเอกสารแล้ว',
        viewAll: 'ดูเอกสารทั้งหมด',
      },
      aiTools: {
        title: 'ตัวอย่างเครื่องมือ AI',
        subtitle: 'ตัวอย่างคุณสมบัติการวิเคราะห์เอกสารด้วย AI',
      },
      tour: {
        createDocument: {
          title: 'สร้างเอกสารใหม่',
          description: 'คลิกที่นี่เพื่อสร้างเอกสารใหม่ คุณสามารถเขียนด้วยความช่วยเหลือจาก AI ใช้เทมเพลต หรือเริ่มจากศูนย์',
        },
        myDocuments: {
          title: 'เอกสารของฉัน',
          description: 'เข้าถึงเอกสารที่บันทึกไว้ทั้งหมดที่นี่ คุณสามารถค้นหา กรอง จัดระเบียบเป็นโฟลเดอร์ และจัดการไลบรารี',
        },
        editor: {
          title: 'โปรแกรมแก้ไข AI',
          description: 'เปิดโปรแกรมแก้ไขที่ขับเคลื่อนด้วย AI รับข้อเสนอแนะแบบเรียลไทม์ แก้ไขไวยากรณ์ และความช่วยเหลือในการเขียนอัจฉริยะ',
        },
        templates: {
          title: 'ไลบรารีเทมเพลต',
          description: 'เรียกดูเทมเพลตมืออาชีพกว่า 100 รายการสำหรับ PRD, เอกสาร API, เอกสารกฎหมาย และอื่นๆ',
        },
        canvas: {
          title: 'แคนวาสภาพ',
          description: 'สร้างแผนที่ความคิดและแผนเอกสารภาพ เหมาะสำหรับการระดมความคิด (คุณสมบัติ PRO)',
        },
      },
    },
    landing: {
      whyVspec: {
        title: 'ทำไมทีมเลือก Vspec',
        subtitle: 'แพลตฟอร์มเอกสารเดียวที่สร้างสำหรับทีมที่ให้ความสำคัญกับคุณภาพ',
        features: {
          aiTitle: 'AI ที่เข้าใจจริงๆ',
          aiDesc: 'ไม่ใช่แค่ตรวจสะกด AI ของเราวิเคราะห์ลำดับตรรกะ ความสอดคล้องของคำศัพท์ และความต่อเนื่องของโครงสร้าง',
          aiHighlight: 'ประหยัด 10+ ชั่วโมง/สัปดาห์ในการตรวจสอบ',
          graphTitle: 'การแสดงโครงสร้างอัตโนมัติ',
          graphDesc: 'มุมมองกราฟแบบ Obsidian สร้างอัตโนมัติจากเนื้อหาของคุณ ดูความสัมพันธ์ของเอกสารทันที',
          graphHighlight: 'ค้นหาเอกสารที่หายไปในไม่กี่วินาที',
          collabTitle: 'การทำงานร่วมกันแบบเรียลไทม์',
          collabDesc: 'หลายผู้แก้ไข ติดตามเคอร์เซอร์สด การรวมที่ไม่มีความขัดแย้ง เหมือน Figma แต่สำหรับเอกสาร',
          collabHighlight: 'เร็วขึ้น 3 เท่าในการอัพเดตทีม',
          qualityTitle: 'การให้คะแนนคุณภาพในตัว',
          qualityDesc: 'ทุกเอกสารได้รับคะแนนคุณภาพ ติดตามการปรับปรุงและบังคับใช้มาตรฐานอัตโนมัติ',
          qualityHighlight: 'ลดข้อผิดพลาดในโปรดักชัน 80%',
        },
      },
      howItWorks: {
        title: 'วิธีการทำงาน',
        subtitle: 'จากร่างไปสู่เอกสารที่เผยแพร่',
      },
      pricing: {
        title: 'สร้างสำหรับทีมทุกขนาด',
        subtitle: 'เริ่มฟรีเพื่อสัมผัสเอกสารที่ขับเคลื่อนด้วย AI อัพเกรดเมื่อต้องการคุณสมบัติขั้นสูง',
        proTip: 'ผู้ใช้ Pro ประหยัด 10+ ชั่วโมงต่อสัปดาห์ด้วยการวิเคราะห์ AI ขั้นสูง',
      },
      stats: {
        title: 'ได้รับความไว้วางใจจากทีมเอกสารทั่วโลก',
        documents: 'เอกสารที่วิเคราะห์',
        errors: 'ลดข้อผิดพลาดในโปรดักชัน',
        saved: 'ประหยัดต่อสัปดาห์ต่อทีม',
        satisfaction: 'ความพึงพอใจของลูกค้า',
      },
      useCases: {
        title: 'สร้างสำหรับทุกความต้องการเอกสาร',
        subtitle: 'จากสตาร์ทอัพถึงองค์กร Vspec ปรับตัวเข้ากับเวิร์กโฟลว์ของคุณ',
      },
      cta: {
        title: 'พร้อมยกระดับเอกสารของคุณหรือยัง?',
        subtitle: 'เริ่มฟรี ไม่ต้องใช้บัตรเครดิต อัพเกรดได้ทุกเมื่อ',
        startFree: 'เริ่มใช้ฟรี',
        viewPricing: 'ดูราคา',
        joinTeams: 'เข้าร่วมกับ 500+ ทีมที่ใช้ Vspec',
      },
    },
  },
  'zh-CN': {
    nav: {
      features: '功能',
      pricing: '价格',
      docs: '文档',
      templates: '模板',
      canvas: '画布',
      dashboard: '控制台',
      settings: '设置',
      login: '登录',
      signup: '注册',
      logout: '退出登录',
      howItWorks: '工作原理',
      workspace: '工作区',
      myDocuments: '我的文档',
      descriptions: {
        features: 'AI驱动的文档创建',
        pricing: '简单透明的价格',
        docs: '学习如何使用VSPEC',
        templates: '从预建模板开始',
        canvas: '可视化文档构建器',
        api: '开发者文档',
      },
    },
    hero: {
      title: '文档平台，',
      titleHighlight: '适用于每一个',
      rotatingWords: ['规范', 'API', '指南', 'PRD'],
      description: 'VSPEC 驱动完整的文档工作流程 — 从 AI 错误检测到叙事整合。通过自动结构分析创建高质量规范。',
      cta: {
        start: '开始使用',
        demo: '查看演示',
        signIn: '登录',
      },
    },
    common: {
      loading: '加载中...',
      error: '错误',
      success: '成功',
      cancel: '取消',
      confirm: '确认',
      save: '保存',
      delete: '删除',
      edit: '编辑',
      search: '搜索',
      filter: '筛选',
      all: '全部',
      free: '免费',
      premium: '高级',
      new: '新',
      back: '返回',
      goHome: '回到首页',
      goBack: '返回上一页',
    },
    auth: {
      email: '邮箱',
      password: '密码',
      forgotPassword: '忘记密码？',
      rememberMe: '记住我',
      continueWith: '使用以下方式继续',
      orContinueWith: '或使用以下方式继续',
      orUseEmail: '或使用邮箱',
      noAccount: '还没有账户？',
      hasAccount: '已有账户？',
      signUp: '注册',
      signIn: '登录',
      signInTitle: '登录',
      signInDesc: '访问您的文档工作区，继续您的工作。',
      signingIn: '登录中...',
      createAccount: '创建账户',
      verifyEmail: '验证您的邮箱',
      checkEmail: '请检查您的邮箱获取验证链接',
      connected: '已连接！',
      redirecting: '正在跳转...',
      endToEndEncryption: '端到端加密',
      crossDeviceSync: '跨设备同步',
      termsAgree: '登录即表示您同意我们的',
      and: '和',
    },
    templates: {
      title: '模板市场',
      description: '专业文档模板',
      searchPlaceholder: '搜索模板...',
      categories: {
        all: '全部模板',
        invoice: '发票',
        legal: '法律',
        api: 'API 和 SDK',
        product: '产品',
        technical: '技术',
        sop: 'SOP 和流程',
        startup: '创业',
      },
      useTemplate: '使用模板',
      preview: '预览',
      downloads: '下载',
    },
    footer: {
      copyright: '© 2025 VSPEC 保留所有权利',
      terms: '服务条款',
      privacy: '隐私政策',
      contact: '联系我们',
      documentation: '文档',
      poweredBy: '由 VelonLabs 提供支持',
    },
    notFound: {
      title: '页面未找到',
      subtitle: '抱歉，您访问的页面不存在。',
      description: '该页面可能已被移动或删除。',
      helpText: '在找什么？试试这些：',
    },
    signup: {
      title: '创建账户',
      description: 'AI驱动的文档平台，用于规范编写和质量保证。',
      features: {
        aiChecks: 'AI驱动的质量检查',
        collaboration: '实时协作',
        versionControl: '版本控制',
        search: '高级搜索',
      },
      trialInfo: '14天试用期 • 无需付款 • 随时取消',
      orCreateAccount: '或创建账户',
      signUpWith: '使用以下方式注册',
      useExistingAccount: '使用现有账户快速设置',
      continueWithGithub: '使用 GitHub 继续',
      continueWithGoogle: '使用 Google 继续',
      connecting: '连接中...',
      did: {
        title: '去中心化身份 (DID)',
        promo: '免费1个月PRO',
        description: '使用您的Web3钱包进行安全、私密的身份验证',
        success: 'DID身份验证成功',
        activated: '1个月PRO订阅已激活 • 正在跳转...',
      },
      form: {
        firstName: '名',
        lastName: '姓',
        workEmail: '工作邮箱',
        password: '密码',
        passwordPlaceholder: '至少8个字符',
        passwordHint: '至少8个字符，包含字母和数字',
        creatingAccount: '正在创建账户...',
        createAccount: '创建账户',
      },
      haveAccount: '已有账户？',
    },
    workspace: {
      untitledDocument: '无标题文档',
      save: '保存',
      saving: '保存中...',
      saved: '已保存',
      unsaved: '保存*',
      publish: '发布',
      publishing: '发布中...',
      published: '已发布！',
      newDocument: '新建文档',
      fromTemplate: '从模板创建',
      saveDocument: '保存文档',
      exportDocument: '导出文档',
      publishDocument: '发布文档',
      structureView: '结构视图',
      keyboardShortcuts: '键盘快捷键',
      incorrectPassword: '密码错误，请重试。',
      documentPublished: '文档发布成功！',
      documentSavedLocally: '文档已保存到本地。登录后可发布到云端。',
      publishFailed: '发布失败',
      edit: '编辑',
      preview: '预览',
      export: '导出',
      aiTools: 'AI 工具',
      team: '团队',
      templateMarketplace: '模板市场',
      sidebar: {
        searchDocuments: '搜索文档...',
        newDocument: '新建',
        aiGenerated: 'AI 生成',
        aiGeneratedDesc: '使用 AI 工具生成内容',
        recent: '最近',
        recentDesc: '最近编辑的文档显示在此处',
        favorites: '收藏',
        favoritesDesc: '右键文档 → 添加到收藏',
        trash: '回收站',
        trashDesc: '已删除的文档可以恢复',
        manualOrder: '手动排序',
        newestFirst: '最新优先',
        oldestFirst: '最早优先',
        byName: '按名称',
        dragToReorder: '拖动重新排序',
        recentlyUpdated: '最近更新',
        aToZ: 'A 到 Z',
        earliestUpdated: '最早更新',
        dragFilesHere: '拖放文件到此处或新建',
      },
      shortcuts: {
        commandPalette: '命令面板',
        exportMenu: '导出菜单',
        showShortcuts: '显示快捷键',
        closeModal: '关闭窗口',
        editorSection: '编辑器',
        copy: '复制',
        paste: '粘贴',
        cut: '剪切',
        undo: '撤销',
        redo: '重做',
        bold: '粗体',
        italic: '斜体',
        underline: '下划线',
      },
      documentsPage: {
        title: '我的文档',
        newDocument: '新建文档',
        searchPlaceholder: '搜索文档...',
        lastUpdated: '最近更新',
        dateCreated: '创建日期',
        sortByTitle: '标题',
        allDocuments: '全部文档',
        noDocuments: '未找到文档',
        tryDifferentSearch: '尝试其他搜索词',
        createFirst: '创建你的第一个文档开始吧',
        duplicate: '复制',
        share: '分享',
        delete: '删除',
        starred: '已收藏',
        sharingComingSoon: '分享功能即将推出',
      },
      publishModal: {
        title: '发布文档',
        updateTitle: '更新发布',
        urlType: 'URL 类型',
        slug: 'Slug',
        visibility: '可见性',
        public: '公开',
        publicDesc: '所有人可见',
        unlisted: '不公开',
        unlistedDesc: '有链接即可访问',
        private: '私密',
        privateDesc: '仅自己可见',
        publishStyle: '发布样式',
        tags: '标签',
        tagsMax: '最多5个',
        description: '描述',
        optional: '可选',
        seoSettings: 'SEO 设置',
        metaTitle: 'Meta 标题',
        metaDescription: 'Meta 描述',
        socialShareImage: '社交分享图片 (Open Graph)',
        hideFromSearch: '对搜索引擎隐藏',
        addNoindex: '添加 noindex 标签以防止索引',
        passwordProtection: '密码保护',
        enabled: '已启用',
        password: '密码',
        confirmPassword: '确认密码',
        passwordsDoNotMatch: '密码不匹配',
        removePasswordProtection: '移除密码保护',
        enterPassword: '输入密码',
        setPasswordFor: '设置密码以保护',
        enterPasswordFor: '输入密码以查看',
        removePasswordFor: '输入密码以移除锁定',
        cancel: '取消',
        publishNow: '立即发布',
        update: '更新',
        publishing: '发布中...',
        published: '已发布',
        docStyle: '文档样式',
        pageStyle: '页面/文章样式',
        postStyle: '博客文章样式',
        standardTheme: '标准',
        standardThemeDesc: '简洁专业的阅读体验',
        minimalTheme: '极简',
        minimalThemeDesc: '专注内容，无干扰',
        docsTheme: '文档',
        docsThemeDesc: '带目录的技术文档',
        blogTheme: '博客',
        blogThemeDesc: '适合文章和故事',
        addTags: '添加标签...',
        brieflyDescribe: '简要描述此文档...',
        customTitleForSearch: '搜索结果中的自定义标题',
        summaryForSearchEngines: '显示在搜索结果中',
        recommended: '推荐：1200×630px',
        shownWhenShared: '在社交媒体分享时显示',
        requirePassword: '查看此已发布文档需要密码。',
      },
      contextMenu: {
        rename: '重命名',
        createSubDocument: '创建子文档',
        copy: '复制',
        moveTo: '移动到...',
        addToFavorites: '添加到收藏夹',
        removeFromFavorites: '从收藏夹移除',
        addTags: '添加标签',
        unlockSession: '解锁（本次会话）',
        removeLock: '移除锁定',
        lockWithPassword: '密码锁定',
        delete: '删除',
        restore: '恢复',
        deletePermanently: '永久删除',
        deleteFolder: '删除文件夹',
        newDocument: '新建文档',
        lockDocument: '锁定文档',
        unlockDocument: '解锁文档',
        removeDocLock: '移除锁定',
        moveDocument: '移动文档',
        selectFolder: '为以下文档选择文件夹',
        rootNoFolder: '根目录（无文件夹）',
        move: '移动',
        manageTags: '管理标签',
        addRemoveTags: '添加或移除标签',
        noTagsAdded: '暂无标签',
        enterTagName: '输入标签名称...',
        add: '添加',
        aiAutoTag: 'AI 自动标签',
        saveTags: '保存标签',
        confirmBatchDelete: '确认批量删除',
        batchDeleteDesc: '此操作可从回收站撤销。',
        deleteDocuments: '删除文档',
        passwordRequired: '请输入密码',
        passwordMinLength: '密码至少需要4个字符',
      },
    },
    dashboard: {
      header: {
        tagline: '企业知识操作系统',
        search: '搜索',
        notifications: '通知',
        settings: '设置',
      },
      userMenu: {
        online: '在线',
        myDocuments: '我的文档',
        signOut: '退出登录',
      },
      notifications: {
        title: '通知',
        close: '关闭',
        noNotifications: '暂无最近通知',
      },
      search: {
        placeholder: '搜索文档、模板、设置...',
        results: '个结果',
        result: '个结果',
        noResults: '没有找到结果：',
      },
      hero: {
        create: '创建',
        document: '文档',
        description: '使用AI辅助、模板和实时协作开始新文档',
        startWriting: '开始写作',
      },
      workspace: {
        title: '工作区',
        subtitle: '您的工具和文档',
        myDocuments: {
          title: '我的文档',
          description: '浏览和管理您的文档库',
          linkText: '浏览',
        },
        editor: {
          title: '工作区',
          description: '使用AI辅助写作',
          linkText: '打开工作区',
        },
        canvas: {
          title: '画布',
          description: '可视化思维导图工作区',
          linkText: '打开画布',
        },
        templates: {
          title: '模板',
          description: '100+专业模板',
          linkText: '浏览',
        },
      },
      stats: {
        totalDocuments: '总文档数',
        thisWeek: '本周',
        protected: '已保护',
        folders: '文件夹',
      },
      activity: {
        title: '最近活动',
        documentCreated: '文档已创建',
        documentUpdated: '文档已更新',
        viewAll: '查看所有文档',
      },
      aiTools: {
        title: 'AI工具预览',
        subtitle: 'AI文档分析功能预览',
      },
      tour: {
        createDocument: {
          title: '创建新文档',
          description: '点击此处创建新文档。您可以使用AI辅助写作、使用模板或从头开始。',
        },
        myDocuments: {
          title: '我的文档',
          description: '在此访问所有保存的文档。您可以搜索、筛选、整理到文件夹并管理您的文档库。',
        },
        editor: {
          title: 'AI编辑器',
          description: '打开AI驱动的编辑器。获取实时建议、语法修正和智能写作辅助。',
        },
        templates: {
          title: '模板库',
          description: '浏览100+专业模板，包括PRD、API文档、法律文档等。使用现成格式节省时间。',
        },
        canvas: {
          title: '可视化画布',
          description: '创建思维导图和可视化文档计划。非常适合头脑风暴和组织复杂项目。（PRO功能）',
        },
      },
    },
    landing: {
      whyVspec: {
        title: '为什么团队选择 Vspec',
        subtitle: '为注重质量的团队打造的唯一文档平台，提供AI驱动的错误检测',
        features: {
          aiTitle: '真正理解的AI',
          aiDesc: '不仅仅是拼写检查。我们的AI分析逻辑流程、术语一致性和结构连贯性。',
          aiHighlight: '每周节省10+小时审核时间',
          graphTitle: '自动结构可视化',
          graphDesc: '类似Obsidian的图形视图自动生成。即时查看文档关系和缺失内容。',
          graphHighlight: '几秒内找到缺失的文档',
          collabTitle: '实时协作',
          collabDesc: '多人编辑、实时光标追踪、无冲突合并。像Figma一样，但用于文档。',
          collabHighlight: '团队更新速度提升3倍',
          qualityTitle: '内置质量评分',
          qualityDesc: '每个文档都有质量评分。跟踪改进并自动执行文档标准。',
          qualityHighlight: '生产环境错误减少80%',
        },
      },
      howItWorks: {
        title: '工作原理',
        subtitle: '从草稿到发布的文档',
      },
      pricing: {
        title: '适合各种规模的团队',
        subtitle: '免费开始体验AI驱动的文档。需要高级功能时再升级。',
        proTip: 'Pro用户每周通过高级AI分析节省10+小时',
      },
      stats: {
        title: '全球文档团队的信赖之选',
        documents: '分析的文档数',
        errors: '生产错误减少',
        saved: '每周每团队节省',
        satisfaction: '客户满意度',
      },
      useCases: {
        title: '满足各种文档需求',
        subtitle: '从初创公司到企业，Vspec适应您的工作流程',
      },
      cta: {
        title: '准备好提升您的文档了吗？',
        subtitle: '免费开始。无需信用卡。随时升级。',
        startFree: '免费开始',
        viewPricing: '查看价格',
        joinTeams: '加入500+使用Vspec的团队',
      },
    },
  },
  ja: {
    nav: {
      features: '機能',
      pricing: '料金',
      docs: 'ドキュメント',
      templates: 'テンプレート',
      canvas: 'キャンバス',
      dashboard: 'ダッシュボード',
      settings: '設定',
      login: 'ログイン',
      signup: '新規登録',
      logout: 'ログアウト',
      howItWorks: '使い方',
      workspace: 'ワークスペース',
      myDocuments: 'マイドキュメント',
      descriptions: {
        features: 'AI搭載ドキュメント作成',
        pricing: 'シンプルで透明な料金',
        docs: 'VSPECの使い方を学ぶ',
        templates: '既成テンプレートで開始',
        canvas: 'ビジュアルドキュメントビルダー',
        api: '開発者ドキュメント',
      },
    },
    hero: {
      title: 'ドキュメントプラットフォーム、',
      titleHighlight: 'すべての',
      rotatingWords: ['仕様書', 'API', 'ガイド', 'PRD'],
      description: 'VSPECは、AIエラーチェックからナラティブ統合まで、完全なドキュメントワークフローを実現します。',
      cta: {
        start: '始める',
        demo: 'デモを見る',
        signIn: 'ログイン',
      },
    },
    common: {
      loading: '読み込み中...',
      error: 'エラー',
      success: '成功',
      cancel: 'キャンセル',
      confirm: '確認',
      save: '保存',
      delete: '削除',
      edit: '編集',
      search: '検索',
      filter: 'フィルター',
      all: 'すべて',
      free: '無料',
      premium: 'プレミアム',
      new: '新着',
      back: '戻る',
      goHome: 'ホームへ',
      goBack: '前に戻る',
    },
    auth: {
      email: 'メールアドレス',
      password: 'パスワード',
      forgotPassword: 'パスワードをお忘れですか？',
      rememberMe: 'ログイン状態を保持',
      continueWith: '次で続行',
      orContinueWith: 'または次で続行',
      orUseEmail: 'またはメールで',
      noAccount: 'アカウントをお持ちでないですか？',
      hasAccount: 'すでにアカウントをお持ちですか？',
      signUp: '新規登録',
      signIn: 'ログイン',
      signInTitle: 'ログイン',
      signInDesc: 'ドキュメントワークスペースにアクセスして、作業を続けましょう。',
      signingIn: 'ログイン中...',
      createAccount: 'アカウント作成',
      verifyEmail: 'メールアドレスを確認',
      checkEmail: '確認リンクをメールでお送りしました',
      connected: '接続完了！',
      redirecting: 'リダイレクト中...',
      endToEndEncryption: 'エンドツーエンド暗号化',
      crossDeviceSync: 'クロスデバイス同期',
      termsAgree: 'ログインすると、以下に同意したことになります',
      and: 'と',
    },
    templates: {
      title: 'テンプレートマーケット',
      description: 'プロフェッショナルなドキュメントテンプレート',
      searchPlaceholder: 'テンプレートを検索...',
      categories: {
        all: 'すべてのテンプレート',
        invoice: '請求書',
        legal: '法務',
        api: 'API & SDK',
        product: '製品',
        technical: '技術',
        sop: 'SOP & プロセス',
        startup: 'スタートアップ',
      },
      useTemplate: 'テンプレートを使用',
      preview: 'プレビュー',
      downloads: 'ダウンロード',
    },
    footer: {
      copyright: '© 2025 VSPEC. All rights reserved.',
      terms: '利用規約',
      privacy: 'プライバシーポリシー',
      contact: 'お問い合わせ',
      documentation: 'ドキュメント',
      poweredBy: 'VelonLabs提供',
    },
    notFound: {
      title: 'ページが見つかりません',
      subtitle: '申し訳ありませんが、お探しのページは存在しません。',
      description: '移動または削除された可能性があります。',
      helpText: 'お探しですか？こちらをお試しください：',
    },
    signup: {
      title: 'アカウント作成',
      description: '仕様書作成と品質保証のためのAI駆動ドキュメントプラットフォーム。',
      features: {
        aiChecks: 'AI品質チェック',
        collaboration: 'リアルタイムコラボレーション',
        versionControl: 'バージョン管理',
        search: '高度な検索',
      },
      trialInfo: '14日間トライアル • 支払い不要 • いつでもキャンセル',
      orCreateAccount: 'またはアカウント作成',
      signUpWith: '以下で登録',
      useExistingAccount: '既存のアカウントで素早くセットアップ',
      continueWithGithub: 'GitHubで続行',
      continueWithGoogle: 'Googleで続行',
      connecting: '接続中...',
      did: {
        title: '分散型ID (DID)',
        promo: 'PRO1ヶ月無料',
        description: 'Web3ウォレットで安全でプライベートな認証',
        success: 'DID認証成功',
        activated: '1ヶ月PROサブスクリプション有効化 • リダイレクト中...',
      },
      form: {
        firstName: '名',
        lastName: '姓',
        workEmail: '仕事用メール',
        password: 'パスワード',
        passwordPlaceholder: '8文字以上',
        passwordHint: '8文字以上、英数字を含む',
        creatingAccount: 'アカウント作成中...',
        createAccount: 'アカウント作成',
      },
      haveAccount: 'アカウントをお持ちですか？',
    },
    workspace: {
      untitledDocument: '無題のドキュメント',
      save: '保存',
      saving: '保存中...',
      saved: '保存済み',
      unsaved: '保存*',
      publish: '公開',
      publishing: '公開中...',
      published: '公開完了！',
      newDocument: '新規ドキュメント',
      fromTemplate: 'テンプレートから',
      saveDocument: 'ドキュメントを保存',
      exportDocument: 'ドキュメントをエクスポート',
      publishDocument: 'ドキュメントを公開',
      structureView: '構造ビュー',
      keyboardShortcuts: 'キーボードショートカット',
      incorrectPassword: 'パスワードが違います。もう一度お試しください。',
      documentPublished: 'ドキュメントが正常に公開されました！',
      documentSavedLocally: 'ドキュメントがローカルに保存されました。クラウドに公開するにはログインしてください。',
      publishFailed: '公開に失敗しました',
      edit: '編集',
      preview: 'プレビュー',
      export: 'エクスポート',
      aiTools: 'AIツール',
      team: 'チーム',
      templateMarketplace: 'テンプレートマーケット',
      sidebar: {
        searchDocuments: 'ドキュメントを検索...',
        newDocument: '新規',
        aiGenerated: 'AI生成',
        aiGeneratedDesc: 'AIツールでコンテンツを生成',
        recent: '最近',
        recentDesc: '最近編集したドキュメントがここに表示',
        favorites: 'お気に入り',
        favoritesDesc: 'ドキュメントを右クリック → お気に入りに追加',
        trash: 'ゴミ箱',
        trashDesc: '削除したドキュメントは復元可能',
        manualOrder: '手動並べ替え',
        newestFirst: '新しい順',
        oldestFirst: '古い順',
        byName: '名前順',
        dragToReorder: 'ドラッグして並べ替え',
        recentlyUpdated: '最近更新',
        aToZ: 'あ から ん',
        earliestUpdated: '古い更新順',
        dragFilesHere: 'ここにファイルをドラッグまたは新規作成',
      },
      shortcuts: {
        commandPalette: 'コマンドパレット',
        exportMenu: 'エクスポートメニュー',
        showShortcuts: 'ショートカットを表示',
        closeModal: 'モーダルを閉じる',
        editorSection: 'エディタ',
        copy: 'コピー',
        paste: '貼り付け',
        cut: '切り取り',
        undo: '元に戻す',
        redo: 'やり直し',
        bold: '太字',
        italic: '斜体',
        underline: '下線',
      },
      documentsPage: {
        title: 'マイドキュメント',
        newDocument: '新規ドキュメント',
        searchPlaceholder: 'ドキュメントを検索...',
        lastUpdated: '最終更新',
        dateCreated: '作成日',
        sortByTitle: 'タイトル',
        allDocuments: 'すべてのドキュメント',
        noDocuments: 'ドキュメントが見つかりません',
        tryDifferentSearch: '別の検索語をお試しください',
        createFirst: '最初のドキュメントを作成して始めましょう',
        duplicate: '複製',
        share: '共有',
        delete: '削除',
        starred: 'お気に入り',
        sharingComingSoon: '共有機能は近日公開予定',
      },
      publishModal: {
        title: 'ドキュメントを公開',
        updateTitle: '公開を更新',
        urlType: 'URL タイプ',
        slug: 'スラッグ',
        visibility: '公開範囲',
        public: '公開',
        publicDesc: '全員に表示',
        unlisted: '限定公開',
        unlistedDesc: 'リンクを知っている人のみ',
        private: '非公開',
        privateDesc: '自分のみ',
        publishStyle: '公開スタイル',
        tags: 'タグ',
        tagsMax: '最大5個',
        description: '説明',
        optional: '任意',
        seoSettings: 'SEO 設定',
        metaTitle: 'メタタイトル',
        metaDescription: 'メタ説明',
        socialShareImage: 'ソーシャル共有画像 (Open Graph)',
        hideFromSearch: '検索エンジンから隠す',
        addNoindex: 'noindexタグを追加してインデックスを防止',
        passwordProtection: 'パスワード保護',
        enabled: '有効',
        password: 'パスワード',
        confirmPassword: 'パスワードを確認',
        passwordsDoNotMatch: 'パスワードが一致しません',
        removePasswordProtection: 'パスワード保護を解除',
        enterPassword: 'パスワードを入力',
        setPasswordFor: 'パスワードを設定して保護',
        enterPasswordFor: 'パスワードを入力して表示',
        removePasswordFor: 'パスワードを入力してロックを解除',
        cancel: 'キャンセル',
        publishNow: '今すぐ公開',
        update: '更新',
        publishing: '公開中...',
        published: '公開済み',
        docStyle: 'ドキュメントスタイル',
        pageStyle: 'ページ/記事スタイル',
        postStyle: 'ブログ投稿スタイル',
        standardTheme: 'スタンダード',
        standardThemeDesc: 'クリーンでプロフェッショナルな読書体験',
        minimalTheme: 'ミニマル',
        minimalThemeDesc: 'コンテンツに集中、シンプル',
        docsTheme: 'ドキュメント',
        docsThemeDesc: '目次付き技術文書',
        blogTheme: 'ブログ',
        blogThemeDesc: '記事やストーリーに最適',
        addTags: 'タグを追加...',
        brieflyDescribe: 'このドキュメントを簡潔に説明...',
        customTitleForSearch: '検索結果用のカスタムタイトル',
        summaryForSearchEngines: '検索結果に表示',
        recommended: '推奨: 1200×630px',
        shownWhenShared: 'ソーシャルメディアで共有時に表示',
        requirePassword: 'この公開ドキュメントの閲覧にはパスワードが必要です。',
      },
      contextMenu: {
        rename: '名前を変更',
        createSubDocument: 'サブドキュメントを作成',
        copy: 'コピー',
        moveTo: '移動先...',
        addToFavorites: 'お気に入りに追加',
        removeFromFavorites: 'お気に入りから削除',
        addTags: 'タグを追加',
        unlockSession: 'ロック解除（セッション）',
        removeLock: 'ロックを削除',
        lockWithPassword: 'パスワードでロック',
        delete: '削除',
        restore: '復元',
        deletePermanently: '完全に削除',
        deleteFolder: 'フォルダを削除',
        newDocument: '新規ドキュメント',
        lockDocument: 'ドキュメントをロック',
        unlockDocument: 'ドキュメントのロックを解除',
        removeDocLock: 'ロックを削除',
        moveDocument: 'ドキュメントを移動',
        selectFolder: 'フォルダを選択',
        rootNoFolder: 'ルート（フォルダなし）',
        move: '移動',
        manageTags: 'タグを管理',
        addRemoveTags: 'タグを追加または削除',
        noTagsAdded: 'タグなし',
        enterTagName: 'タグ名を入力...',
        add: '追加',
        aiAutoTag: 'AI 自動タグ',
        saveTags: 'タグを保存',
        confirmBatchDelete: '一括削除を確認',
        batchDeleteDesc: 'この操作はゴミ箱から取り消せます。',
        deleteDocuments: 'ドキュメントを削除',
        passwordRequired: 'パスワードを入力してください',
        passwordMinLength: 'パスワードは4文字以上必要です',
      },
    },
    dashboard: {
      header: {
        tagline: '企業ナレッジOS',
        search: '検索',
        notifications: '通知',
        settings: '設定',
      },
      userMenu: {
        online: 'オンライン',
        myDocuments: 'マイドキュメント',
        signOut: 'サインアウト',
      },
      notifications: {
        title: '通知',
        close: '閉じる',
        noNotifications: '最近の通知はありません',
      },
      search: {
        placeholder: 'ドキュメント、テンプレート、設定を検索...',
        results: '件の結果',
        result: '件の結果',
        noResults: '結果が見つかりません：',
      },
      hero: {
        create: '作成',
        document: 'ドキュメント',
        description: 'AIアシスタント、テンプレート、リアルタイムコラボレーションで新しいドキュメントを開始',
        startWriting: '書き始める',
      },
      workspace: {
        title: 'ワークスペース',
        subtitle: 'ツールとドキュメント',
        myDocuments: {
          title: 'マイドキュメント',
          description: 'ドキュメントライブラリを閲覧・管理',
          linkText: '閲覧',
        },
        editor: {
          title: 'ワークスペース',
          description: 'AIアシスタントで執筆',
          linkText: 'ワークスペースを開く',
        },
        canvas: {
          title: 'キャンバス',
          description: 'ビジュアルマインドマップワークスペース',
          linkText: 'キャンバスを開く',
        },
        templates: {
          title: 'テンプレート',
          description: '100以上のプロフェッショナルテンプレート',
          linkText: '閲覧',
        },
      },
      stats: {
        totalDocuments: '総ドキュメント数',
        thisWeek: '今週',
        protected: '保護済み',
        folders: 'フォルダ',
      },
      activity: {
        title: '最近のアクティビティ',
        documentCreated: 'ドキュメント作成',
        documentUpdated: 'ドキュメント更新',
        viewAll: 'すべてのドキュメントを表示',
      },
      aiTools: {
        title: 'AIツールプレビュー',
        subtitle: 'AIドキュメント分析機能のプレビュー',
      },
      tour: {
        createDocument: {
          title: '新規ドキュメント作成',
          description: 'ここをクリックして新しいドキュメントを作成。AIアシスタント、テンプレート、または白紙から開始できます。',
        },
        myDocuments: {
          title: 'マイドキュメント',
          description: '保存したすべてのドキュメントにアクセス。検索、フィルター、フォルダ整理、ライブラリ管理が可能です。',
        },
        editor: {
          title: 'AIエディター',
          description: 'AI搭載エディターを開く。リアルタイム提案、文法修正、インテリジェントな執筆支援を受けられます。',
        },
        templates: {
          title: 'テンプレートライブラリ',
          description: 'PRD、APIドキュメント、法務文書など100以上のプロフェッショナルテンプレートを閲覧。既製フォーマットで時間を節約。',
        },
        canvas: {
          title: 'ビジュアルキャンバス',
          description: 'マインドマップとビジュアルドキュメント計画を作成。ブレインストーミングや複雑なプロジェクトの整理に最適。（PRO機能）',
        },
      },
    },
    landing: {
      whyVspec: {
        title: 'チームがVspecを選ぶ理由',
        subtitle: '品質を重視するチームのために構築された唯一のドキュメントプラットフォーム',
        features: {
          aiTitle: '本当に理解するAI',
          aiDesc: 'スペルチェックだけではありません。AIが論理フロー、用語の一貫性、構造の整合性を分析します。',
          aiHighlight: 'レビュー時間を週10時間以上節約',
          graphTitle: '自動構造可視化',
          graphDesc: 'Obsidianスタイルのグラフビューが自動生成。ドキュメントの関係と不足を即座に確認。',
          graphHighlight: '不足ドキュメントを数秒で発見',
          collabTitle: 'リアルタイムコラボレーション',
          collabDesc: '複数エディター、ライブカーソル追跡、競合のないマージ。Figmaのように、ドキュメント用。',
          collabHighlight: 'チーム更新が3倍高速',
          qualityTitle: '組み込み品質スコアリング',
          qualityDesc: 'すべてのドキュメントに品質スコア。改善を追跡し、標準を自動的に適用。',
          qualityHighlight: '本番エラー80%削減',
        },
      },
      howItWorks: {
        title: '使い方',
        subtitle: 'ドラフトから公開まで',
      },
      pricing: {
        title: 'あらゆる規模のチームに',
        subtitle: '無料で開始してAIドキュメントを体験。高度な機能が必要な時にアップグレード。',
        proTip: 'Proユーザーは高度なAI分析で週10時間以上節約',
      },
      stats: {
        title: '世界中のドキュメントチームに信頼されています',
        documents: '分析されたドキュメント',
        errors: '本番エラー削減',
        saved: 'チームあたり週節約時間',
        satisfaction: '顧客満足度',
      },
      useCases: {
        title: 'あらゆるドキュメントニーズに',
        subtitle: 'スタートアップから企業まで、Vspecはワークフローに適応',
      },
      cta: {
        title: 'ドキュメントを向上させる準備はできましたか？',
        subtitle: '無料で開始。クレジットカード不要。いつでもアップグレード。',
        startFree: '無料で始める',
        viewPricing: '料金を見る',
        joinTeams: 'Vspecを使う500以上のチームに参加',
      },
    },
  },
  ko: {
    nav: {
      features: '기능',
      pricing: '가격',
      docs: '문서',
      templates: '템플릿',
      canvas: '캔버스',
      dashboard: '대시보드',
      settings: '설정',
      login: '로그인',
      signup: '회원가입',
      logout: '로그아웃',
      howItWorks: '사용 방법',
      workspace: '워크스페이스',
      myDocuments: '내 문서',
      descriptions: {
        features: 'AI 기반 문서 작성',
        pricing: '간단하고 투명한 가격',
        docs: 'VSPEC 사용법 배우기',
        templates: '미리 만들어진 템플릿으로 시작',
        canvas: '비주얼 문서 빌더',
        api: '개발자 문서',
      },
    },
    hero: {
      title: '문서 플랫폼,',
      titleHighlight: '모든',
      rotatingWords: ['스펙', 'API', '가이드', 'PRD'],
      description: 'VSPEC은 AI 오류 검사부터 내러티브 통합까지 완전한 문서 워크플로우를 제공합니다.',
      cta: {
        start: '시작하기',
        demo: '데모 보기',
        signIn: '로그인',
      },
    },
    common: {
      loading: '로딩 중...',
      error: '오류',
      success: '성공',
      cancel: '취소',
      confirm: '확인',
      save: '저장',
      delete: '삭제',
      edit: '편집',
      search: '검색',
      filter: '필터',
      all: '전체',
      free: '무료',
      premium: '프리미엄',
      new: '신규',
      back: '뒤로',
      goHome: '홈으로',
      goBack: '이전으로',
    },
    auth: {
      email: '이메일',
      password: '비밀번호',
      forgotPassword: '비밀번호를 잊으셨나요?',
      rememberMe: '로그인 유지',
      continueWith: '다음으로 계속',
      orContinueWith: '또는 다음으로 계속',
      orUseEmail: '또는 이메일 사용',
      noAccount: '계정이 없으신가요?',
      hasAccount: '이미 계정이 있으신가요?',
      signUp: '회원가입',
      signIn: '로그인',
      signInTitle: '로그인',
      signInDesc: '문서 워크스페이스에 접근하여 작업을 계속하세요.',
      signingIn: '로그인 중...',
      createAccount: '계정 만들기',
      verifyEmail: '이메일 인증',
      checkEmail: '인증 링크를 이메일로 보내드렸습니다',
      connected: '연결됨!',
      redirecting: '리디렉션 중...',
      endToEndEncryption: '엔드투엔드 암호화',
      crossDeviceSync: '기기 간 동기화',
      termsAgree: '로그인하면 다음에 동의하는 것입니다',
      and: '및',
    },
    templates: {
      title: '템플릿 마켓플레이스',
      description: '전문 문서 템플릿',
      searchPlaceholder: '템플릿 검색...',
      categories: {
        all: '모든 템플릿',
        invoice: '청구서',
        legal: '법률',
        api: 'API & SDK',
        product: '제품',
        technical: '기술',
        sop: 'SOP & 프로세스',
        startup: '스타트업',
      },
      useTemplate: '템플릿 사용',
      preview: '미리보기',
      downloads: '다운로드',
    },
    footer: {
      copyright: '© 2025 VSPEC. All rights reserved.',
      terms: '이용약관',
      privacy: '개인정보처리방침',
      contact: '문의',
      documentation: '문서',
      poweredBy: 'VelonLabs 제공',
    },
    notFound: {
      title: '페이지를 찾을 수 없습니다',
      subtitle: '죄송합니다, 찾으시는 페이지가 존재하지 않습니다.',
      description: '이동되었거나 삭제되었을 수 있습니다.',
      helpText: '무엇을 찾으시나요? 이것들을 시도해보세요:',
    },
    signup: {
      title: '계정 만들기',
      description: '명세서 작성 및 품질 보증을 위한 AI 기반 문서 플랫폼.',
      features: {
        aiChecks: 'AI 기반 품질 검사',
        collaboration: '실시간 협업',
        versionControl: '버전 관리',
        search: '고급 검색',
      },
      trialInfo: '14일 체험 • 결제 불필요 • 언제든 취소',
      orCreateAccount: '또는 계정 만들기',
      signUpWith: '다음으로 가입',
      useExistingAccount: '기존 계정으로 빠른 설정',
      continueWithGithub: 'GitHub로 계속',
      continueWithGoogle: 'Google로 계속',
      connecting: '연결 중...',
      did: {
        title: '탈중앙화 신원 (DID)',
        promo: 'PRO 1개월 무료',
        description: 'Web3 지갑으로 안전하고 프라이빗한 인증',
        success: 'DID 인증 성공',
        activated: '1개월 PRO 구독 활성화 • 리디렉션 중...',
      },
      form: {
        firstName: '이름',
        lastName: '성',
        workEmail: '업무 이메일',
        password: '비밀번호',
        passwordPlaceholder: '최소 8자',
        passwordHint: '최소 8자, 문자와 숫자 포함',
        creatingAccount: '계정 생성 중...',
        createAccount: '계정 만들기',
      },
      haveAccount: '이미 계정이 있으신가요?',
    },
    workspace: {
      untitledDocument: '제목 없는 문서',
      save: '저장',
      saving: '저장 중...',
      saved: '저장됨',
      unsaved: '저장*',
      publish: '게시',
      publishing: '게시 중...',
      published: '게시됨!',
      newDocument: '새 문서',
      fromTemplate: '템플릿에서',
      saveDocument: '문서 저장',
      exportDocument: '문서 내보내기',
      publishDocument: '문서 게시',
      structureView: '구조 보기',
      keyboardShortcuts: '키보드 단축키',
      incorrectPassword: '비밀번호가 올바르지 않습니다. 다시 시도하세요.',
      documentPublished: '문서가 성공적으로 게시되었습니다!',
      documentSavedLocally: '문서가 로컬에 저장되었습니다. 클라우드에 게시하려면 로그인하세요.',
      publishFailed: '게시 실패',
      edit: '편집',
      preview: '미리보기',
      export: '내보내기',
      aiTools: 'AI 도구',
      team: '팀',
      templateMarketplace: '템플릿 마켓',
      sidebar: {
        searchDocuments: '문서 검색...',
        newDocument: '새로 만들기',
        aiGenerated: 'AI 생성',
        aiGeneratedDesc: 'AI 도구로 콘텐츠 생성',
        recent: '최근',
        recentDesc: '최근 편집한 문서가 여기에 표시됩니다',
        favorites: '즐겨찾기',
        favoritesDesc: '문서 우클릭 → 즐겨찾기에 추가',
        trash: '휴지통',
        trashDesc: '삭제된 문서는 복원할 수 있습니다',
        manualOrder: '수동 정렬',
        newestFirst: '최신순',
        oldestFirst: '오래된순',
        byName: '이름순',
        dragToReorder: '드래그하여 재정렬',
        recentlyUpdated: '최근 업데이트',
        aToZ: '가 부터 하',
        earliestUpdated: '오래된 업데이트',
        dragFilesHere: '여기에 파일을 끌어다 놓거나 새로 만들기',
      },
      shortcuts: {
        commandPalette: '명령 팔레트',
        exportMenu: '내보내기 메뉴',
        showShortcuts: '단축키 표시',
        closeModal: '모달 닫기',
        editorSection: '편집기',
        copy: '복사',
        paste: '붙여넣기',
        cut: '잘라내기',
        undo: '실행 취소',
        redo: '다시 실행',
        bold: '굵게',
        italic: '기울임꼴',
        underline: '밑줄',
      },
      documentsPage: {
        title: '내 문서',
        newDocument: '새 문서',
        searchPlaceholder: '문서 검색...',
        lastUpdated: '최근 업데이트',
        dateCreated: '생성일',
        sortByTitle: '제목',
        allDocuments: '모든 문서',
        noDocuments: '문서를 찾을 수 없습니다',
        tryDifferentSearch: '다른 검색어로 시도해 보세요',
        createFirst: '첫 번째 문서를 만들어 시작하세요',
        duplicate: '복제',
        share: '공유',
        delete: '삭제',
        starred: '즐겨찾기',
        sharingComingSoon: '공유 기능은 곧 출시 예정',
      },
      publishModal: {
        title: '문서 게시',
        updateTitle: '게시 업데이트',
        urlType: 'URL 유형',
        slug: '슬러그',
        visibility: '공개 범위',
        public: '공개',
        publicDesc: '모든 사람에게 표시',
        unlisted: '비공개 링크',
        unlistedDesc: '링크를 가진 사람만',
        private: '비공개',
        privateDesc: '본인만',
        publishStyle: '게시 스타일',
        tags: '태그',
        tagsMax: '최대 5개',
        description: '설명',
        optional: '선택 사항',
        seoSettings: 'SEO 설정',
        metaTitle: '메타 제목',
        metaDescription: '메타 설명',
        socialShareImage: '소셜 공유 이미지 (Open Graph)',
        hideFromSearch: '검색 엔진에서 숨기기',
        addNoindex: 'noindex 태그를 추가하여 색인 방지',
        passwordProtection: '비밀번호 보호',
        enabled: '활성화',
        password: '비밀번호',
        confirmPassword: '비밀번호 확인',
        passwordsDoNotMatch: '비밀번호가 일치하지 않습니다',
        removePasswordProtection: '비밀번호 보호 해제',
        enterPassword: '비밀번호 입력',
        setPasswordFor: '보호를 위한 비밀번호 설정',
        enterPasswordFor: '보려면 비밀번호 입력',
        removePasswordFor: '잠금을 해제하려면 비밀번호 입력',
        cancel: '취소',
        publishNow: '지금 게시',
        update: '업데이트',
        publishing: '게시 중...',
        published: '게시됨',
        docStyle: '문서 스타일',
        pageStyle: '페이지/기사 스타일',
        postStyle: '블로그 게시물 스타일',
        standardTheme: '표준',
        standardThemeDesc: '깔끔하고 전문적인 읽기 경험',
        minimalTheme: '미니멀',
        minimalThemeDesc: '콘텐츠에 집중, 방해 없음',
        docsTheme: '문서',
        docsThemeDesc: '목차가 있는 기술 문서',
        blogTheme: '블로그',
        blogThemeDesc: '기사와 스토리에 적합',
        addTags: '태그 추가...',
        brieflyDescribe: '이 문서를 간략히 설명...',
        customTitleForSearch: '검색 결과용 사용자 정의 제목',
        summaryForSearchEngines: '검색 결과에 표시',
        recommended: '권장: 1200×630px',
        shownWhenShared: '소셜 미디어에서 공유할 때 표시',
        requirePassword: '이 게시된 문서를 보려면 비밀번호가 필요합니다.',
      },
      contextMenu: {
        rename: '이름 바꾸기',
        createSubDocument: '하위 문서 만들기',
        copy: '복사',
        moveTo: '이동...',
        addToFavorites: '즐겨찾기에 추가',
        removeFromFavorites: '즐겨찾기에서 제거',
        addTags: '태그 추가',
        unlockSession: '잠금 해제 (세션)',
        removeLock: '잠금 제거',
        lockWithPassword: '비밀번호로 잠금',
        delete: '삭제',
        restore: '복원',
        deletePermanently: '영구 삭제',
        deleteFolder: '폴더 삭제',
        newDocument: '새 문서',
        lockDocument: '문서 잠금',
        unlockDocument: '문서 잠금 해제',
        removeDocLock: '잠금 제거',
        moveDocument: '문서 이동',
        selectFolder: '폴더 선택',
        rootNoFolder: '루트 (폴더 없음)',
        move: '이동',
        manageTags: '태그 관리',
        addRemoveTags: '태그 추가 또는 제거',
        noTagsAdded: '태그 없음',
        enterTagName: '태그 이름 입력...',
        add: '추가',
        aiAutoTag: 'AI 자동 태그',
        saveTags: '태그 저장',
        confirmBatchDelete: '일괄 삭제 확인',
        batchDeleteDesc: '이 작업은 휴지통에서 취소할 수 있습니다.',
        deleteDocuments: '문서 삭제',
        passwordRequired: '비밀번호를 입력하세요',
        passwordMinLength: '비밀번호는 최소 4자 이상이어야 합니다',
      },
    },
    dashboard: {
      header: {
        tagline: '기업 지식 OS',
        search: '검색',
        notifications: '알림',
        settings: '설정',
      },
      userMenu: {
        online: '온라인',
        myDocuments: '내 문서',
        signOut: '로그아웃',
      },
      notifications: {
        title: '알림',
        close: '닫기',
        noNotifications: '최근 알림 없음',
      },
      search: {
        placeholder: '문서, 템플릿, 설정 검색...',
        results: '개 결과',
        result: '개 결과',
        noResults: '결과를 찾을 수 없음:',
      },
      hero: {
        create: '생성',
        document: '문서',
        description: 'AI 지원, 템플릿, 실시간 협업으로 새 문서 시작',
        startWriting: '작성 시작',
      },
      workspace: {
        title: '워크스페이스',
        subtitle: '도구와 문서',
        myDocuments: {
          title: '내 문서',
          description: '문서 라이브러리 탐색 및 관리',
          linkText: '탐색',
        },
        editor: {
          title: '워크스페이스',
          description: 'AI 지원으로 작성',
          linkText: '워크스페이스 열기',
        },
        canvas: {
          title: '캔버스',
          description: '시각적 마인드맵 워크스페이스',
          linkText: '캔버스 열기',
        },
        templates: {
          title: '템플릿',
          description: '100개 이상의 전문 템플릿',
          linkText: '탐색',
        },
      },
      stats: {
        totalDocuments: '총 문서 수',
        thisWeek: '이번 주',
        protected: '보호됨',
        folders: '폴더',
      },
      activity: {
        title: '최근 활동',
        documentCreated: '문서 생성됨',
        documentUpdated: '문서 업데이트됨',
        viewAll: '모든 문서 보기',
      },
      aiTools: {
        title: 'AI 도구 미리보기',
        subtitle: 'AI 문서 분석 기능 미리보기',
      },
      tour: {
        createDocument: {
          title: '새 문서 만들기',
          description: '여기를 클릭하여 새 문서를 시작하세요. AI 지원, 템플릿 사용 또는 처음부터 작성할 수 있습니다.',
        },
        myDocuments: {
          title: '내 문서',
          description: '저장된 모든 문서에 접근하세요. 검색, 필터링, 폴더 정리, 라이브러리 관리가 가능합니다.',
        },
        editor: {
          title: 'AI 에디터',
          description: 'AI 기반 에디터를 엽니다. 실시간 제안, 문법 수정, 지능형 작성 지원을 받으세요.',
        },
        templates: {
          title: '템플릿 라이브러리',
          description: 'PRD, API 문서, 법률 문서 등 100개 이상의 전문 템플릿을 탐색하세요. 미리 만들어진 형식으로 시간을 절약하세요.',
        },
        canvas: {
          title: '비주얼 캔버스',
          description: '마인드맵과 시각적 문서 계획을 만드세요. 브레인스토밍과 복잡한 프로젝트 정리에 완벽합니다. (PRO 기능)',
        },
      },
    },
    landing: {
      whyVspec: {
        title: '팀이 Vspec을 선택하는 이유',
        subtitle: '품질을 최우선으로 하는 팀을 위해 구축된 유일한 문서 플랫폼',
        features: {
          aiTitle: '진정으로 이해하는 AI',
          aiDesc: '맞춤법 검사만이 아닙니다. AI가 논리 흐름, 용어 일관성, 구조적 일관성을 분석합니다.',
          aiHighlight: '주당 10시간 이상 검토 시간 절약',
          graphTitle: '자동 구조 시각화',
          graphDesc: 'Obsidian 스타일 그래프 뷰가 자동 생성됩니다. 문서 관계와 누락을 즉시 확인하세요.',
          graphHighlight: '누락된 문서를 몇 초 만에 발견',
          collabTitle: '실시간 협업',
          collabDesc: '다중 편집자, 라이브 커서 추적, 충돌 없는 병합. Figma처럼, 문서용으로.',
          collabHighlight: '팀 업데이트 3배 빠름',
          qualityTitle: '내장 품질 점수',
          qualityDesc: '모든 문서에 품질 점수 부여. 개선 사항을 추적하고 표준을 자동 적용합니다.',
          qualityHighlight: '프로덕션 오류 80% 감소',
        },
      },
      howItWorks: {
        title: '사용 방법',
        subtitle: '초안에서 게시된 문서까지',
      },
      pricing: {
        title: '모든 규모의 팀을 위해',
        subtitle: '무료로 시작하여 AI 문서를 경험하세요. 고급 기능이 필요할 때 업그레이드하세요.',
        proTip: 'Pro 사용자는 고급 AI 분석으로 주당 10시간 이상 절약',
      },
      stats: {
        title: '전 세계 문서 팀의 신뢰',
        documents: '분석된 문서',
        errors: '프로덕션 오류 감소',
        saved: '팀당 주간 절약 시간',
        satisfaction: '고객 만족도',
      },
      useCases: {
        title: '모든 문서 요구에 맞게 구축',
        subtitle: '스타트업부터 기업까지, Vspec은 워크플로우에 적응합니다',
      },
      cta: {
        title: '문서를 향상시킬 준비가 되셨나요?',
        subtitle: '무료로 시작. 신용카드 불필요. 언제든 업그레이드.',
        startFree: '무료로 시작',
        viewPricing: '가격 보기',
        joinTeams: 'Vspec을 사용하는 500개 이상의 팀에 합류하세요',
      },
    },
  },
};

interface I18nState {
  locale: LocaleCode;
  setLocale: (locale: LocaleCode) => void;
  t: TranslationKeys;
}

export const useI18nStore = create<I18nState>()(
  persist(
    (set, get) => ({
      locale: 'en',
      setLocale: (locale: LocaleCode) => {
        set({ locale, t: translations[locale] });
        // Update HTML lang attribute
        document.documentElement.lang = locale === 'zh-CN' ? 'zh' : locale;
      },
      t: translations.en,
    }),
    {
      name: 'vspec-i18n',
      partialize: (state) => ({ locale: state.locale }), // Only persist locale, not translations
      merge: (persistedState, currentState) => {
        const persisted = persistedState as { locale?: LocaleCode };
        const locale = persisted?.locale || 'en';
        // Update HTML lang attribute
        if (typeof document !== 'undefined') {
          document.documentElement.lang = locale === 'zh-CN' ? 'zh' : locale;
        }
        return {
          ...currentState,
          locale,
          t: translations[locale], // Load translations based on persisted locale
        };
      },
    }
  )
);

// Helper hook to get current translations
export function useTranslation() {
  const { t, locale, setLocale } = useI18nStore();
  return { t, locale, setLocale, locales: SUPPORTED_LOCALES };
}

// Get locale info by code
export function getLocaleInfo(code: LocaleCode) {
  return SUPPORTED_LOCALES.find(l => l.code === code);
}

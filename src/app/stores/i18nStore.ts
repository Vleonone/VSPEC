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
  };
  // Auth
  auth: {
    email: string;
    password: string;
    forgotPassword: string;
    rememberMe: string;
    continueWith: string;
    orContinueWith: string;
    noAccount: string;
    hasAccount: string;
    signUp: string;
    signIn: string;
    verifyEmail: string;
    checkEmail: string;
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
    },
    hero: {
      title: 'Documentation platform,',
      titleHighlight: 'for every',
      rotatingWords: ['spec', 'API', 'guide', 'PRD'],
      description: 'VSPEC powers the complete documentation workflow — from AI-driven error checking to narrative integration. Create high-quality specs with automated structure analysis.',
      cta: {
        start: 'Get Started',
        demo: 'View Demo',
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
    },
    auth: {
      email: 'Email',
      password: 'Password',
      forgotPassword: 'Forgot password?',
      rememberMe: 'Remember me',
      continueWith: 'Continue with',
      orContinueWith: 'or continue with',
      noAccount: "Don't have an account?",
      hasAccount: 'Already have an account?',
      signUp: 'Sign up',
      signIn: 'Sign in',
      verifyEmail: 'Verify your email',
      checkEmail: 'Check your email for a verification link',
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
    },
    hero: {
      title: 'Plataforma de documentación,',
      titleHighlight: 'para cada',
      rotatingWords: ['spec', 'API', 'guía', 'PRD'],
      description: 'VSPEC impulsa el flujo de trabajo de documentación completo — desde la verificación de errores con IA hasta la integración narrativa.',
      cta: {
        start: 'Comenzar',
        demo: 'Ver Demo',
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
    },
    auth: {
      email: 'Correo electrónico',
      password: 'Contraseña',
      forgotPassword: '¿Olvidaste tu contraseña?',
      rememberMe: 'Recordarme',
      continueWith: 'Continuar con',
      orContinueWith: 'o continuar con',
      noAccount: '¿No tienes una cuenta?',
      hasAccount: '¿Ya tienes una cuenta?',
      signUp: 'Registrarse',
      signIn: 'Iniciar sesión',
      verifyEmail: 'Verifica tu correo',
      checkEmail: 'Revisa tu correo para el enlace de verificación',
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
    },
    hero: {
      title: 'แพลตฟอร์มเอกสาร,',
      titleHighlight: 'สำหรับทุก',
      rotatingWords: ['สเปค', 'API', 'คู่มือ', 'PRD'],
      description: 'VSPEC ขับเคลื่อนเวิร์กโฟลว์เอกสารที่สมบูรณ์ — ตั้งแต่การตรวจสอบข้อผิดพลาดด้วย AI ไปจนถึงการบูรณาการเนื้อหา',
      cta: {
        start: 'เริ่มต้นใช้งาน',
        demo: 'ดูตัวอย่าง',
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
    },
    auth: {
      email: 'อีเมล',
      password: 'รหัสผ่าน',
      forgotPassword: 'ลืมรหัสผ่าน?',
      rememberMe: 'จดจำฉัน',
      continueWith: 'ดำเนินการต่อด้วย',
      orContinueWith: 'หรือดำเนินการต่อด้วย',
      noAccount: 'ยังไม่มีบัญชี?',
      hasAccount: 'มีบัญชีอยู่แล้ว?',
      signUp: 'สมัครสมาชิก',
      signIn: 'เข้าสู่ระบบ',
      verifyEmail: 'ยืนยันอีเมลของคุณ',
      checkEmail: 'ตรวจสอบอีเมลของคุณเพื่อรับลิงก์ยืนยัน',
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
    },
    hero: {
      title: '文档平台，',
      titleHighlight: '适用于每一个',
      rotatingWords: ['规范', 'API', '指南', 'PRD'],
      description: 'VSPEC 驱动完整的文档工作流程 — 从 AI 错误检测到叙事整合。通过自动结构分析创建高质量规范。',
      cta: {
        start: '开始使用',
        demo: '查看演示',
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
    },
    auth: {
      email: '邮箱',
      password: '密码',
      forgotPassword: '忘记密码？',
      rememberMe: '记住我',
      continueWith: '使用以下方式继续',
      orContinueWith: '或使用以下方式继续',
      noAccount: '还没有账户？',
      hasAccount: '已有账户？',
      signUp: '注册',
      signIn: '登录',
      verifyEmail: '验证您的邮箱',
      checkEmail: '请检查您的邮箱获取验证链接',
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
    },
    hero: {
      title: 'ドキュメントプラットフォーム、',
      titleHighlight: 'すべての',
      rotatingWords: ['仕様書', 'API', 'ガイド', 'PRD'],
      description: 'VSPECは、AIエラーチェックからナラティブ統合まで、完全なドキュメントワークフローを実現します。',
      cta: {
        start: '始める',
        demo: 'デモを見る',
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
    },
    auth: {
      email: 'メールアドレス',
      password: 'パスワード',
      forgotPassword: 'パスワードをお忘れですか？',
      rememberMe: 'ログイン状態を保持',
      continueWith: '次で続行',
      orContinueWith: 'または次で続行',
      noAccount: 'アカウントをお持ちでないですか？',
      hasAccount: 'すでにアカウントをお持ちですか？',
      signUp: '新規登録',
      signIn: 'ログイン',
      verifyEmail: 'メールアドレスを確認',
      checkEmail: '確認リンクをメールでお送りしました',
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
    },
    hero: {
      title: '문서 플랫폼,',
      titleHighlight: '모든',
      rotatingWords: ['스펙', 'API', '가이드', 'PRD'],
      description: 'VSPEC은 AI 오류 검사부터 내러티브 통합까지 완전한 문서 워크플로우를 제공합니다.',
      cta: {
        start: '시작하기',
        demo: '데모 보기',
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
    },
    auth: {
      email: '이메일',
      password: '비밀번호',
      forgotPassword: '비밀번호를 잊으셨나요?',
      rememberMe: '로그인 유지',
      continueWith: '다음으로 계속',
      orContinueWith: '또는 다음으로 계속',
      noAccount: '계정이 없으신가요?',
      hasAccount: '이미 계정이 있으신가요?',
      signUp: '회원가입',
      signIn: '로그인',
      verifyEmail: '이메일 인증',
      checkEmail: '인증 링크를 이메일로 보내드렸습니다',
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

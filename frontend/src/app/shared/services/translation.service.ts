import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export type Language = 'en' | 'ar';

export interface Translations {
  // Header
  header: {
    languageSelector: string;
  };
  
  // Login Page
  login: {
    welcomeBack: string;
    subtitle: string;
    email: string;
    password: string;
    signIn: string;
    noAccount: string;
    register: string;
  };
  
  // Signup Page
  signup: {
    createNewAccount: string;
    subtitle: string;
    fullName: string;
    email: string;
    phoneNumber: string;
    password: string;
    confirmPassword: string;
    signUp: string;
    haveAccount: string;
    login: string;
  };
  
  // Dashboard
  dashboard: {
    reports: string;
    labManagement: string;
    accounting: string;
    clinicManagement: string;
    inventory: string;
    settings: string;
  };
  
  // Common
  common: {
    copyright: string;
    poweredBy: string;
  };
}

const translations: Record<Language, Translations> = {
  en: {
    header: {
      languageSelector: 'Select language'
    },
    login: {
      welcomeBack: 'Welcome Back',
      subtitle: 'Login to access your poultry lab management system',
      email: 'Email',
      password: 'Password',
      signIn: 'Sign in',
      noAccount: "Don't have an account?",
      register: 'Register'
    },
    signup: {
      createNewAccount: 'Create New Account',
      subtitle: 'Register to start managing your poultry lab',
      fullName: 'Full Name',
      email: 'Email',
      phoneNumber: 'Phone Number',
      password: 'Password',
      confirmPassword: 'Confirm Password',
      signUp: 'Sign up',
      haveAccount: 'Already have an account?',
      login: 'Login'
    },
    dashboard: {
      reports: 'Report',
      labManagement: 'Lab Management',
      accounting: 'Accounting',
      clinicManagement: 'Clinic Management',
      inventory: 'Inventory',
      settings: 'Setting'
    },
    common: {
      copyright: '© 2025 Dr Karim El Swedy All Copyrights Reserved.',
      poweredBy: 'Powered by Digital Solution.'
    }
  },
  ar: {
    header: {
      languageSelector: 'اختر اللغة'
    },
    login: {
      welcomeBack: 'مرحباً بعودتك',
      subtitle: 'قم بتسجيل الدخول للوصول إلى نظام إدارة مختبر الدواجن',
      email: 'البريد الإلكتروني',
      password: 'كلمة المرور',
      signIn: 'تسجيل الدخول',
      noAccount: 'ليس لديك حساب؟',
      register: 'سجل'
    },
    signup: {
      createNewAccount: 'إنشاء حساب جديد',
      subtitle: 'سجل للبدء في إدارة مختبر الدواجن الخاص بك',
      fullName: 'الاسم الكامل',
      email: 'البريد الإلكتروني',
      phoneNumber: 'رقم الهاتف',
      password: 'كلمة المرور',
      confirmPassword: 'تأكيد كلمة المرور',
      signUp: 'سجل',
      haveAccount: 'لديك حساب بالفعل؟',
      login: 'تسجيل الدخول'
    },
    dashboard: {
      reports: 'التقرير',
      labManagement: 'إدارة المختبر',
      accounting: 'المحاسبة',
      clinicManagement: 'إدارة العيادة',
      inventory: 'المخزون',
      settings: 'الإعدادات'
    },
    common: {
      copyright: '© 2025 جميع الحقوق محفوظة للدكتور كريم السويدى.',
      poweredBy: 'مدعوم من Digital Solution.'
    }
  }
};

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  private currentLanguage$ = new BehaviorSubject<Language>('en');
  
  constructor() {
    // Load saved language from localStorage or default to 'en'
    const savedLanguage = localStorage.getItem('language') as Language;
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'ar')) {
      this.currentLanguage$.next(savedLanguage);
    }
  }
  
  getCurrentLanguage(): Observable<Language> {
    return this.currentLanguage$.asObservable();
  }
  
  getCurrentLanguageValue(): Language {
    return this.currentLanguage$.value;
  }
  
  setLanguage(language: Language): void {
    this.currentLanguage$.next(language);
    localStorage.setItem('language', language);
  }
  
  toggleLanguage(): void {
    const current = this.currentLanguage$.value;
    const newLanguage = current === 'en' ? 'ar' : 'en';
    this.setLanguage(newLanguage);
  }
  
  getTranslations(): Translations {
    return translations[this.currentLanguage$.value];
  }
  
  getTranslation(key: string): string {
    const keys = key.split('.');
    let value: any = translations[this.currentLanguage$.value];
    
    for (const k of keys) {
      value = value?.[k];
    }
    
    return value || key;
  }
}


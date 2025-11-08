import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Unified translation resources for entire project
const resources = {
  en: {
    translation: {
      // Common across all apps
      welcome: 'Welcome',
      logout: 'Logout',
      login: 'Login',
      loading: 'Loading...',
      submit: 'Submit',
      download: 'Download',
      view_all: 'View all...',
      read_more: 'read more...',
      select_language: 'Select Language',
      language: 'Language',
      english: 'English',
      marathi: 'Marathi',
      
      // Public Website Specific
      company_name: 'MSEB Employees Co-op Credit Society',
      banner_alt: 'MSEB Employees Cooperative Credit Society Banner',
      
      // Navigation
      navigation: {
        home: 'Home',
        about_us: 'About us',
        board_of_directors: 'Board Of Directors',
        loan: 'Loan',
        deposit: 'Deposit',
        financial_status: 'Financial Status',
        contact_us: 'Contact us'
      },
      
      // Footer
      footer: {
        description: 'Serving MSEB employees since 1975 with reliable financial services, competitive loan rates, and secure deposit schemes.',
        quick_links: 'Quick Links',
        contact_us: 'Contact Us',
        members_login: 'Members Login',
        download_forms: 'Download Forms',
        welfare_activities: 'Welfare Activities',
        annual_reports: 'Annual Reports',
        manager: 'Manager',
        privacy_policy: 'Privacy Policy',
        rights_reserved: 'All rights reserved.',
        design_by: 'Design by Skigi Infotech & Hosted by Rajesh Kamble'
      },
      
      // Sidebar
      sidebar: {
        members_login: 'Members Login',
        download_form: 'DOWNLOAD FORM',
        welfare_activities: 'WELFARE ACTIVITIES',
        latest_news: 'LATEST NEWS',
        our_events: 'OUR EVENTS',
        feedback: 'FEEDBACK',
        username: 'Username',
        password: 'Password',
        enter_username: 'Enter username',
        enter_password: 'Enter password',
        submit_feedback: 'Submit Feedback',
        feedback_description: 'We value your feedback. Please share your suggestions with us.'
      },
      
      // Portal Specific
      memberId: 'Member ID',
      transactions: 'Transactions',
      activityHistory: 'Activity History',
      chat: 'Chat',
      profile: 'Profile',
      exportData: 'Export Data',
      transactionHistory: 'Transaction History',
      allTypes: 'All Types',
      date: 'Date',
      type: 'Type',
      description: 'Description',
      amount: 'Amount',
      reference: 'Reference',
      status: 'Status',
      completed: 'Completed',
      pending: 'Pending',
      failed: 'Failed',
      noTransactions: 'No transactions found',
      transactionTypes: {
        deposit: 'Deposit',
        withdrawal: 'Withdrawal',
        loan: 'Loan',
        payment: 'Payment'
      },
      activityTypes: {
        login: 'You logged in',
        logout: 'You logged out',
        password_change: 'You changed your password',
        profile_update: 'You updated your profile'
      },
      noActivities: 'No activities found',
      chatWithAdmin: 'Chat with Admin',
      noMessages: 'No messages yet. Start a conversation!',
      typeMessage: 'Type your message...',
      send: 'Send',
      export: 'Export',
      downloadExcel: 'Download Excel File',
      exporting: 'Exporting...'
    }
  },
  mr: {
    translation: {
      // Common across all apps
      welcome: 'स्वागत आहे',
      logout: 'बाहेर पडा',
      login: 'लॉगिन',
      loading: 'लोड होत आहे...',
      submit: 'सबमिट करा',
      download: 'डाउनलोड',
      view_all: 'सर्व पहा...',
      read_more: 'अधिक वाचा...',
      select_language: 'भाषा निवडा',
      language: 'भाषा',
      english: 'इंग्रजी',
      marathi: 'मराठी',
      
      // Public Website Specific
      company_name: 'एमएसईबी कर्मचारी सहकारी क्रेडिट सोसायटी',
      banner_alt: 'एमएसईबी कर्मचारी सहकारी क्रेडिट सोसायटी बॅनर',
      
      // Navigation
      navigation: {
        home: 'मुख्यपृष्ठ',
        about_us: 'आमच्याबद्दल',
        board_of_directors: 'संचालक मंडळ',
        loan: 'कर्ज',
        deposit: 'ठेव',
        financial_status: 'आर्थिक स्थिती',
        contact_us: 'संपर्क'
      },
      
      // Footer
      footer: {
        description: '१९७५ पासून एमएसईबी कर्मचारांना विश्वासार्थ आर्थिक सेवा, स्पर्धात्मक कर्ज दर आणि सुरक्षित ठेव योजनांसह सेवा देत आहे.',
        quick_links: 'द्रुत दुवे',
        contact_us: 'संपर्क साधा',
        members_login: 'सदस्य लॉगिन',
        download_forms: 'फॉर्म डाउनलोड करा',
        welfare_activities: 'कल्याणकारी कार्यक्रम',
        annual_reports: 'वार्षिक अहवाल',
        manager: 'व्यवस्थापक',
        privacy_policy: 'गोपनीयता धोरण',
        rights_reserved: 'सर्व हक्क राखीव.',
        design_by: 'स्किगी इन्फोटेक द्वारे डिझाइन आणि राजेश कांबळे यांनी होस्ट केले'
      },
      
      // Sidebar
      sidebar: {
        members_login: 'सदस्य लॉगिन',
        download_form: 'फॉर्म डाउनलोड',
        welfare_activities: 'कल्याणकारी कार्यक्रम',
        latest_news: 'ताज्या बातम्या',
        our_events: 'आमचे कार्यक्रम',
        feedback: 'अभिप्राय',
        username: 'वापरकर्तानाव',
        password: 'पासवर्ड',
        enter_username: 'वापरकर्तानाव प्रविष्ट करा',
        enter_password: 'पासवर्ड प्रविष्ट करा',
        submit_feedback: 'अभिप्राय सबमिट करा',
        feedback_description: 'आम्हाला तुमचा अभिप्राय महत्त्वाचा आहे. कृपया तुमच्या सूचना आमच्याशी सामायिक करा.'
      },
      
      // Portal Specific
      memberId: 'सदस्य क्रमांक',
      transactions: 'व्यवहार',
      activityHistory: 'क्रियाकलाप इतिहास',
      chat: 'संभाषण',
      profile: 'प्रोफाइल',
      exportData: 'डेटा निर्यात करा',
      transactionHistory: 'व्यवहार इतिहास',
      allTypes: 'सर्व प्रकार',
      date: 'तारीख',
      type: 'प्रकार',
      description: 'वर्णन',
      amount: 'रक्कम',
      reference: 'संदर्भ',
      status: 'स्थिती',
      completed: 'पूर्ण',
      pending: 'प्रलंबित',
      failed: 'अयशस्वी',
      noTransactions: 'कोणतेही व्यवहार सापडले नाहीत',
      transactionTypes: {
        deposit: 'ठेव',
        withdrawal: 'उसने',
        loan: 'कर्ज',
        payment: 'पेमेंट'
      },
      activityTypes: {
        login: 'तुम्ही लॉग इन केले',
        logout: 'तुम्ही लॉग आउट केले',
        password_change: 'तुम्ही तुमचा पासवर्ड बदलला',
        profile_update: 'तुम्ही तुमची प्रोफाइल अपडेट केली'
      },
      noActivities: 'कोणतेही क्रियाकलाप सापडले नाहीत',
      chatWithAdmin: 'प्रशासकाशी संभाषण',
      noMessages: 'अद्याप कोणतेही संदेश नाहीत. संभाषण सुरू करा!',
      typeMessage: 'तुमचा संदेश टाइप करा...',
      send: 'पाठवा',
      export: 'निर्यात',
      downloadExcel: 'एक्सेल फाइल डाउनलोड करा',
      exporting: 'निर्यात करत आहे...'
    }
  },
  hi: {
    translation: {
      // Common across all apps
      welcome: 'स्वागत है',
      logout: 'लॉग आउट',
      login: 'लॉगिन',
      loading: 'लोड हो रहा है...',
      submit: 'सबमिट करें',
      download: 'डाउनलोड',
      view_all: 'सभी देखें...',
      read_more: 'और पढ़ें...',
      select_language: 'भाषा चुनें',
      language: 'भाषा',
      english: 'अंग्रेज़ी',
      marathi: 'मराठी',
      
      // Public Website Specific
      company_name: 'एमएसईबी कर्मचारी सहकारी क्रेडिट सोसायटी',
      banner_alt: 'एमएसईबी कर्मचारी सहकारी क्रेडिट सोसायटी बैनर',
      
      // Navigation
      navigation: {
        home: 'होम',
        about_us: 'हमारे बारे में',
        board_of_directors: 'निदेशक मंडल',
        loan: 'लोन',
        deposit: 'जमा',
        financial_status: 'वित्तीय स्थिति',
        contact_us: 'संपर्क करें'
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en', // default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage']
    }
  });

export default i18n;
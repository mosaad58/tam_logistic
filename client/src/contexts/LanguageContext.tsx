import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: 'ltr' | 'rtl';
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.services': 'Services',
    'nav.contact': 'Contact',
    'hero.title': 'Global Logistics Solutions',
    'hero.subtitle': 'Connecting Egypt to the World with Efficiency and Reliability',
    'hero.cta': 'Get a Quote',
    'about.title': 'About TAM LOGISTIC',
    'about.desc': 'Established in 2021, TAM LOGISTIC is a specialized Egyptian company with global partners in UAE, China, Turkey, Saudi Arabia, and more. We have extensive experience importing electronics and security systems with major global brands, offering comprehensive warehousing, shipping, export, and import services.',
    'services.title': 'Our Services',
    'service.freight': 'International Freight',
    'service.freight.desc': 'Handling all international and local freight for import and export of various commodities.',
    'service.freight.detail': 'We offer comprehensive freight solutions covering air, sea, and land transport. Our global network ensures your cargo reaches its destination safely and on time, whether it is a small parcel or a large container shipment.',
    'service.customs': 'Customs Clearance',
    'service.customs.desc': 'Complete customs clearance services with licensed offices in Egypt and UAE.',
    'service.customs.detail': 'Our expert team navigates complex customs regulations to ensure smooth clearance for your goods. We handle all documentation and compliance requirements in Egypt and the UAE to prevent delays and penalties.',
    'service.solutions': 'Business Solutions',
    'service.solutions.desc': 'Providing specialized solutions for companies and factories with attention to detail.',
    'service.solutions.detail': 'Tailored logistics strategies for businesses of all sizes. We analyze your supply chain to optimize efficiency, reduce costs, and improve delivery times, specifically catering to factories and specialized industries.',
    'service.warehousing': 'Warehousing & Logistics',
    'service.warehousing.desc': 'State-of-the-art warehousing and inventory management solutions.',
    'service.warehousing.detail': 'Secure and modern warehousing facilities equipped with advanced inventory management systems. We offer short-term and long-term storage, order fulfillment, and distribution services to streamline your supply chain.',
    'service.importexport': 'Import & Export',
    'service.importexport.desc': 'Comprehensive support for global trade and market expansion.',
    'service.importexport.detail': 'End-to-end import and export services facilitating trade across borders. We assist with sourcing, compliance, documentation, and logistics to help your business expand into new international markets seamlessly.',
    'contact.title': 'Contact Us',
    'contact.address': 'Cairo - Egypt',
    'contact.phone': 'Phone',
    'contact.email': 'Email',
    'contact.form.name': 'Name',
    'contact.form.email': 'Email',
    'contact.form.message': 'Message',
    'contact.form.submit': 'Send Message',
    'footer.rights': '© 2025 TAM LOGISTIC LLC. All rights reserved.',
    'footer.terms': 'Terms & Conditions',
    'tools.clock.title': 'Global World Clock',
    'tools.calculator.title': 'CBM Volume Calculator',
    'tools.calc.length': 'Length (cm)',
    'tools.calc.width': 'Width (cm)',
    'tools.calc.height': 'Height (cm)',
    'tools.calc.quantity': 'Quantity',
    'tools.calc.calculate': 'Calculate Volume',
    'tools.calc.result': 'Total Volume:',
    'tools.calc.cbm': 'CBM',
  },
  ar: {
    'nav.home': 'الرئيسية',
    'nav.about': 'من نحن',
    'nav.services': 'خدماتنا',
    'nav.contact': 'اتصل بنا',
    'hero.title': 'حلول لوجستية عالمية',
    'hero.subtitle': 'نربط مصر بالعالم بكفاءة وموثوقية',
    'hero.cta': 'اطلب عرض سعر',
    'about.title': 'عن شركة تام لوجستيك',
    'about.desc': 'تأسست شركة تام لوجستيك عام 2021، وهي شركة مصرية متخصصة ولها شركاء عمل في مختلف أنحاء العالم بما في ذلك الإمارات والصين وتركيا والسعودية وغيرها. عملت الشركة في مجال استيراد الأجهزة الإلكترونية والأنظمة الأمنية مع كبرى الشركات والماركات العالمية، وتقدم خدمات التخزين والشحن والتصدير والاستيراد.',
    'services.title': 'خدماتنا',
    'service.freight': 'الشحن الدولي',
    'service.freight.desc': 'التعامل مع جميع أنواع الشحن الدولي والمحلي لاستيراد وتصدير مختلف السلع.',
    'service.freight.detail': 'نقدم حلول شحن شاملة تغطي النقل الجوي والبحري والبري. تضمن شبكتنا العالمية وصول بضائعك إلى وجهتها بأمان وفي الوقت المحدد، سواء كانت طردًا صغيرًا أو شحنة حاويات ضخمة.',
    'service.customs': 'التخليص الجمركي',
    'service.customs.desc': 'خدمات تخليص جمركي كاملة مع مكاتب مرخصة في مصر والإمارات.',
    'service.customs.detail': 'يتنقل فريقنا الخبير عبر اللوائح الجمركية المعقدة لضمان التخليص السلس لبضائعك. نتولى جميع متطلبات التوثيق والامتثال في مصر والإمارات لتجنب التأخير والغرامات.',
    'service.solutions': 'حلول الأعمال',
    'service.solutions.desc': 'توفير حلول متخصصة للشركات والمصانع مع الاهتمام بالتفاصيل ومتابعة الإجراءات.',
    'service.solutions.detail': 'استراتيجيات لوجستية مخصصة للشركات من جميع الأحجام. نقوم بتحليل سلسلة التوريد الخاصة بك لتحسين الكفاءة وتقليل التكاليف وتحسين أوقات التسليم، مع تلبية احتياجات المصانع والصناعات المتخصصة بشكل خاص.',
    'service.warehousing': 'التخزين والخدمات اللوجستية',
    'service.warehousing.desc': 'حلول تخزين وإدارة مخزون حديثة ومتطورة.',
    'service.warehousing.detail': 'مرافق تخزين آمنة وحديثة مجهزة بأنظمة متقدمة لإدارة المخزون. نقدم خدمات التخزين قصير وطويل الأجل، وتلبية الطلبات، والتوزيع لتبسيط سلسلة التوريد الخاصة بك.',
    'service.importexport': 'الاستيراد والتصدير',
    'service.importexport.desc': 'دعم شامل للتجارة العالمية وتوسع السوق.',
    'service.importexport.detail': 'خدمات استيراد وتصدير شاملة لتسهيل التجارة عبر الحدود. نساعد في المصادر، والامتثال، والتوثيق، والخدمات اللوجستية لمساعدة عملك على التوسع في أسواق دولية جديدة بسلاسة.',
    'contact.title': 'اتصل بنا',
    'contact.address': 'القاهرة - مصر',
    'contact.phone': 'الهاتف',
    'contact.email': 'البريد الإلكتروني',
    'contact.form.name': 'الاسم',
    'contact.form.email': 'البريد الإلكتروني',
    'contact.form.message': 'الرسالة',
    'contact.form.submit': 'إرسال الرسالة',
    'footer.rights': '© 2025 تام لوجستيك. جميع الحقوق محفوظة.',
    'footer.terms': 'الشروط والأحكام',
    'tools.clock.title': 'التوقيت العالمي',
    'tools.calculator.title': 'حاسبة الأحجام (CBM)',
    'tools.calc.length': 'الطول (سم)',
    'tools.calc.width': 'العرض (سم)',
    'tools.calc.height': 'الارتفاع (سم)',
    'tools.calc.quantity': 'العدد',
    'tools.calc.calculate': 'احسب الحجم',
    'tools.calc.result': 'الحجم الإجمالي:',
    'tools.calc.cbm': 'متر مكعب',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ 
      language, 
      setLanguage, 
      t,
      dir: language === 'ar' ? 'rtl' : 'ltr'
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

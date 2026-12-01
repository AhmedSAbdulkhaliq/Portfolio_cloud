/**
 * Bilingual Dictionary (English / Arabic) & RTL/LTR Switcher
 * Edit your personal profile strings right here.
 */
(function () {
  'use strict';

  var TRANSLATIONS = {
    en: {
      brandName: 'CloudSec Portfolio',
      navHome: 'Home',
      navAbout: 'About',
      navSkills: 'Skills',
      navAws: 'AWS Services',
      navProjects: 'Projects',
      navArch: 'Architecture',
      navCerts: 'Certifications',
      navContact: 'Contact',
      langToggleLabel: 'AR',
      themeDarkLabel: 'Light',
      themeLightLabel: 'Dark',

      heroAvailability: 'Open to Cloud Engineering & Security Roles (Editable)',
      heroTitleStart: 'Building Secure &',
      heroTitleAccent: 'Scalable Cloud Solutions',
      heroSubtitle: 'AWS Cloud Engineer | Cloud Security Enthusiast',
      heroLead:
        'Focused on designing segmented AWS VPC topologies, least-privilege IAM governance, containerized workloads, and defense-in-depth infrastructure. Replace this editable intro with your own engineering story.',
      heroBtnProjects: 'View My Projects',
      heroBtnCv: 'Download CV',
      heroBtnContact: 'Contact Me',
      heroMetaLocation: 'Location: Editable City / Remote',
      heroMetaFocus: 'Primary Focus: AWS Infrastructure & Security',
      heroMetaMode: 'Static Portfolio Template',

      aboutKicker: 'About Me',
      aboutTitle: 'Engineering Resilient & Security-First Cloud Foundations',
      aboutSubtitle:
        'A customizable engineering profile built around practical AWS infrastructure, network isolation, and cloud security fundamentals.',
      aboutBioTitle: 'Profile & Engineering Mindset',
      aboutBioP1:
        'I am an aspiring AWS Cloud Engineer and Cloud Security specialist focused on building reliable, well-architected cloud environments. My interests center on VPC network segmentation, identity governance, automated monitoring, and container security.',
      aboutBioP2:
        'Every cloud workload I design starts with the AWS Shared Responsibility Model, least-privilege IAM policies, encryption at rest and in transit, and clear observability. Replace this section with your personal background and career goals.',
      aboutFocus1Title: 'Cloud Engineering Goals',
      aboutFocus1Text: 'Architecting highly available, cost-aware AWS workloads using Infrastructure as Code and automated container deployments.',
      aboutFocus2Title: 'Security Mindset',
      aboutFocus2Text: 'Enforcing defense-in-depth across network layers, security groups, NACLs, KMS encryption, and continuous audit logging.',
      stat1Value: '06',
      stat1Label: 'Sample Architecture Blueprints',
      stat1Note: 'Editable placeholder metric',
      stat2Value: '15+',
      stat2Label: 'AWS Core Services Mapped',
      stat2Note: 'Editable placeholder metric',
      stat3Value: '03',
      stat3Label: 'Target AWS Certifications',
      stat3Note: 'Editable placeholder metric',
      stat4Value: '100%',
      stat4Label: 'Security-First Design Focus',
      stat4Note: 'Editable placeholder metric',

      skillsKicker: 'Technical Capabilities',
      skillsTitle: 'Cloud, Security & Core Engineering Skills',
      skillsSubtitle:
        'Skill bars represent customizable focus areas rather than invented proficiency scores—adjust values easily in assets/js/interactions.js.',
      filterAll: 'All',
      filterCloud: 'Cloud Computing',
      filterSecurity: 'Cloud Security',
      filterOther: 'Other Technical',

      awsKicker: 'AWS Ecosystem',
      awsTitle: 'AWS Services Showcase',
      awsSubtitle: 'Key AWS building blocks organized by infrastructure domain and practical workload use case.',
      awsCatAll: 'All',
      awsCatCompute: 'Compute',
      awsCatStorage: 'Storage',
      awsCatNetworking: 'Networking',
      awsCatSecurity: 'Security',
      awsCatDatabase: 'Database',
      awsCatMonitoring: 'Monitoring',

      projectsKicker: 'Editable Sample Works',
      projectsTitle: 'Featured Cloud Architecture Projects',
      projectsSubtitle:
        'These six entries are editable sample architecture templates demonstrating layout and structure—replace them with your completed repositories and deployments.',
      projViewDetails: 'View Details',
      projGitHub: 'GitHub Placeholder',

      archKicker: 'Interactive Cloud Lab',
      archTitle: 'Interactive AWS VPC Architecture Visualization',
      archSubtitle:
        'Click any infrastructure component below to inspect its subnet placement, security boundaries, and traffic flow.',
      archFilterAll: 'Full Topology',
      archFilterTraffic: 'Ingress Traffic Path',
      archFilterSecurity: 'Security Boundaries',
      archInspectorTitle: 'Component Inspector',

      termKicker: 'Interactive CLI',
      termTitle: 'Local Portfolio Terminal Simulator',
      termSubtitle:
        'Explore portfolio sections using terminal commands (help, about, skills, projects, aws, contact, clear). Runs locally in your browser.',
      termPlaceholder: "Type a command (e.g. 'help') and press Enter...",
      termRunBtn: 'Run',

      certsKicker: 'Credentials & Learning Path',
      certsTitle: 'AWS Certifications (Editable Placeholders)',
      certsSubtitle:
        'Sample entries representing target or in-progress AWS certifications. Update status and verification links once earned.',

      linksKicker: 'Connect & Resources',
      linksTitle: 'GitHub & Professional Links',
      linksSubtitle: 'Update these editable placeholder links with your real profiles and resume file.',

      contactKicker: 'Get In Touch',
      contactTitle: 'Contact & Project Inquiries',
      contactSubtitle:
        'Frontend-only validation with mailto draft generation. Connect a form endpoint anytime for direct server submission.',
      contactNameLabel: 'Full Name',
      contactEmailLabel: 'Email Address',
      contactSubjectLabel: 'Subject',
      contactMessageLabel: 'Message',
      contactSendBtn: 'Prepare Email Draft',
      contactNamePh: 'Your full name',
      contactEmailPh: 'name@example.com',
      contactSubjectPh: 'Cloud infrastructure inquiry or role',
      contactMessagePh: 'Write your message here (minimum 10 characters)...',

      footerNote: 'Editable AWS Cloud Engineer & Cloud Security Portfolio Template.',
      backToTop: 'Back to Top',
    },
    ar: {
      brandName: 'ملف السحابة والأمان',
      navHome: 'الرئيسية',
      navAbout: 'نبذة عني',
      navSkills: 'المهارات',
      navAws: 'خدمات AWS',
      navProjects: 'المشاريع',
      navArch: 'المعمارية',
      navCerts: 'الشهادات',
      navContact: 'تواصل',
      langToggleLabel: 'EN',
      themeDarkLabel: 'فاتح',
      themeLightLabel: 'داكن',

      heroAvailability: 'متاح لفرص هندسة السحابة والأمن السحابي (قابل للتعديل)',
      heroTitleStart: 'بناء حلول سحابية',
      heroTitleAccent: 'آمنة وقابلة للتوسع',
      heroSubtitle: 'مهندس سحابة AWS | متخصص في الأمن السحابي',
      heroLead:
        'متخصص في تصميم شبكات AWS VPC المعزولة، وإدارة الهوية والصلاحيات IAM بأقل امتياز، وتشغيل الحاويات، وبناء بنية تحتية تعتمد مبدأ الدفاع المتعدد الطبقات. يمكنك تعديل هذا النص بملفك الشخصي.',
      heroBtnProjects: 'استعرض المشاريع',
      heroBtnCv: 'تحميل السيرة الذاتية',
      heroBtnContact: 'تواصل معي',
      heroMetaLocation: 'الموقع: قابل للتعديل / عن بُعد',
      heroMetaFocus: 'التركيز الأساسي: بنية AWS والأمن السحابي',
      heroMetaMode: 'قالب ملف شخصي ثابت',

      aboutKicker: 'نبذة عني',
      aboutTitle: 'هندسة بنية سحابية مرنة تضع الأمان أولاً',
      aboutSubtitle:
        'ملف هندسي قابل للتخصيص يركز على البنية التحتية لـ AWS، وعزل الشبكات، وأساسيات الأمن السحابي.',
      aboutBioTitle: 'الملف الشخصي والمنهجية الهندسية',
      aboutBioP1:
        'مهندس سحابة AWS ومتخصص أمن سحابي يركز على تصميم بيئات سحابية موثوقة ومبنية وفق أفضل الممارسات المعمارية، مع اهتمام خاص بتقسيم شبكات VPC وحوكمة الهويات وأمان الحاويات.',
      aboutBioP2:
        'تبدأ كل بنية سحابية من نموذج المسؤولية المشتركة في AWS، وتطبيق سياسات IAM بأقل صلاحية، والتشفير أثناء النقل والتخزين، والمراقبة المستمرة.',
      aboutFocus1Title: 'أهداف هندسة السحابة',
      aboutFocus1Text: 'بناء أنظمة عالية التوافر وكفاءة التكلفة على AWS باستخدام البنية كرمز ونشر الحاويات الآلي.',
      aboutFocus2Title: 'عقلية الأمن السحابي',
      aboutFocus2Text: 'تطبيق الدفاع متعدد الطبقات عبر الشبكات ومجموعات الأمان وقوائم التحكم بالشبكة والتشفير عبر KMS.',
      stat1Value: '06',
      stat1Label: 'مخططات مشاريع نموذجية',
      stat1Note: 'قيمة افتراضية قابلة للتعديل',
      stat2Value: '15+',
      stat2Label: 'خدمة AWS أساسية',
      stat2Note: 'قيمة افتراضية قابلة للتعديل',
      stat3Value: '03',
      stat3Label: 'شهادات AWS مستهدفة',
      stat3Note: 'قيمة افتراضية قابلة للتعديل',
      stat4Value: '100%',
      stat4Label: 'تصميم يضع الأمان أولاً',
      stat4Note: 'قيمة افتراضية قابلة للتعديل',

      skillsKicker: 'القدرات التقنية',
      skillsTitle: 'مهارات الحوسبة والأمن السحابي والهندسة',
      skillsSubtitle:
        'تمثل الأشرطة مجالات تركيز قابلة للتخصيص دون ادعاء نسب مئوية مصطنعة—يمكنك تعديلها بسهولة في ملف assets/js/interactions.js.',
      filterAll: 'الكل',
      filterCloud: 'الحوسبة السحابية',
      filterSecurity: 'الأمن السحابي',
      filterOther: 'مهارات تقنية أخرى',

      awsKicker: 'منظومة AWS',
      awsTitle: 'معرض خدمات AWS',
      awsSubtitle: 'أهم خدمات AWS مصنفة حسب المجال الهندسي وحالة الاستخدام العملية.',
      awsCatAll: 'الكل',
      awsCatCompute: 'الحوسبة',
      awsCatStorage: 'التخزين',
      awsCatNetworking: 'الشبكات',
      awsCatSecurity: 'الأمان',
      awsCatDatabase: 'قواعد البيانات',
      awsCatMonitoring: 'المراقبة',

      projectsKicker: 'أعمال نموذجية قابلة للتعديل',
      projectsTitle: 'أبرز مشاريع المعمارية السحابية',
      projectsSubtitle:
        'هذه المشاريع الستة هي أمثلة نموذجية قابلة للتعديل توضح العرض التقني—استبدلها بمشاريعك الحقيقية وروابط مستودعاتك.',
      projViewDetails: 'عرض التفاصيل',
      projGitHub: 'رابط GitHub (نموذج)',

      archKicker: 'مختبر المعمارية التفاعلي',
      archTitle: 'تصور تفاعلي لمعمارية AWS VPC',
      archSubtitle:
        'انقر على أي مكون في البنية أدناه لعرض موقعه الشبكي وضوابط الأمان ومسار تدفق البيانات.',
      archFilterAll: 'المخطط الكامل',
      archFilterTraffic: 'مسار حركة المرور',
      archFilterSecurity: 'الحدود الأمنية',
      archInspectorTitle: 'فاحص المكونات',

      termKicker: 'سطر الأوامر التفاعلي',
      termTitle: 'محاكي الطرفية المحلي للملف الشخصي',
      termSubtitle:
        'استكشف أقسام الموقع عبر الأوامر (help, about, skills, projects, aws, contact, clear). يعمل محلياً داخل المتصفح.',
      termPlaceholder: "اكتب أمراً (مثل 'help') واضغط Enter...",
      termRunBtn: 'تشغيل',

      certsKicker: 'الشهادات ومسار التعلم',
      certsTitle: 'شهادات AWS (عناصر نموذجية قابلة للتعديل)',
      certsSubtitle:
        'عناصر نموذجية تمثل شهادات مستهدفة أو قيد التحضير—قم بتحديث الحالة ورابط التحقق عند الحصول عليها.',

      linksKicker: 'التواصل والمصادر',
      linksTitle: 'GitHub والروابط المهنية',
      linksSubtitle: 'استبدل هذه الروابط النموذجية بحساباتك الحقيقية وملف السيرة الذاتية الخاص بك.',

      contactKicker: 'تواصل معنا',
      contactTitle: 'نموذج التواصل والاستفسارات',
      contactSubtitle:
        'تحقق برمجي في الواجهة الأمامية مع تجهيز مسودة mailto مباشرة، مع إمكانية ربط خدمة خلفية مستقبلاً.',
      contactNameLabel: 'الاسم الكامل',
      contactEmailLabel: 'البريد الإلكتروني',
      contactSubjectLabel: 'الموضوع',
      contactMessageLabel: 'الرسالة',
      contactSendBtn: 'تجهيز مسودة البريد',
      contactNamePh: 'الاسم الكامل',
      contactEmailPh: 'name@example.com',
      contactSubjectPh: 'استفسار حول بنية سحابية أو فرصة عمل',
      contactMessagePh: 'اكتب رسالتك هنا (10 أحرف على الأقل)...',

      footerNote: 'قالب ملف شخصي قابل للتعديل لمهندس سحابة AWS والأمن السحابي.',
      backToTop: 'العودة للأعلى',
    },
  };

  var currentLang = 'en';

  function getSavedLanguage() {
    try {
      var saved = localStorage.getItem('aws-portfolio-lang');
      return saved === 'ar' ? 'ar' : 'en';
    } catch (_e) {
      return 'en';
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === 'ar' ? 'ar' : 'en';
    var dict = TRANSLATIONS[currentLang];
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

    try {
      localStorage.setItem('aws-portfolio-lang', currentLang);
    } catch (_e) {
      // Ignore storage errors in restricted contexts
    }

    var textEls = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < textEls.length; i += 1) {
      var key = textEls[i].getAttribute('data-i18n');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        textEls[i].textContent = dict[key];
      }
    }

    var phEls = document.querySelectorAll('[data-i18n-placeholder]');
    for (var j = 0; j < phEls.length; j += 1) {
      var phKey = phEls[j].getAttribute('data-i18n-placeholder');
      if (phKey && Object.prototype.hasOwnProperty.call(dict, phKey)) {
        phEls[j].setAttribute('placeholder', dict[phKey]);
      }
    }

    var langBtn = document.getElementById('langToggleBtn');
    if (langBtn) {
      langBtn.setAttribute(
        'aria-label',
        currentLang === 'ar' ? 'Switch language to English' : 'Switch language to Arabic'
      );
    }

    window.dispatchEvent(
      new CustomEvent('portfolio:language-changed', { detail: { lang: currentLang } })
    );
  }

  function toggleLanguage() {
    applyLanguage(currentLang === 'en' ? 'ar' : 'en');
  }

  function getCurrentLanguage() {
    return currentLang;
  }

  window.PortfolioI18n = {
    TRANSLATIONS: TRANSLATIONS,
    getSavedLanguage: getSavedLanguage,
    applyLanguage: applyLanguage,
    toggleLanguage: toggleLanguage,
    getCurrentLanguage: getCurrentLanguage,
  };
})();

/**
 * Pure, framework-free portfolio logic module.
 * Shared between browser runtime (window.PortfolioLogic) and Node unit tests.
 */
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = factory();
  } else {
    root.PortfolioLogic = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var SUPPORTED_COMMANDS = ['help', 'about', 'skills', 'projects', 'aws', 'contact', 'clear'];

  function parseTerminalCommand(rawInput) {
    var trimmed = String(rawInput || '').trim();
    if (!trimmed) {
      return { command: '', args: [] };
    }
    var parts = trimmed.split(/\s+/);
    return {
      command: parts[0].toLowerCase(),
      args: parts.slice(1),
    };
  }

  function executeTerminalCommand(rawInput, lang) {
    var parsed = parseTerminalCommand(rawInput);
    var isAr = lang === 'ar';

    if (!parsed.command) {
      return { type: 'noop', command: '', lines: [] };
    }

    if (parsed.command === 'clear') {
      return { type: 'clear', command: 'clear', lines: [] };
    }

    var responsesEn = {
      help: [
        'Local Portfolio CLI Simulator (no live AWS CLI connection)',
        'Available commands:',
        '  help      Show supported portfolio commands',
        '  about     Display editable engineer profile summary',
        '  skills    List Cloud Computing, Cloud Security & core skills',
        '  projects  List editable sample AWS architecture projects',
        '  aws       Summarize core AWS services showcased here',
        '  contact   Display placeholder contact channels & mailto info',
        '  clear     Clear terminal output buffer',
      ],
      about: [
        '[Profile Summary — Editable Template]',
        'Role      : AWS Cloud Engineer | Cloud Security Specialist',
        'Focus     : Designing segmented VPCs, least-privilege IAM, and resilient workloads.',
        'Mindset   : Security-by-design aligned with the AWS Shared Responsibility Model.',
        'Status    : Editable availability placeholder (update in translations.js).',
      ],
      skills: [
        '[Technical Skills Matrix]',
        'Cloud Computing : EC2, S3, VPC, IAM, ECS, ELB, RDS, CloudWatch',
        'Cloud Security  : IAM Policies, Security Groups, Network ACLs, Least Privilege, Encryption',
        'Engineering     : Linux, Networking, Docker, Git & GitHub, HTML, CSS, JavaScript, SQL',
      ],
      projects: [
        '[Editable Sample Architecture Projects]',
        '01. Secure AWS Cloud Infrastructure (Sample)',
        '02. AWS VPC with Public and Private Subnets (Sample)',
        '03. Containerized Application using Amazon ECS (Sample)',
        '04. Load Balancer and Secure Application Deployment (Sample)',
        '05. AWS IAM Security Configuration (Sample)',
        '06. Cloud Security Assessment (Sample)',
      ],
      aws: [
        '[AWS Services Showcase]',
        'Compute    : Amazon EC2, Amazon ECS, AWS Lambda',
        'Storage    : Amazon S3, Amazon EBS',
        'Networking : Amazon VPC, AWS Route 53, Elastic Load Balancing',
        'Security   : AWS IAM, AWS KMS, Security Groups & NACLs',
        'Database   : Amazon RDS, Amazon DynamoDB',
        'Monitoring : Amazon CloudWatch, AWS CloudTrail',
      ],
      contact: [
        '[Contact Channels — Editable Placeholders]',
        'Email    : your.email@example.com (editable)',
        'GitHub   : https://github.com/your-username',
        'LinkedIn : https://linkedin.com/in/your-profile',
        'Tip      : Use the Contact section below to draft a mailto message.',
      ],
    };

    var responsesAr = {
      help: [
        'محاكي سطر الأوامر المحلي للملف الشخصي (محاكاة محلية وليست اتصالاً فعلياً بـ AWS)',
        'الأوامر المتاحة:',
        '  help      عرض قائمة الأوامر المدعومة',
        '  about     عرض ملخص الملف المهني القابل للتعديل',
        '  skills    استعراض مهارات الحوسبة السحابية والأمن السحابي',
        '  projects  قائمة المشاريع النموذجية القابلة للتعديل',
        '  aws       ملخص خدمات AWS المعروضة في الموقع',
        '  contact   عرض بيانات التواصل القابلة للتعديل',
        '  clear     مسح شاشة المحاكي',
      ],
      about: [
        '[ملخص الملف الشخصي — قالب قابل للتعديل]',
        'المسمى    : مهندس سحابة AWS | متخصص أمن سحابي',
        'التركيز   : تصميم شبكات VPC معزولة وسياسات IAM بأقل صلاحيات.',
        'المنهجية  : الأمن أولاً وفق نموذج المسؤولية المشتركة في AWS.',
      ],
      skills: [
        '[مصفوفة المهارات التقنية]',
        'الحوسبة السحابية : EC2, S3, VPC, IAM, ECS, ELB, RDS, CloudWatch',
        'الأمن السحابي   : IAM Policies, Security Groups, NACLs, Least Privilege, Encryption',
        'مهارات أخرى      : Linux, Networking, Docker, Git & GitHub, HTML, CSS, JavaScript, SQL',
      ],
      projects: [
        '[مشاريع سحابية نموذجية قابلة للتعديل]',
        '01. بنية سحابية آمنة على AWS (نموذج)',
        '02. شبكة AWS VPC مع شبكات فرعية عامة وخاصة (نموذج)',
        '03. نشر تطبيق حاويات عبر Amazon ECS (نموذج)',
        '04. موازن الأحمال والنشر الآمن للتطبيقات (نموذج)',
        '05. تهيئة أمان AWS IAM (نموذج)',
        '06. تقييم الأمان السحابي (نموذج)',
      ],
      aws: [
        '[خدمات AWS الرئيسية]',
        'الحوسبة    : EC2, ECS, Lambda',
        'التخزين    : S3, EBS',
        'الشبكات    : VPC, Route 53, ELB',
        'الأمان     : IAM, KMS, Security Groups',
        'قواعد البيانات : RDS, DynamoDB',
        'المراقبة   : CloudWatch, CloudTrail',
      ],
      contact: [
        '[قنوات التواصل — عناصر قابلة للتعديل]',
        'البريد    : your.email@example.com',
        'GitHub    : https://github.com/your-username',
        'LinkedIn  : https://linkedin.com/in/your-profile',
      ],
    };

    var table = isAr ? responsesAr : responsesEn;
    if (Object.prototype.hasOwnProperty.call(table, parsed.command)) {
      return {
        type: 'output',
        command: parsed.command,
        lines: table[parsed.command],
      };
    }

    return {
      type: 'error',
      command: parsed.command,
      lines: [
        isAr
          ? "الأمر غير معروف: '" + parsed.command + "'. اكتب 'help' لعرض الأوامر المتاحة."
          : "Command not found: '" + parsed.command + "'. Type 'help' to see available commands.",
      ],
    };
  }

  function validateContactForm(fields) {
    var name = String((fields && fields.name) || '').trim();
    var email = String((fields && fields.email) || '').trim();
    var subject = String((fields && fields.subject) || '').trim();
    var message = String((fields && fields.message) || '').trim();

    var errors = {};

    if (name.length < 2) {
      errors.name = 'name_required';
    }
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(email)) {
      errors.email = 'email_invalid';
    }
    if (subject.length < 3) {
      errors.subject = 'subject_required';
    }
    if (message.length < 10) {
      errors.message = 'message_too_short';
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors: errors,
    };
  }

  function buildMailtoUrl(recipientEmail, fields) {
    var safeRecipient = String(recipientEmail || 'your.email@example.com').trim();
    var subject = String((fields && fields.subject) || 'Portfolio Inquiry').trim();
    var name = String((fields && fields.name) || '').trim();
    var senderEmail = String((fields && fields.email) || '').trim();
    var message = String((fields && fields.message) || '').trim();

    var body = [
      'From: ' + name + (senderEmail ? ' (' + senderEmail + ')' : ''),
      '',
      message,
    ].join('\n');

    return (
      'mailto:' +
      encodeURIComponent(safeRecipient) +
      '?subject=' +
      encodeURIComponent(subject) +
      '&body=' +
      encodeURIComponent(body)
    );
  }

  function filterItemsByCategory(items, category) {
    if (!Array.isArray(items)) return [];
    if (!category || category === 'all') return items.slice();
    return items.filter(function (item) {
      return item && item.category === category;
    });
  }

  function getArchitectureNodeById(nodes, id) {
    if (!Array.isArray(nodes) || nodes.length === 0) return null;
    for (var i = 0; i < nodes.length; i += 1) {
      if (nodes[i].id === id) return nodes[i];
    }
    return nodes[0];
  }

  return {
    SUPPORTED_COMMANDS: SUPPORTED_COMMANDS,
    parseTerminalCommand: parseTerminalCommand,
    executeTerminalCommand: executeTerminalCommand,
    validateContactForm: validateContactForm,
    buildMailtoUrl: buildMailtoUrl,
    filterItemsByCategory: filterItemsByCategory,
    getArchitectureNodeById: getArchitectureNodeById,
  };
});

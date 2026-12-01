/**
 * Portfolio Data & Interactive UI Controllers
 * Edit SKILLS_DATA, AWS_SERVICES_DATA, PROJECTS_DATA, and CONTACT_CONFIG to customize.
 */
(function () {
  'use strict';

  var CONTACT_CONFIG = {
    recipientEmail: 'your.email@example.com',
    githubUrl: 'https://github.com/your-username',
    linkedinUrl: 'https://linkedin.com/in/your-profile',
  };

  /* Customizable Skills Data — barLevel is a visual focus indicator, not a fake test score */
  var SKILLS_DATA = [
    { name: 'Amazon EC2', category: 'cloud', focusEn: 'Compute Provisioning (Editable)', focusAr: 'تهيئة الحوسبة (قابل للتعديل)', barLevel: 82 },
    { name: 'Amazon S3', category: 'cloud', focusEn: 'Encrypted Object Storage (Editable)', focusAr: 'تخزين الكائنات المشفر (قابل للتعديل)', barLevel: 85 },
    { name: 'Amazon VPC', category: 'cloud', focusEn: 'Subnet & Route Design (Editable)', focusAr: 'تصميم الشبكات والمسارات (قابل للتعديل)', barLevel: 88 },
    { name: 'AWS IAM', category: 'cloud', focusEn: 'Identity & Role Governance (Editable)', focusAr: 'حوكمة الهويات والأدوار (قابل للتعديل)', barLevel: 90 },
    { name: 'Amazon ECS', category: 'cloud', focusEn: 'Container Orchestration (Editable)', focusAr: 'إدارة الحاويات (قابل للتعديل)', barLevel: 78 },
    { name: 'Elastic Load Balancing', category: 'cloud', focusEn: 'Traffic Distribution & TLS (Editable)', focusAr: 'توزيع الأحمال وTLS (قابل للتعديل)', barLevel: 80 },
    { name: 'Amazon RDS', category: 'cloud', focusEn: 'Managed Relational DBs (Editable)', focusAr: 'قواعد البيانات المُدارة (قابل للتعديل)', barLevel: 76 },
    { name: 'CloudWatch', category: 'cloud', focusEn: 'Metrics, Logs & Alarms (Editable)', focusAr: 'المقاييس والسجلات والتنبيهات (قابل للتعديل)', barLevel: 78 },

    { name: 'IAM Policies', category: 'security', focusEn: 'Fine-Grained JSON Policies (Editable)', focusAr: 'سياسات IAM الدقيقة (قابل للتعديل)', barLevel: 88 },
    { name: 'Security Groups', category: 'security', focusEn: 'Stateful Firewall Chaining (Editable)', focusAr: 'جدران الحماية المتسلسلة (قابل للتعديل)', barLevel: 86 },
    { name: 'Network ACLs', category: 'security', focusEn: 'Stateless Subnet Guardrails (Editable)', focusAr: 'ضوابط الشبكة الفرعية (قابل للتعديل)', barLevel: 80 },
    { name: 'Least Privilege', category: 'security', focusEn: 'Minimal Permission Design (Editable)', focusAr: 'مبدأ أقل امتياز (قابل للتعديل)', barLevel: 90 },
    { name: 'Encryption', category: 'security', focusEn: 'KMS at Rest & TLS in Transit (Editable)', focusAr: 'تشفير KMS وTLS (قابل للتعديل)', barLevel: 84 },
    { name: 'Shared Responsibility Model', category: 'security', focusEn: 'Cloud vs Customer Controls (Editable)', focusAr: 'نموذج المسؤولية المشتركة (قابل للتعديل)', barLevel: 88 },
    { name: 'Cloud Security Best Practices', category: 'security', focusEn: 'Well-Architected Security Pillar (Editable)', focusAr: 'أفضل ممارسات الأمن السحابي (قابل للتعديل)', barLevel: 86 },

    { name: 'Linux', category: 'other', focusEn: 'System Admin & CLI Hardening (Editable)', focusAr: 'إدارة Linux وتأمين النظام (قابل للتعديل)', barLevel: 82 },
    { name: 'Networking', category: 'other', focusEn: 'TCP/IP, CIDR, DNS & Routing (Editable)', focusAr: 'الشبكات وCIDR وDNS (قابل للتعديل)', barLevel: 84 },
    { name: 'Docker', category: 'other', focusEn: 'Multi-Stage Container Builds (Editable)', focusAr: 'بناء حاويات Docker (قابل للتعديل)', barLevel: 80 },
    { name: 'Git & GitHub', category: 'other', focusEn: 'Version Control & Workflows (Editable)', focusAr: 'إدارة الإصدارات وGitHub (قابل للتعديل)', barLevel: 84 },
    { name: 'HTML', category: 'other', focusEn: 'Semantic Document Markup (Editable)', focusAr: 'بنية HTML الدلالية (قابل للتعديل)', barLevel: 85 },
    { name: 'CSS', category: 'other', focusEn: 'Responsive Grid & Architecture (Editable)', focusAr: 'تنسيقات CSS المتجاوبة (قابل للتعديل)', barLevel: 80 },
    { name: 'JavaScript', category: 'other', focusEn: 'ES6+ Automation & Tooling (Editable)', focusAr: 'برمجة JavaScript الحديثة (قابل للتعديل)', barLevel: 78 },
    { name: 'SQL', category: 'other', focusEn: 'Relational Queries & Schemas (Editable)', focusAr: 'استعلامات SQL وقواعد البيانات (قابل للتعديل)', barLevel: 76 },
  ];

  var AWS_SERVICES_DATA = [
    {
      name: 'Amazon EC2',
      category: 'Compute',
      icon: 'cpu',
      descEn: 'Resizable virtual compute instances with granular security group and IAM instance-profile controls.',
      descAr: 'خوادم افتراضية مرنة مع تحكم دقيق عبر مجموعات الأمان وأدوار IAM.',
      useEn: 'Use Case: Hardened application hosts & bastion-free Session Manager access',
      useAr: 'الاستخدام: خوادم تطبيقات محصّنة ووصول آمن عبر Session Manager',
    },
    {
      name: 'Amazon ECS',
      category: 'Compute',
      icon: 'box',
      descEn: 'Managed container orchestration running serverless Fargate tasks inside private VPC subnets.',
      descAr: 'إدارة حاويات مُدارة لتشغيل مهام Fargate داخل شبكات VPC خاصة.',
      useEn: 'Use Case: Isolated microservices with task-level IAM roles',
      useAr: 'الاستخدام: خدمات مصغرة معزولة بصلاحيات مخصصة لكل مهمة',
    },
    {
      name: 'Amazon S3',
      category: 'Storage',
      icon: 'hard-drive',
      descEn: 'Durable object storage secured with Block Public Access, bucket policies, and KMS encryption.',
      descAr: 'تخزين كائنات عالي المتانة محمي بحظر الوصول العام وتشفير KMS.',
      useEn: 'Use Case: Encrypted static assets, backups, and CloudTrail log archives',
      useAr: 'الاستخدام: تخزين الملفات المشفرة والنسخ الاحتياطية وسجلات التدقيق',
    },
    {
      name: 'Amazon EBS',
      category: 'Storage',
      icon: 'database',
      descEn: 'High-performance block storage volumes with default KMS encryption and automated snapshots.',
      descAr: 'أقراص تخزين كتلية عالية الأداء مع تشفير تلقائي ولقطات احتياطية.',
      useEn: 'Use Case: Encrypted persistent storage for compute workloads',
      useAr: 'الاستخدام: تخزين دائم مشفر لأحمال الحوسبة',
    },
    {
      name: 'Amazon VPC',
      category: 'Networking',
      icon: 'network',
      descEn: 'Logically isolated virtual cloud network segmented into multi-AZ public and private subnets.',
      descAr: 'شبكة سحابية معزولة مقسمة إلى شبكات عامة وخاصة عبر مناطق توافر متعددة.',
      useEn: 'Use Case: Defense-in-depth perimeter isolation and private routing',
      useAr: 'الاستخدام: عزل محيطي متعدد الطبقات وتوجيه داخلي آمن',
    },
    {
      name: 'AWS Route 53',
      category: 'Networking',
      icon: 'compass',
      descEn: 'Highly available cloud DNS with health checks and latency or failover routing policies.',
      descAr: 'خدمة DNS عالية التوافر مع فحص الحالة وتوجيه التجاوز عند الأعطال.',
      useEn: 'Use Case: Domain resolution to Application Load Balancers',
      useAr: 'الاستخدام: توجيه النطاقات إلى موازنات الأحمال بأمان',
    },
    {
      name: 'Elastic Load Balancing',
      category: 'Networking',
      icon: 'git-fork',
      descEn: 'Layer 7 Application Load Balancer handling TLS termination, health probes, and target routing.',
      descAr: 'موازن أحمال للطبقة السابعة لإنهاء TLS وفحص السلامة وتوزيع الطلبات.',
      useEn: 'Use Case: Ingress gateway fronting private ECS & EC2 targets',
      useAr: 'الاستخدام: بوابة دخول أمام الحاويات والخوادم في الشبكة الخاصة',
    },
    {
      name: 'AWS IAM',
      category: 'Security',
      icon: 'key-round',
      descEn: 'Centralized identity governance enforcing MFA, temporary STS roles, and least-privilege policies.',
      descAr: 'حوكمة مركزية للهويات تفرض MFA والأدوار المؤقتة وسياسات أقل امتياز.',
      useEn: 'Use Case: Zero-long-term-keys access control across AWS accounts',
      useAr: 'الاستخدام: التحكم بالوصول دون مفاتيح دائمة عبر حسابات AWS',
    },
    {
      name: 'AWS KMS & Security Groups',
      category: 'Security',
      icon: 'shield-check',
      descEn: 'Cryptographic key lifecycle management paired with stateful instance-level network firewalls.',
      descAr: 'إدارة مفاتيح التشفير مع جدران حماية ذكية على مستوى الموارد.',
      useEn: 'Use Case: Envelope encryption and chained tier-to-tier firewall rules',
      useAr: 'الاستخدام: تشفير البيانات وتقييد الاتصال بين طبقات الشبكة',
    },
    {
      name: 'Amazon RDS',
      category: 'Database',
      icon: 'server',
      descEn: 'Managed relational database deployed in isolated private subnets with automated encrypted backups.',
      descAr: 'قاعدة بيانات علائقية مُدارة داخل شبكات خاصة مع نسخ احتياطية مشفرة.',
      useEn: 'Use Case: Multi-AZ relational persistence unreachable from the public internet',
      useAr: 'الاستخدام: تخزين بيانات علائقي معزول عن الإنترنت العام',
    },
    {
      name: 'Amazon CloudWatch',
      category: 'Monitoring',
      icon: 'activity',
      descEn: 'Unified telemetry platform collecting VPC Flow Logs, container metrics, and security alarms.',
      descAr: 'منصة مراقبة موحدة لجمع سجلات الشبكة ومقاييس الحاويات وتنبيهات الأمان.',
      useEn: 'Use Case: Real-time threshold alerting and operational observability',
      useAr: 'الاستخدام: التنبيه الفوري ومراقبة أداء وأمان البنية التحتية',
    },
    {
      name: 'AWS CloudTrail',
      category: 'Monitoring',
      icon: 'file-search',
      descEn: 'Immutable audit ledger recording every AWS API call and IAM action across the account.',
      descAr: 'سجل تدقيق غير قابل للتعديل يوثق جميع طلبات API وإجراءات الهوية.',
      useEn: 'Use Case: Security forensics, compliance auditing, and anomaly detection',
      useAr: 'الاستخدام: التحقيق الأمني ومراجعة الامتثال وكشف الأنشطة غير المعتادة',
    },
  ];

  var PROJECTS_DATA = [
    {
      id: 'secure-aws-infra',
      titleEn: 'Secure AWS Cloud Infrastructure',
      titleAr: 'بنية سحابية آمنة على AWS',
      shortEn: 'Multi-AZ reference blueprint implementing hardened VPC boundaries, private workloads, KMS encryption, and centralized CloudTrail logging.',
      shortAr: 'مخطط مرجعي متعدد المناطق يطبق حدود VPC محصّنة وتشفير KMS وتسجيل CloudTrail المركزي.',
      tech: ['Amazon VPC', 'AWS IAM', 'AWS KMS', 'CloudTrail', 'Security Groups'],
      image: './assets/images/proj-iam-security.jpg',
      githubUrl: 'https://github.com/your-username/sample-secure-aws-infrastructure',
      detailsEn: [
        'Segmented network topology separating public ingress endpoints from private compute and data subnets.',
        'Enforced KMS customer-managed keys for S3 buckets, EBS volumes, and RDS automated snapshots.',
        'Configured CloudTrail multi-region logging into an immutable S3 audit archive with CloudWatch anomaly alerts.',
      ],
      detailsAr: [
        'تقسيم الشبكة لفصل نقاط الدخول العامة عن طبقات الحوسبة والبيانات الخاصة.',
        'تفعيل مفاتيح KMS لتشفير S3 وأقراص EBS والنسخ الاحتياطية لـ RDS.',
        'إعداد تسجيل CloudTrail متعدد المناطق داخل حاوية تدقيق محمية مع تنبيهات CloudWatch.',
      ],
    },
    {
      id: 'vpc-public-private',
      titleEn: 'AWS VPC with Public and Private Subnets',
      titleAr: 'شبكة AWS VPC مع شبكات عامة وخاصة',
      shortEn: 'Custom CIDR architecture across two Availability Zones with route tables, NAT Gateway egress, and stateless Network ACL guardrails.',
      shortAr: 'تصميم عناوين CIDR عبر منطقتي توافر مع جداول التوجيه وبوابة NAT وقوائم NACL.',
      tech: ['Amazon VPC', 'Subnets', 'NAT Gateway', 'Network ACLs', 'Route Tables'],
      image: './assets/images/proj-vpc-topology.jpg',
      githubUrl: 'https://github.com/your-username/sample-aws-vpc-architecture',
      detailsEn: [
        'Designed non-overlapping /16 VPC CIDR split cleanly into public load-balancer subnets and private application/database tiers.',
        'Isolated private route tables so backend resources never receive public IPv4 addresses or direct Internet Gateway routes.',
        'Added VPC Flow Logs shipping into CloudWatch Logs for east-west and ingress traffic visibility.',
      ],
      detailsAr: [
        'تقسيم نطاق /16 إلى شبكات فرعية عامة لموازنات الأحمال وشبكات خاصة للتطبيقات وقواعد البيانات.',
        'عزل جداول التوجيه الخاصة بحيث لا تحصل الموارد الخلفية على عناوين عامة.',
        'تفعيل VPC Flow Logs وإرسالها إلى CloudWatch لمراقبة حركة الشبكة.',
      ],
    },
    {
      id: 'ecs-containerized-app',
      titleEn: 'Containerized Application using Amazon ECS',
      titleAr: 'تطبيق حاويات عبر Amazon ECS',
      shortEn: 'Serverless Fargate container deployment running behind an Application Load Balancer with scoped IAM Task Roles.',
      shortAr: 'نشر حاويات Fargate بدون خوادم خلف موازن أحمال مع أدوار IAM محدودة الصلاحيات.',
      tech: ['Amazon ECS', 'AWS Fargate', 'Docker', 'Amazon ECR', 'IAM Task Roles'],
      image: './assets/images/proj-ecs-containers.jpg',
      githubUrl: 'https://github.com/your-username/sample-ecs-fargate-deployment',
      detailsEn: [
        'Packaged application workload into a minimal non-root Docker image stored in a scanned Amazon ECR repository.',
        'Deployed ECS Fargate tasks exclusively inside private subnets with CloudWatch container log drivers.',
        'Separated ECS Task Execution Role from the runtime IAM Task Role following least-privilege boundaries.',
      ],
      detailsAr: [
        'تغليف التطبيق في صورة Docker خفيفة غير جذرية داخل مستودع Amazon ECR مفحوص.',
        'تشغيل مهام Fargate حصرياً في الشبكات الخاصة مع إرسال السجلات إلى CloudWatch.',
        'فصل دور التنفيذ عن دور المهمة التشغيلي تطبيقاً لمبدأ أقل صلاحية.',
      ],
    },
    {
      id: 'alb-secure-deployment',
      titleEn: 'Load Balancer and Secure Application Deployment',
      titleAr: 'موازن الأحمال والنشر الآمن للتطبيقات',
      shortEn: 'HTTPS-first Application Load Balancer blueprint terminating TLS 1.3 and chaining Security Group access to backend targets.',
      shortAr: 'نموذج موازن أحمال يفرض HTTPS وTLS 1.3 ويربط مجموعات الأمان بالخوادم الخلفية.',
      tech: ['Elastic Load Balancing', 'AWS Route 53', 'ACM TLS', 'Security Groups', 'EC2'],
      svgScheme: 'alb',
      githubUrl: 'https://github.com/your-username/sample-alb-secure-deployment',
      detailsEn: [
        'Configured HTTP-to-HTTPS permanent 301 redirect listener on the Application Load Balancer.',
        'Restricted backend target Security Groups to accept traffic strictly from the ALB Security Group ID.',
        'Integrated Route 53 alias records and target health checks for zero-downtime rolling updates.',
      ],
      detailsAr: [
        'ضبط إعادة التوجيه الإلزامي من HTTP إلى HTTPS على موازن الأحمال.',
        'تقييد مجموعة أمان الأهداف الخلفية لاستقبال المرور من معرف مجموعة أمان ALB فقط.',
        'ربط سجلات Route 53 وفحوصات السلامة لضمان التحديث دون انقطاع.',
      ],
    },
    {
      id: 'iam-security-config',
      titleEn: 'AWS IAM Security Configuration',
      titleAr: 'تهيئة أمان AWS IAM',
      shortEn: 'Identity governance sample demonstrating role-based access, permission boundaries, MFA conditions, and policy validation.',
      shortAr: 'نموذج حوكمة هويات يوضح الأدوار المؤقتة وحدود الصلاحيات وشروط MFA.',
      tech: ['AWS IAM', 'IAM Policies', 'Least Privilege', 'MFA Conditions', 'STS'],
      svgScheme: 'iam',
      githubUrl: 'https://github.com/your-username/sample-aws-iam-hardening',
      detailsEn: [
        'Authored custom JSON IAM policies scoped to explicit resource ARNs and condition keys (aws:MultiFactorAuthPresent).',
        'Replaced static IAM user access keys with short-lived STS role assumption workflows.',
        'Documented permission boundaries to prevent privilege escalation across developer sandboxes.',
      ],
      detailsAr: [
        'كتابة سياسات IAM بصيغة JSON مقيدة بموارد محددة وشروط التحقق الثنائي MFA.',
        'استبدال مفاتيح الوصول الدائمة بأدوار STS مؤقتة.',
        'توثيق حدود الصلاحيات لمنع تصعيد الامتيازات في بيئات التطوير.',
      ],
    },
    {
      id: 'cloud-security-assessment',
      titleEn: 'Cloud Security Assessment',
      titleAr: 'تقييم الأمان السحابي',
      shortEn: 'Structured review checklist and remediation blueprint covering S3 exposure, IAM over-permissioning, and open ingress rules.',
      shortAr: 'قائمة فحص ومخطط معالجة تغطي أمان حاويات S3 وصلاحيات IAM ومنافذ الشبكة.',
      tech: ['Shared Responsibility', 'S3 Block Public Access', 'VPC Flow Logs', 'CloudTrail'],
      svgScheme: 'audit',
      githubUrl: 'https://github.com/your-username/sample-cloud-security-assessment',
      detailsEn: [
        'Mapped control ownership across Infrastructure, Identity, Data, and Logging under the Shared Responsibility Model.',
        'Identified common misconfigurations (0.0.0.0/0 SSH ports, unencrypted buckets, wildcard IAM actions) with remediation steps.',
        'Defined baseline CloudWatch metric filters for root account usage and unauthorized API calls.',
      ],
      detailsAr: [
        'تحديد مسؤوليات الضوابط الأمنية وفق نموذج المسؤولية المشتركة.',
        'رصد الأخطاء الشائعة مثل المنافذ المفتوحة والحاويات غير المشفرة وصلاحيات النجمة * مع خطوات المعالجة.',
        'تحديد فلاتر CloudWatch لمراقبة استخدام حساب الجذر ومحاولات API غير المصرح بها.',
      ],
    },
  ];

  var CERTS_DATA = [
    {
      title: 'AWS Certified Cloud Practitioner',
      code: 'CLF-C02',
      statusEn: 'Editable Placeholder · Target / In Progress',
      statusAr: 'عنصر نموذجي قابل للتعديل · مستهدف / قيد التحضير',
      focusEn: 'Core AWS services, cloud economics, billing, and Shared Responsibility fundamentals.',
      focusAr: 'الخدمات الأساسية لـ AWS، واقتصاديات السحابة، ومبادئ المسؤولية المشتركة.',
      credentialPlaceholder: 'Credential ID: [Add upon earning]',
    },
    {
      title: 'AWS Certified Solutions Architect – Associate',
      code: 'SAA-C03',
      statusEn: 'Editable Placeholder · Target / In Progress',
      statusAr: 'عنصر نموذجي قابل للتعديل · مستهدف / قيد التحضير',
      focusEn: 'Designing resilient, high-performing, secure, and cost-optimized multi-tier AWS architectures.',
      focusAr: 'تصميم معماريات AWS مرنة وآمنة وعالية الأداء ومحسّنة التكلفة.',
      credentialPlaceholder: 'Credential ID: [Add upon earning]',
    },
    {
      title: 'AWS Certified Security – Specialty',
      code: 'SCS-C02',
      statusEn: 'Editable Placeholder · Target / In Progress',
      statusAr: 'عنصر نموذجي قابل للتعديل · مستهدف / قيد التحضير',
      focusEn: 'Incident response, IAM governance, KMS cryptography, logging, and infrastructure security.',
      focusAr: 'الاستجابة للحوادث، وحوكمة IAM، والتشفير بـ KMS، وأمن البنية التحتية.',
      credentialPlaceholder: 'Credential ID: [Add upon earning]',
    },
  ];

  var currentSkillCat = 'all';
  var currentAwsCat = 'All';
  var activeProjectId = null;

  function buildProjectSvgScheme(scheme) {
    var labels = {
      alb: ['Route 53', 'ALB · TLS 1.3', 'Private Targets'],
      iam: ['STS Role', 'Policy Guardrail', 'Scoped ARN'],
      audit: ['VPC Flow Logs', 'CloudTrail', 'Security Audit'],
    };
    var items = labels[scheme] || ['VPC Tier', 'Security Control', 'Encrypted Store'];
    return (
      '<div class="project-thumb-fallback">' +
      '<svg viewBox="0 0 320 200" width="100%" height="100%" aria-hidden="true">' +
      '<rect x="12" y="14" width="296" height="172" rx="12" fill="none" stroke="rgba(59,130,246,0.35)" stroke-dasharray="5 4"/>' +
      '<rect x="26" y="72" width="76" height="56" rx="9" fill="rgba(59,130,246,0.16)" stroke="#3B82F6"/>' +
      '<rect x="122" y="72" width="76" height="56" rx="9" fill="rgba(34,211,238,0.14)" stroke="#22D3EE"/>' +
      '<rect x="218" y="72" width="76" height="56" rx="9" fill="rgba(16,185,129,0.14)" stroke="#10B981"/>' +
      '<line x1="102" y1="100" x2="122" y2="100" stroke="#22D3EE" stroke-width="2"/>' +
      '<line x1="198" y1="100" x2="218" y2="100" stroke="#10B981" stroke-width="2"/>' +
      '<text x="64" y="104" text-anchor="middle" fill="#F8FAFC" font-size="10" font-family="JetBrains Mono, monospace">' +
      items[0] +
      '</text>' +
      '<text x="160" y="104" text-anchor="middle" fill="#F8FAFC" font-size="9.5" font-family="JetBrains Mono, monospace">' +
      items[1] +
      '</text>' +
      '<text x="256" y="104" text-anchor="middle" fill="#F8FAFC" font-size="10" font-family="JetBrains Mono, monospace">' +
      items[2] +
      '</text>' +
      '</svg>' +
      '</div>'
    );
  }

  function renderSkills(category) {
    currentSkillCat = category || 'all';
    var grid = document.getElementById('skillsGrid');
    if (!grid) return;

    var lang = window.PortfolioI18n ? window.PortfolioI18n.getCurrentLanguage() : 'en';
    var filtered = window.PortfolioLogic.filterItemsByCategory(SKILLS_DATA, currentSkillCat);

    grid.innerHTML = filtered
      .map(function (skill) {
        var focusText = lang === 'ar' ? skill.focusAr : skill.focusEn;
        return (
          '<div class="col-md-6 col-lg-4">' +
          '<article class="skill-item-card h-100">' +
          '<div class="d-flex justify-content-between align-items-baseline gap-2">' +
          '<h3 class="h6 mb-0 fw-semibold">' +
          skill.name +
          '</h3>' +
          '<span class="font-mono small text-secondary">' +
          (lang === 'ar' ? 'قابل للتعديل' : 'Editable') +
          '</span>' +
          '</div>' +
          '<p class="small text-secondary mt-2 mb-0">' +
          focusText +
          '</p>' +
          '<div class="skill-bar-track" aria-hidden="true">' +
          '<div class="skill-bar-fill" style="--skill-fill:' +
          skill.barLevel +
          '%"></div>' +
          '</div>' +
          '</article>' +
          '</div>'
        );
      })
      .join('');

    var tabs = document.querySelectorAll('[data-skill-filter]');
    for (var i = 0; i < tabs.length; i += 1) {
      var active = tabs[i].getAttribute('data-skill-filter') === currentSkillCat;
      tabs[i].classList.toggle('is-active', active);
      tabs[i].setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  function renderAwsServices(category) {
    currentAwsCat = category || 'All';
    var grid = document.getElementById('awsServicesGrid');
    if (!grid) return;

    var lang = window.PortfolioI18n ? window.PortfolioI18n.getCurrentLanguage() : 'en';
    var filtered =
      currentAwsCat === 'All'
        ? AWS_SERVICES_DATA
        : AWS_SERVICES_DATA.filter(function (s) {
            return s.category === currentAwsCat;
          });

    grid.innerHTML = filtered
      .map(function (svc) {
        var desc = lang === 'ar' ? svc.descAr : svc.descEn;
        var useCase = lang === 'ar' ? svc.useAr : svc.useEn;
        return (
          '<div class="col-md-6 col-lg-4">' +
          '<article class="cloud-card tilt-card">' +
          '<div class="service-icon-box" aria-hidden="true"><i data-lucide="' +
          svc.icon +
          '"></i></div>' +
          '<div class="small fw-semibold mb-1" style="color: var(--accent-cyan);">' +
          svc.category +
          '</div>' +
          '<h3 class="h5 fw-bold mb-2">' +
          svc.name +
          '</h3>' +
          '<p class="small text-secondary mb-0">' +
          desc +
          '</p>' +
          '<div class="service-usecase">' +
          useCase +
          '</div>' +
          '</article>' +
          '</div>'
        );
      })
      .join('');

    var tabs = document.querySelectorAll('[data-aws-filter]');
    for (var i = 0; i < tabs.length; i += 1) {
      var active = tabs[i].getAttribute('data-aws-filter') === currentAwsCat;
      tabs[i].classList.toggle('is-active', active);
      tabs[i].setAttribute('aria-pressed', active ? 'true' : 'false');
    }

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function renderProjects() {
    var grid = document.getElementById('projectsGrid');
    if (!grid) return;

    var lang = window.PortfolioI18n ? window.PortfolioI18n.getCurrentLanguage() : 'en';
    var dict = window.PortfolioI18n ? window.PortfolioI18n.TRANSLATIONS[lang] : null;
    var viewLabel = dict ? dict.projViewDetails : 'View Details';
    var ghLabel = dict ? dict.projGitHub : 'GitHub Placeholder';
    var sampleBadgeText =
      lang === 'ar' ? 'مشروع نموذجي · قابل للتعديل' : 'Sample Architecture · Editable Template';

    grid.innerHTML = PROJECTS_DATA.map(function (proj) {
      var title = lang === 'ar' ? proj.titleAr : proj.titleEn;
      var desc = lang === 'ar' ? proj.shortAr : proj.shortEn;
      var mediaHtml = proj.image
        ? '<img src="' +
          proj.image +
          '" alt="' +
          title +
          '" class="project-thumb-img" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\';" />' +
          '<div class="project-thumb-fallback" style="display:none;"><span class="small text-secondary">' +
          title +
          '</span></div>'
        : buildProjectSvgScheme(proj.svgScheme);

      return (
        '<div class="col-md-6 col-lg-4">' +
        '<article class="cloud-card project-card tilt-card">' +
        '<div class="project-thumb-wrap">' +
        mediaHtml +
        '</div>' +
        '<div class="project-card-body">' +
        '<div class="project-meta-line">' +
        sampleBadgeText +
        '</div>' +
        '<h3 class="h5 fw-bold mb-2">' +
        title +
        '</h3>' +
        '<p class="small text-secondary mb-0">' +
        desc +
        '</p>' +
        '<div class="project-tech-line">' +
        proj.tech.join(' · ') +
        '</div>' +
        '<div class="project-card-actions">' +
        '<button type="button" class="btn-cloud-primary btn-sm flex-grow-1" data-project-open="' +
        proj.id +
        '">' +
        viewLabel +
        '</button>' +
        '<a href="' +
        proj.githubUrl +
        '" target="_blank" rel="noopener noreferrer" class="btn-cloud-secondary btn-sm" aria-label="' +
        title +
        ' ' +
        ghLabel +
        '">' +
        '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>' +
        '</a>' +
        '</div>' +
        '</div>' +
        '</article>' +
        '</div>'
      );
    }).join('');

    var openBtns = document.querySelectorAll('[data-project-open]');
    for (var i = 0; i < openBtns.length; i += 1) {
      openBtns[i].addEventListener('click', function () {
        var pid = this.getAttribute('data-project-open');
        openProjectModal(pid);
      });
    }

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function openProjectModal(projectId) {
    var project = null;
    for (var i = 0; i < PROJECTS_DATA.length; i += 1) {
      if (PROJECTS_DATA[i].id === projectId) {
        project = PROJECTS_DATA[i];
        break;
      }
    }
    if (!project) return;

    activeProjectId = projectId;
    var lang = window.PortfolioI18n ? window.PortfolioI18n.getCurrentLanguage() : 'en';
    var modalEl = document.getElementById('projectDetailsModal');
    if (!modalEl) return;

    document.getElementById('projectModalTitle').textContent =
      lang === 'ar' ? project.titleAr : project.titleEn;
    document.getElementById('projectModalNotice').textContent =
      lang === 'ar'
        ? 'ملاحظة: هذا مشروع نموذجي إرشادي قابل للتعديل، استبدله بتفاصيل ورابط مشروعك الفعلي عند الإضافة.'
        : 'Editable Sample Notice: This entry is a customizable architecture template. Replace with your own completed project repository and outcomes.';
    document.getElementById('projectModalDesc').textContent =
      lang === 'ar' ? project.shortAr : project.shortEn;
    document.getElementById('projectModalTech').textContent = project.tech.join(' · ');

    var points = lang === 'ar' ? project.detailsAr : project.detailsEn;
    var listEl = document.getElementById('projectModalPoints');
    listEl.innerHTML = points
      .map(function (pt) {
        return '<li class="mb-2">' + pt + '</li>';
      })
      .join('');

    var ghBtn = document.getElementById('projectModalGithub');
    if (ghBtn) {
      ghBtn.setAttribute('href', project.githubUrl);
    }

    if (window.bootstrap && window.bootstrap.Modal) {
      var bsModal = window.bootstrap.Modal.getOrCreateInstance(modalEl);
      bsModal.show();
    }
  }

  function renderCertifications() {
    var grid = document.getElementById('certificationsGrid');
    if (!grid) return;
    var lang = window.PortfolioI18n ? window.PortfolioI18n.getCurrentLanguage() : 'en';

    grid.innerHTML = CERTS_DATA.map(function (cert) {
      var status = lang === 'ar' ? cert.statusAr : cert.statusEn;
      var focus = lang === 'ar' ? cert.focusAr : cert.focusEn;
      return (
        '<div class="col-md-4">' +
        '<article class="cloud-card cert-card">' +
        '<div>' +
        '<div class="d-flex justify-content-between align-items-center mb-3">' +
        '<span class="font-mono small fw-semibold" style="color: var(--accent-cyan);">' +
        cert.code +
        '</span>' +
        '<i data-lucide="award" style="width:20px;height:20px;color:var(--accent-green);"></i>' +
        '</div>' +
        '<h3 class="h5 fw-bold mb-2">' +
        cert.title +
        '</h3>' +
        '<p class="small fw-semibold mb-2" style="color: var(--accent-amber);">' +
        status +
        '</p>' +
        '<p class="small text-secondary mb-3">' +
        focus +
        '</p>' +
        '</div>' +
        '<div class="pt-3 border-top border-secondary-subtle small font-mono text-secondary">' +
        cert.credentialPlaceholder +
        '</div>' +
        '</article>' +
        '</div>'
      );
    }).join('');

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function downloadCvPlaceholder() {
    var content = [
      'AWS CLOUD ENGINEER | CLOUD SECURITY SPECIALIST (EDITABLE CV TEMPLATE)',
      '====================================================================',
      '',
      'Replace this generated placeholder by placing your real resume PDF',
      'inside assets/files/Your_CV.pdf and updating the link in index.html',
      'and assets/js/interactions.js.',
      '',
      'SUMMARY',
      '-------',
      'Cloud engineer focused on AWS infrastructure design, VPC segmentation,',
      'IAM least-privilege governance, container orchestration, and monitoring.',
      '',
      'CORE TECHNICAL AREAS',
      '--------------------',
      '- Cloud: Amazon EC2, S3, VPC, IAM, ECS, ELB, RDS, CloudWatch, Route 53',
      '- Security: IAM Policies, Security Groups, NACLs, KMS Encryption, CloudTrail',
      '- Engineering: Linux, Networking, Docker, Git & GitHub, HTML/CSS/JS, SQL',
    ].join('\n');

    var blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'CV_Template_AWS_Cloud_Engineer.txt';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    window.setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  function initContactForm() {
    var form = document.getElementById('contactForm');
    if (!form) return;

    var nameInput = document.getElementById('contactName');
    var emailInput = document.getElementById('contactEmail');
    var subjectInput = document.getElementById('contactSubject');
    var messageInput = document.getElementById('contactMessage');
    var resultBox = document.getElementById('contactResultBox');
    var mailtoLaunch = document.getElementById('contactMailtoLaunch');
    var copyDraftBtn = document.getElementById('contactCopyDraftBtn');

    var lastDraftText = '';

    function setError(inputEl, errId, msg) {
      var errEl = document.getElementById(errId);
      if (inputEl) {
        inputEl.classList.toggle('is-invalid', Boolean(msg));
        inputEl.setAttribute('aria-invalid', msg ? 'true' : 'false');
      }
      if (errEl) {
        errEl.textContent = msg || '';
      }
    }

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var lang = window.PortfolioI18n ? window.PortfolioI18n.getCurrentLanguage() : 'en';

      var fields = {
        name: nameInput ? nameInput.value : '',
        email: emailInput ? emailInput.value : '',
        subject: subjectInput ? subjectInput.value : '',
        message: messageInput ? messageInput.value : '',
      };

      var validation = window.PortfolioLogic.validateContactForm(fields);

      var errorLabels = {
        name_required:
          lang === 'ar' ? 'يرجى إدخال اسم لا يقل عن حرفين.' : 'Please enter your name (at least 2 characters).',
        email_invalid:
          lang === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid email address.',
        subject_required:
          lang === 'ar' ? 'يرجى كتابة موضوع واضح.' : 'Please enter a subject (at least 3 characters).',
        message_too_short:
          lang === 'ar'
            ? 'يرجى كتابة رسالة لا تقل عن 10 أحرف.'
            : 'Please write a message of at least 10 characters.',
      };

      setError(nameInput, 'contactNameError', errorLabels[validation.errors.name] || '');
      setError(emailInput, 'contactEmailError', errorLabels[validation.errors.email] || '');
      setError(subjectInput, 'contactSubjectError', errorLabels[validation.errors.subject] || '');
      setError(messageInput, 'contactMessageError', errorLabels[validation.errors.message] || '');

      if (!validation.valid) {
        if (resultBox) resultBox.hidden = true;
        return;
      }

      var mailtoUrl = window.PortfolioLogic.buildMailtoUrl(CONTACT_CONFIG.recipientEmail, fields);
      lastDraftText =
        'To: ' +
        CONTACT_CONFIG.recipientEmail +
        '\nSubject: ' +
        fields.subject.trim() +
        '\nFrom: ' +
        fields.name.trim() +
        ' (' +
        fields.email.trim() +
        ')\n\n' +
        fields.message.trim();

      if (mailtoLaunch) {
        mailtoLaunch.setAttribute('href', mailtoUrl);
      }
      if (resultBox) {
        resultBox.hidden = false;
      }
    });

    if (copyDraftBtn) {
      copyDraftBtn.addEventListener('click', function () {
        if (!lastDraftText) return;
        var lang = window.PortfolioI18n ? window.PortfolioI18n.getCurrentLanguage() : 'en';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(lastDraftText).then(function () {
            copyDraftBtn.textContent = lang === 'ar' ? 'تم النسخ!' : 'Copied Draft!';
            window.setTimeout(function () {
              copyDraftBtn.textContent = lang === 'ar' ? 'نسخ نص الرسالة' : 'Copy Message Draft';
            }, 1800);
          });
        }
      });
    }
  }

  function initNavigationAndScrollTracking() {
    var menuToggle = document.getElementById('mobileMenuToggle');
    var mobileDrawer = document.getElementById('mobileDrawer');
    var mobileLinks = document.querySelectorAll('.mobile-nav-link');

    if (menuToggle && mobileDrawer) {
      var closeDrawer = function () {
        mobileDrawer.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      };

      menuToggle.addEventListener('click', function (ev) {
        ev.stopPropagation();
        var isOpen = mobileDrawer.classList.toggle('is-open');
        menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });

      for (var i = 0; i < mobileLinks.length; i += 1) {
        mobileLinks[i].addEventListener('click', closeDrawer);
      }

      document.addEventListener('click', function (ev) {
        if (
          mobileDrawer.classList.contains('is-open') &&
          !mobileDrawer.contains(ev.target) &&
          !menuToggle.contains(ev.target)
        ) {
          closeDrawer();
        }
      });

      document.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
          closeDrawer();
          menuToggle.focus();
        }
      });

      if (typeof window.matchMedia === 'function') {
        var desktopMq = window.matchMedia('(min-width: 1200px)');
        var handleDesktopMq = function (ev) {
          if (ev.matches && mobileDrawer.classList.contains('is-open')) {
            closeDrawer();
          }
        };
        if (typeof desktopMq.addEventListener === 'function') {
          desktopMq.addEventListener('change', handleDesktopMq);
        } else if (typeof desktopMq.addListener === 'function') {
          desktopMq.addListener(handleDesktopMq);
        }
      }
    }

    var backTopBtn = document.getElementById('backToTopBtn');
    if (backTopBtn) {
      backTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Active section indicator via IntersectionObserver
    var sections = document.querySelectorAll('main section[id]');
    var navLinks = document.querySelectorAll('.nav-link-item, .mobile-nav-link');

    if (typeof IntersectionObserver !== 'undefined' && sections.length > 0) {
      var navObserver = new IntersectionObserver(
        function (entries) {
          for (var i = 0; i < entries.length; i += 1) {
            if (entries[i].isIntersecting) {
              var id = entries[i].target.getAttribute('id');
              var hasMatch = false;
              for (var k = 0; k < navLinks.length; k += 1) {
                if (navLinks[k].getAttribute('href') === '#' + id) {
                  hasMatch = true;
                  break;
                }
              }
              if (!hasMatch) continue;
              for (var j = 0; j < navLinks.length; j += 1) {
                var href = navLinks[j].getAttribute('href');
                navLinks[j].classList.toggle('is-active', href === '#' + id);
              }
            }
          }
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );

      for (var s = 0; s < sections.length; s += 1) {
        navObserver.observe(sections[s]);
      }
    }
  }

  function initInteractions() {
    // Skills filter tabs
    var skillTabs = document.querySelectorAll('[data-skill-filter]');
    for (var i = 0; i < skillTabs.length; i += 1) {
      skillTabs[i].addEventListener('click', function () {
        renderSkills(this.getAttribute('data-skill-filter') || 'all');
      });
    }

    // AWS service filter tabs
    var awsTabs = document.querySelectorAll('[data-aws-filter]');
    for (var j = 0; j < awsTabs.length; j += 1) {
      awsTabs[j].addEventListener('click', function () {
        renderAwsServices(this.getAttribute('data-aws-filter') || 'All');
      });
    }

    // CV Download triggers
    var cvTriggers = document.querySelectorAll('[data-cv-download]');
    for (var c = 0; c < cvTriggers.length; c += 1) {
      cvTriggers[c].addEventListener('click', function (ev) {
        ev.preventDefault();
        downloadCvPlaceholder();
      });
    }

    renderSkills(currentSkillCat);
    renderAwsServices(currentAwsCat);
    renderProjects();
    renderCertifications();
    initContactForm();
    initNavigationAndScrollTracking();

    window.addEventListener('portfolio:language-changed', function () {
      renderSkills(currentSkillCat);
      renderAwsServices(currentAwsCat);
      renderProjects();
      renderCertifications();
      if (activeProjectId) {
        var modalEl = document.getElementById('projectDetailsModal');
        if (modalEl && modalEl.classList.contains('show')) {
          openProjectModal(activeProjectId);
        }
      }
    });
  }

  window.PortfolioInteractions = {
    initInteractions: initInteractions,
    renderSkills: renderSkills,
    renderAwsServices: renderAwsServices,
    openProjectModal: openProjectModal,
  };
})();

/**
 * Interactive AWS Cloud Architecture Lab
 * Displays 9 interconnected infrastructure & security components with live inspection.
 */
(function () {
  'use strict';

  var ARCH_NODES = [
    {
      id: 'internet-users',
      layer: 'edge',
      flowGroups: ['all', 'traffic'],
      icon: 'globe',
      title: { en: 'Internet Users', ar: 'مستخدمو الإنترنت' },
      tier: { en: 'External Edge · HTTPS / TLS 1.3', ar: 'الحافة الخارجية · HTTPS / TLS 1.3' },
      summary: {
        en: 'End-user clients initiating encrypted HTTPS requests toward the public cloud edge.',
        ar: 'عملاء المستخدمين الذين يرسلون طلبات HTTPS مشفرة نحو حافة السحابة العامة.',
      },
      security: {
        en: 'All plain HTTP traffic is redirected to TLS 1.3; zero direct access to private backend subnets.',
        ar: 'يتم توجيه جميع اتصالات HTTP إلى TLS 1.3 مع منع الوصول المباشر للشبكات الخاصة.',
      },
      flow: {
        en: 'DNS lookup via AWS Route 53 -> Application Load Balancer over ports 443.',
        ar: 'استعلام DNS عبر AWS Route 53 ثم التوجيه إلى موازن الأحمال عبر المنفذ 443.',
      },
    },
    {
      id: 'route-53',
      layer: 'edge',
      flowGroups: ['all', 'traffic'],
      icon: 'compass',
      title: { en: 'AWS Route 53', ar: 'AWS Route 53' },
      tier: { en: 'Edge DNS & Health Routing', ar: 'نظام أسماء النطاقات وفحص الحالة' },
      summary: {
        en: 'Authoritative cloud DNS resolving the application domain to healthy Application Load Balancer endpoints.',
        ar: 'خدمة DNS سحابية توجه النطاق إلى نقاط نهاية موازن الأحمال السليمة.',
      },
      security: {
        en: 'DNSSEC signing support and automated health checks prevent routing traffic to degraded availability zones.',
        ar: 'دعم توقيع DNSSEC وفحوصات الحالة التلقائية لمنع توجيه المرور للمناطق المتعطلة.',
      },
      flow: {
        en: 'Resolves domain alias records directly to the internet-facing ALB in the Public Subnet.',
        ar: 'يحول سجلات النطاق مباشرة إلى موازن الأحمال في الشبكة العامة.',
      },
    },
    {
      id: 'public-subnet',
      layer: 'public',
      flowGroups: ['all', 'traffic', 'security'],
      icon: 'network',
      title: { en: 'Public Subnet', ar: 'الشبكة الفرعية العامة (Public Subnet)' },
      tier: { en: 'VPC Perimeter Tier · Multi-AZ', ar: 'طبقة محيط الشبكة · متعددة المناطق' },
      summary: {
        en: 'Hosts strictly ingress-facing networking resources (Application Load Balancer and NAT Gateway) with an Internet Gateway route.',
        ar: 'تستضيف موارد الدخول فقط مثل موازن الأحمال وبوابة NAT مع مسار نحو بوابة الإنترنت.',
      },
      security: {
        en: 'No application containers or databases are placed here; Network ACLs restrict inbound ports.',
        ar: 'لا توضع هنا حاويات التطبيق أو قواعد البيانات، وتتحكم قوائم NACL بالمنافذ الواردة.',
      },
      flow: {
        en: 'Receives external HTTPS requests and proxies vetted traffic into the Private Subnet.',
        ar: 'تستقبل طلبات HTTPS الخارجية وتمرر المرور المصرح به نحو الشبكة الخاصة.',
      },
    },
    {
      id: 'alb',
      layer: 'public',
      flowGroups: ['all', 'traffic', 'security'],
      icon: 'git-fork',
      title: { en: 'Application Load Balancer', ar: 'موازن الأحمال (ALB)' },
      tier: { en: 'Public Subnet · Layer 7 Routing', ar: 'الشبكة العامة · توجيه الطبقة السابعة' },
      summary: {
        en: 'Terminates TLS certificates (ACM), performs path-based HTTP routing, and distributes load across ECS tasks.',
        ar: 'ينهي شهادات TLS ويوجه الطلبات حسب المسار ويوزع الأحمال على مهام ECS.',
      },
      security: {
        en: 'ALB Security Group allows inbound 443 from 0.0.0.0/0 and outbound only to the ECS Security Group.',
        ar: 'تسمح مجموعة أمان ALB بالمنفذ 443 الوارد وبالخروج فقط نحو مجموعة أمان حاويات ECS.',
      },
      flow: {
        en: 'Route 53 -> ALB (Public Subnet) -> Amazon ECS tasks (Private Subnet).',
        ar: 'من Route 53 إلى موازن الأحمال ثم إلى مهام Amazon ECS في الشبكة الخاصة.',
      },
    },
    {
      id: 'private-subnet',
      layer: 'private',
      flowGroups: ['all', 'security'],
      icon: 'shield',
      title: { en: 'Private Subnet', ar: 'الشبكة الفرعية الخاصة (Private Subnet)' },
      tier: { en: 'Isolated Workload & Data Tier', ar: 'طبقة التشغيل والبيانات المعزولة' },
      summary: {
        en: 'Isolated VPC network tier with no direct Internet Gateway route, protecting compute and database workloads.',
        ar: 'طبقة شبكة معزولة داخل VPC بدون مسار مباشر للإنترنت لحماية الحاويات وقواعد البيانات.',
      },
      security: {
        en: 'Inbound traffic is accepted exclusively from the ALB Security Group; outbound package updates route via NAT.',
        ar: 'يُقبل المرور الوارد حصرياً من مجموعة أمان موازن الأحمال مع عزل كامل عن الإنترنت العام.',
      },
      flow: {
        en: 'Encloses Amazon ECS compute tasks and Amazon RDS database instances.',
        ar: 'تحتضن مهام حوسبة Amazon ECS وخوادم قواعد البيانات Amazon RDS.',
      },
    },
    {
      id: 'ecs',
      layer: 'private',
      flowGroups: ['all', 'traffic'],
      icon: 'box',
      title: { en: 'Amazon ECS', ar: 'Amazon ECS' },
      tier: { en: 'Private Subnet · Container Compute', ar: 'الشبكة الخاصة · حوسبة الحاويات' },
      summary: {
        en: 'Runs stateless containerized microservices on AWS Fargate with automatic scaling and immutable task definitions.',
        ar: 'يشغل الخدمات المصغرة داخل حاويات معزولة على AWS Fargate مع توسع تلقائي.',
      },
      security: {
        en: 'Each task runs with a dedicated least-privilege IAM Task Role and read-only root filesystem.',
        ar: 'تعمل كل مهمة بدور IAM مخصص بأقل صلاحيات ونظام ملفات محمي.',
      },
      flow: {
        en: 'Receives requests from ALB, queries Amazon RDS, and writes encrypted artifacts to Secure Storage.',
        ar: 'تستقبل الطلبات من ALB وتستعلم من Amazon RDS وتخزن الملفات المشفرة في التخزين الآمن.',
      },
    },
    {
      id: 'rds',
      layer: 'private',
      flowGroups: ['all', 'traffic', 'security'],
      icon: 'database',
      title: { en: 'Amazon RDS', ar: 'Amazon RDS' },
      tier: { en: 'Private Subnet · Managed Relational DB', ar: 'الشبكة الخاصة · قاعدة بيانات مُدارة' },
      summary: {
        en: 'Multi-AZ managed relational database storing transactional application state with automated encrypted backups.',
        ar: 'قاعدة بيانات علائقية مُدارة متعددة المناطق مع نسخ احتياطية مشفرة تلقائياً.',
      },
      security: {
        en: 'PubliclyAccessible disabled; Security Group accepts database port traffic only from the ECS Security Group.',
        ar: 'الوصول العام معطل بالكامل، ومجموعة الأمان تقبل الاتصال فقط من مجموعة أمان ECS.',
      },
      flow: {
        en: 'Serves parameterized queries exclusively from authenticated Amazon ECS tasks.',
        ar: 'تخدم استعلامات البيانات حصرياً من مهام Amazon ECS المصرح لها.',
      },
    },
    {
      id: 'secure-storage',
      layer: 'storage',
      flowGroups: ['all', 'security'],
      icon: 'lock',
      title: { en: 'Secure Storage', ar: 'التخزين الآمن (Amazon S3 + KMS)' },
      tier: { en: 'Encrypted Object Storage & Audit Logs', ar: 'تخزين الكائنات المشفر وسجلات التدقيق' },
      summary: {
        en: 'Amazon S3 buckets with Block Public Access enabled, server-side KMS encryption, and VPC Gateway Endpoint routing.',
        ar: 'حاويات Amazon S3 مع تفعيل حظر الوصول العام والتشفير عبر KMS ونقطة نهاية VPC.',
      },
      security: {
        en: 'Enforces bucket policies denying unencrypted uploads (non-TLS) and restricts access to IAM Task Roles.',
        ar: 'تفرض سياسات تمنع الرفع غير المشفر وتقصر الوصول على أدوار IAM المعتمدة.',
      },
      flow: {
        en: 'ECS connects privately via VPC Gateway Endpoint without traversing the public internet.',
        ar: 'يتصل ECS بالتخزين عبر نقطة نهاية داخلية داخل VPC دون المرور بالإنترنت العام.',
      },
    },
    {
      id: 'security-groups',
      layer: 'security',
      flowGroups: ['all', 'security'],
      icon: 'shield-check',
      title: { en: 'Security Groups', ar: 'مجموعات الأمان (Security Groups)' },
      tier: { en: 'Stateful Instance & ENI Firewalls', ar: 'جدران حماية ذكية على مستوى الموارد' },
      summary: {
        en: 'Stateful virtual firewalls chaining least-privilege rules across ALB -> ECS -> RDS tiers.',
        ar: 'جدران حماية متسلسلة تطبق مبدأ أقل امتياز بين طبقات ALB ثم ECS ثم RDS.',
      },
      security: {
        en: 'Chained Security Group references replace broad CIDR allowlists, limiting lateral movement.',
        ar: 'ربط مجموعات الأمان ببعضها يمنع الحركات الجانبية ويحد من سطح الهجوم.',
      },
      flow: {
        en: 'SG-ALB (443) -> SG-ECS (App Port) -> SG-RDS (DB Port).',
        ar: 'SG-ALB (443) -> SG-ECS (منفذ التطبيق) -> SG-RDS (منفذ قاعدة البيانات).',
      },
    },
  ];

  var selectedNodeId = 'alb';
  var activeFilter = 'all';

  function renderInspector(nodeId) {
    var lang = window.PortfolioI18n ? window.PortfolioI18n.getCurrentLanguage() : 'en';
    var node = window.PortfolioLogic
      ? window.PortfolioLogic.getArchitectureNodeById(ARCH_NODES, nodeId)
      : ARCH_NODES[0];
    if (!node) return;

    selectedNodeId = node.id;

    var titleEl = document.getElementById('archInspectorNodeTitle');
    var tierEl = document.getElementById('archInspectorNodeTier');
    var summaryEl = document.getElementById('archInspectorSummary');
    var securityEl = document.getElementById('archInspectorSecurity');
    var flowEl = document.getElementById('archInspectorFlow');

    if (titleEl) titleEl.textContent = node.title[lang] || node.title.en;
    if (tierEl) tierEl.textContent = node.tier[lang] || node.tier.en;
    if (summaryEl) summaryEl.textContent = node.summary[lang] || node.summary.en;
    if (securityEl) securityEl.textContent = node.security[lang] || node.security.en;
    if (flowEl) flowEl.textContent = node.flow[lang] || node.flow.en;

    var btns = document.querySelectorAll('.arch-node-btn');
    for (var i = 0; i < btns.length; i += 1) {
      var btn = btns[i];
      var id = btn.getAttribute('data-arch-id');
      var isSel = id === selectedNodeId;
      btn.classList.toggle('is-selected', isSel);
      btn.setAttribute('aria-pressed', isSel ? 'true' : 'false');
    }
  }

  function applyArchFilter(filterKey) {
    activeFilter = filterKey || 'all';
    var btns = document.querySelectorAll('.arch-node-btn');
    for (var i = 0; i < btns.length; i += 1) {
      var id = btns[i].getAttribute('data-arch-id');
      var node = window.PortfolioLogic
        ? window.PortfolioLogic.getArchitectureNodeById(ARCH_NODES, id)
        : null;
      var matches =
        activeFilter === 'all' || (node && node.flowGroups.indexOf(activeFilter) !== -1);
      btns[i].classList.toggle('is-dimmed', !matches);
    }

    var filterBtns = document.querySelectorAll('[data-arch-filter]');
    for (var j = 0; j < filterBtns.length; j += 1) {
      var isActive = filterBtns[j].getAttribute('data-arch-filter') === activeFilter;
      filterBtns[j].classList.toggle('is-active', isActive);
      filterBtns[j].setAttribute('aria-pressed', isActive ? 'true' : 'false');
    }
  }

  function initArchitectureLab() {
    var nodeButtons = document.querySelectorAll('.arch-node-btn');
    for (var i = 0; i < nodeButtons.length; i += 1) {
      nodeButtons[i].addEventListener('click', function () {
        var id = this.getAttribute('data-arch-id');
        if (id) renderInspector(id);
      });
    }

    var filterBtns = document.querySelectorAll('[data-arch-filter]');
    for (var j = 0; j < filterBtns.length; j += 1) {
      filterBtns[j].addEventListener('click', function () {
        var f = this.getAttribute('data-arch-filter') || 'all';
        applyArchFilter(f);
      });
    }

    window.addEventListener('portfolio:language-changed', function () {
      renderInspector(selectedNodeId);
    });

    renderInspector(selectedNodeId);
    applyArchFilter('all');
  }

  window.PortfolioArchitecture = {
    ARCH_NODES: ARCH_NODES,
    initArchitectureLab: initArchitectureLab,
    renderInspector: renderInspector,
  };
})();


"use client";

import { useState } from "react";

const navigation = [
  { id: "home", label: "الرئيسية", icon: "grid" },
  { id: "chat", label: "المحادثة الذكية", icon: "message" },
  { id: "agents", label: "فريق الوكلاء", icon: "users" },
  { id: "projects", label: "المشاريع", icon: "layers" },
  { id: "files", label: "الملفات والمعرفة", icon: "folder" },
  { id: "media", label: "استوديو الوسائط", icon: "image" },
  { id: "automation", label: "الأتمتة والمهام", icon: "workflow" },
];

const tools = [
  { label: "البحث على الإنترنت", icon: "globe", status: "قيد التجهيز" },
  { label: "مهندس البرمجة", icon: "code", status: "قيد التجهيز" },
  { label: "تحليل الملفات", icon: "file", status: "قيد التجهيز" },
  { label: "الصوت والفيديو", icon: "video", status: "قيد التجهيز" },
];

const iconPaths: Record<string, string> = {
  grid: "M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M3 14h7v7H3z",
  message: "M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-5.5a9 9 0 0 1-.9-4A8.5 8.5 0 0 1 12.5 3h.5a8.5 8.5 0 0 1 8 8z",
  users: "M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M20 8v6 M23 11h-6",
  layers: "m12 2 9 5-9 5-9-5 9-5z M3 12l9 5 9-5 M3 17l9 5 9-5",
  folder: "M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
  image: "M3 3h18v18H3z M8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3 M21 15l-5-5L5 21",
  workflow: "M6 3v12 M18 9v12 M6 9h12 M6 15h12 M3 3h6 M15 9h6 M3 21h6 M15 21h6",
  globe: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M2 12h20 M12 2a15 15 0 0 1 0 20 M12 2a15 15 0 0 0 0 20",
  code: "m8 17-5-5 5-5 M16 7l5 5-5 5 M14 4l-4 16",
  file: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M8 13h8 M8 17h8",
  video: "M15 10l5-3v10l-5-3 M3 6h12v12H3z",
  settings: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.7 2.9-.2-.1a1.7 1.7 0 0 0-1.8.3l-.1.1h-3.4l-.1-.2a1.7 1.7 0 0 0-1.5-1l-.2.1-3-1.7.1-.2a1.7 1.7 0 0 0-.3-1.8l-.1-.1v-3.4l.2-.1a1.7 1.7 0 0 0 1-1.5l-.1-.2 1.7-3 .2.1a1.7 1.7 0 0 0 1.8-.3l.1-.1h3.4l.1.2a1.7 1.7 0 0 0 1.5 1l.2-.1 3 1.7-.1.2a1.7 1.7 0 0 0 .3 1.8l.1.1z",
  plus: "M12 5v14 M5 12h14",
  arrow: "M7 17 17 7 M7 7h10v10",
  chevron: "m9 18 6-6-6-6",
  spark: "m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z M19 14l1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14z",
  shield: "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z M9 12l2 2 4-4",
};

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={iconPaths[name] ?? iconPaths.spark} />
    </svg>
  );
}

type DashboardProps = {
  email: string;
  workspaceName: string;
  workspaceSlug: string;
};

export default function Home({ email, workspaceName, workspaceSlug }: DashboardProps) {
  const [active, setActive] = useState("home");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const activeItem = navigation.find((item) => item.id === active);
  const isHome = active === "home";

  return (
    <main className="ra-root" dir="rtl">
      <aside className={`ra-sidebar ${sidebarOpen ? "ra-sidebar-open" : ""}`}>
        <div className="ra-brand">
          <div className="ra-brand-mark"><Icon name="spark" size={25} /></div>
          <div>
            <div className="ra-brand-name">رفيق<span>.</span></div>
            <div className="ra-brand-caption">INTELLIGENCE PLATFORM</div>
          </div>
          <button className="ra-close-sidebar" onClick={() => setSidebarOpen(false)} aria-label="إغلاق القائمة">×</button>
        </div>

        <button className="ra-workspace">
          <div className="ra-workspace-avatar">R</div>
          <div className="ra-workspace-info">
            <strong>مساحة العمل الشخصية</strong>
            <span>الخطة المحلية</span>
          </div>
          <span className="ra-workspace-dots">•••</span>
        </button>

        <div className="ra-nav-label">مساحة العمل</div>
        <nav className="ra-nav">
          {navigation.map((item) => (
            <button
              key={item.id}
              onClick={() => { setActive(item.id); setSidebarOpen(false); }}
              className={`ra-nav-item ${active === item.id ? "active" : ""}`}
            >
              <Icon name={item.icon} size={18} />
              <span>{item.label}</span>
              {item.id === "agents" && <span className="ra-nav-count">5</span>}
            </button>
          ))}
        </nav>

        <div className="ra-nav-label ra-tools-label">الأدوات الذكية</div>
        <div className="ra-nav">
          {tools.map((tool) => (
            <button key={tool.label} className="ra-nav-item ra-tool-item" onClick={() => setActive("tools")}>
              <Icon name={tool.icon} size={18} />
              <span>{tool.label}</span>
              <span className="ra-tool-dot" />
            </button>
          ))}
        </div>

        <div className="ra-sidebar-bottom">
          <div className="ra-system-card">
            <div className="ra-system-heading">
              <span className="ra-system-light" />
              <strong>حالة النظام</strong>
              <span className="ra-system-label">محلي</span>
            </div>
            <p>النواة الأساسية قيد التأسيس. لم يتم ربط مزوّد ذكاء اصطناعي بعد.</p>
            <div className="ra-progress"><span /></div>
            <div className="ra-progress-caption"><span>تأسيس المنصة</span><span>المرحلة 01</span></div>
          </div>
          <button className={`ra-nav-item ${active === "settings" ? "active" : ""}`} onClick={() => setActive("settings")}>
            <Icon name="settings" size={18} /><span>الإعدادات</span>
          </button>
          <div className="ra-profile">
            <div className="ra-profile-avatar">ع</div>
            <div className="ra-profile-info"><strong>المستخدم</strong><span>مسؤول النظام</span></div>
            <span className="ra-profile-menu">•••</span>
          </div>
        </div>
      </aside>

      {sidebarOpen && <button className="ra-overlay" onClick={() => setSidebarOpen(false)} aria-label="إغلاق القائمة" />}

      <section className="ra-main">
        <header className="ra-topbar">
          <div className="ra-topbar-right">
            <button className="ra-menu-button" onClick={() => setSidebarOpen(true)} aria-label="فتح القائمة">☰</button>
            <div className="ra-breadcrumb">رفيق <span>/</span> {activeItem?.label ?? (active === "settings" ? "الإعدادات" : "الأدوات")}</div>
          </div>
          <div
            className="ra-account-context"
            title={workspaceSlug}
            style={{ display: "flex", flexDirection: "column", justifyContent: "center", marginInlineEnd: "16px", fontSize: "12px", gap: "3px" }}
          >
            <strong>{workspaceName}</strong>
            <span style={{ color: "#94a3b8" }}>{email}</span>
          </div>
          <div className="ra-topbar-left">
            <div className="ra-top-status"><span /> النواة المحلية جاهزة للتهيئة</div>
            <button className="ra-icon-button" aria-label="الإشعارات"><span className="ra-notification-dot" />♧</button>
            <div className="ra-top-avatar">ع</div>
          </div>
        </header>

        <div className="ra-content">
          {isHome ? (
            <>
              <section className="ra-welcome">
                <div>
                  <div className="ra-eyebrow"><span className="ra-eyebrow-line" /> مركز القيادة الذكي</div>
                  <h1>أهلاً بك في <span>رفيق</span></h1>
                  <p>مساحة واحدة تجمع الذكاء، الأدوات، والمشاريع. أنت تحدد الهدف، ورفيق يساعدك على الوصول إليه.</p>
                </div>
                <div className="ra-welcome-art">
                  <div className="ra-orbit ra-orbit-one" />
                  <div className="ra-orbit ra-orbit-two" />
                  <div className="ra-orbit-core"><Icon name="spark" size={34} /></div>
                  <span className="ra-orbit-point point-one" />
                  <span className="ra-orbit-point point-two" />
                  <span className="ra-orbit-point point-three" />
                </div>
              </section>

              <section className="ra-metrics">
                <article className="ra-metric-card">
                  <div className="ra-metric-top"><span>الوكلاء المتخصصون</span><div className="ra-metric-icon purple"><Icon name="users" /></div></div>
                  <div className="ra-metric-value">05 <small>مخطط لها</small></div>
                  <div className="ra-metric-foot">سيتم تفعيلها تدريجياً</div>
                </article>
                <article className="ra-metric-card">
                  <div className="ra-metric-top"><span>مزودو الذكاء الاصطناعي</span><div className="ra-metric-icon blue"><Icon name="network" /></div></div>
                  <div className="ra-metric-value">00 <small>متصل</small></div>
                  <div className="ra-metric-foot">بانتظار إعداد أول مزوّد</div>
                </article>
                <article className="ra-metric-card">
                  <div className="ra-metric-top"><span>المهام النشطة</span><div className="ra-metric-icon green"><Icon name="workflow" /></div></div>
                  <div className="ra-metric-value">00 <small>مهمة</small></div>
                  <div className="ra-metric-foot">لا توجد مهام قيد التنفيذ</div>
                </article>
                <article className="ra-metric-card">
                  <div className="ra-metric-top"><span>الذاكرة الدائمة</span><div className="ra-metric-icon orange"><Icon name="layers" /></div></div>
                  <div className="ra-metric-value">غير مفعّلة</div>
                  <div className="ra-metric-foot">قاعدة البيانات متصلة؛ الذاكرة قيد التفعيل</div>
                </article>
              </section>

              <section className="ra-section">
                <div className="ra-section-heading">
                  <div><h2>ابدأ مع رفيق</h2><p>اختر مساحة العمل التي تريد تطويرها</p></div>
                  <span className="ra-section-tag">مساحات المنصة</span>
                </div>
                <div className="ra-feature-grid">
                  <button className="ra-feature-card featured" onClick={() => setActive("chat")}>
                    <div className="ra-feature-icon violet"><Icon name="message" size={22} /></div>
                    <span className="ra-feature-arrow"><Icon name="arrow" size={17} /></span>
                    <h3>المحادثة الذكية</h3>
                    <p>واجهة موحدة للتعامل مع نماذج الذكاء الاصطناعي وتبادل السياق بينها.</p>
                    <span className="ra-feature-status">واجهة أولية</span>
                  </button>
                  <button className="ra-feature-card" onClick={() => setActive("agents")}>
                    <div className="ra-feature-icon cyan"><Icon name="users" size={22} /></div>
                    <span className="ra-feature-arrow"><Icon name="arrow" size={17} /></span>
                    <h3>فريق الوكلاء</h3>
                    <p>وكلاء متخصصون للبحث والبرمجة والتحليل وتنفيذ سير العمل.</p>
                    <span className="ra-feature-status">قيد التجهيز</span>
                  </button>
                  <button className="ra-feature-card" onClick={() => setActive("projects")}>
                    <div className="ra-feature-icon blue"><Icon name="layers" size={22} /></div>
                    <span className="ra-feature-arrow"><Icon name="arrow" size={17} /></span>
                    <h3>إدارة المشاريع</h3>
                    <p>تنظيم المشاريع وملفاتها ومتابعة تقدم العمل والقرارات.</p>
                    <span className="ra-feature-status">قيد التجهيز</span>
                  </button>
                  <button className="ra-feature-card" onClick={() => setActive("automation")}>
                    <div className="ra-feature-icon amber"><Icon name="workflow" size={22} /></div>
                    <span className="ra-feature-arrow"><Icon name="arrow" size={17} /></span>
                    <h3>الأتمتة الذكية</h3>
                    <p>بناء مهام متعددة الخطوات وجدولتها ومراجعة نتائجها.</p>
                    <span className="ra-feature-status">قيد التجهيز</span>
                  </button>
                </div>
              </section>

              <section className="ra-bottom-grid">
                <div className="ra-panel">
                  <div className="ra-panel-heading"><div><h2>حالة التأسيس</h2><p>المكونات الرئيسية للمنصة</p></div><span className="ra-live-badge">تحديث أولي</span></div>
                  <div className="ra-check-list">
                    <div><span className="ra-check-done">✓</span><span>إنشاء تطبيق الويب الأساسي</span><strong>مكتمل</strong></div>
                    <div><span className="ra-check-done">✓</span><span>إعداد TypeScript وTailwind</span><strong>مكتمل</strong></div>
                    <div><span className="ra-check-pending">•</span><span>تصميم النواة المركزية</span><strong>التالي</strong></div>
                    <div><span className="ra-check-pending">•</span><span>تفعيل الذاكرة الدائمة</span><strong>لاحقاً</strong></div>
                    <div><span className="ra-check-pending">•</span><span>إدارة المزوّدين والوكلاء</span><strong>لاحقاً</strong></div>
                  </div>
                </div>
                <div className="ra-panel ra-quote-panel">
                  <div className="ra-quote-mark">“</div>
                  <h2>ليس مجرد مساعد.</h2>
                  <p>رفيق هو مساحة عمل ذكية تتطور مع مشاريعك، وتجمع الأدوات في نظام واحد.</p>
                  <div className="ra-quote-footer"><span className="ra-quote-spark"><Icon name="spark" size={16} /></span> RAFIQ INTELLIGENCE</div>
                </div>
              </section>
            </>
          ) : (
            <section className="ra-placeholder">
              <div className="ra-placeholder-icon"><Icon name={activeItem?.icon ?? (active === "settings" ? "settings" : "spark")} size={30} /></div>
              <div className="ra-eyebrow"><span className="ra-eyebrow-line" /> مساحة عمل رفيق</div>
              <h1>{activeItem?.label ?? (active === "settings" ? "الإعدادات" : "الأدوات الذكية")}</h1>
              <p>هذه المساحة موجودة ضمن هيكل رفيق، وسيتم بناء وظائفها وربطها بالخدمات الفعلية في مراحل التطوير القادمة.</p>
              <div className="ra-coming-card"><span className="ra-system-light" /> <div><strong>هذه الوحدة لم تُفعّل بعد</strong><small>لن تظهر كميزة جاهزة حتى تكتمل برمجتها واختبارها.</small></div></div>
              <button className="ra-back-button" onClick={() => setActive("home")}>العودة إلى الرئيسية <Icon name="arrow" size={16} /></button>
            </section>
          )}

          <footer className="ra-footer">
            <span>RAFIQ <b>●</b> INTELLIGENCE PLATFORM</span>
            <span>الإصدار التأسيسي 0.1.0</span>
            <span><Icon name="shield" size={13} /> بيئة محلية قيد التطوير</span>
          </footer>
        </div>
      </section>
    </main>
  );
}


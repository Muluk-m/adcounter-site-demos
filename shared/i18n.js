/* AD Counter marketing demo i18n. Keys map to { zh, en, th }. */
export const LANGS = [
  { id: 'zh', label: '中文', htmlLang: 'zh-CN' },
  { id: 'en', label: 'English', htmlLang: 'en' },
  { id: 'th', label: 'ไทย', htmlLang: 'th' },
];

export const I18N = {
  nav_features: { zh: '功能', en: 'Features', th: 'ฟีเจอร์' },
  nav_how: { zh: '使用流程', en: 'How it works', th: 'วิธีใช้' },
  nav_security: { zh: '安全', en: 'Security', th: 'ความปลอดภัย' },
  nav_login: { zh: '登录', en: 'Log in', th: 'เข้าสู่ระบบ' },
  nav_start: { zh: '开始使用', en: 'Get started', th: 'เริ่มต้นใช้งาน' },
  nav_extension: { zh: '下载扩展', en: 'Download', th: 'ดาวน์โหลดส่วนขยาย' },
  nav_home: { zh: 'AD Counter 首页', en: 'AD Counter home', th: 'หน้าแรก AD Counter' },

  hero_badge: { zh: '面向项目方与投放方', en: 'For advertisers and delivery teams', th: 'สำหรับฝ่ายโปรเจกต์และฝ่ายลงโฆษณา' },
  hero_title: { zh: '一键同步 Facebook<br>多账户数据', en: 'Sync multiple Facebook ad accounts<br>in one click', th: 'ซิงก์หลายบัญชี Facebook<br>ในคลิกเดียว' },
  hero_title_lead: { zh: '一键同步', en: 'Sync multiple', th: 'ซิงก์ข้อมูล' },
  hero_title_rest: { zh: 'Facebook 多账户数据', en: 'Facebook ad accounts in one click', th: 'หลายบัญชี Facebook ในคลิกเดียว' },
  hero_body: {
    zh: '多个投放方的广告数据，按同一口径汇到一个项目里查看、比较和分享。',
    en: 'Bring ad data from multiple delivery teams into one project, with shared currency and time zone settings.',
    th: 'รวบรวมข้อมูลโฆษณาจากหลายฝ่ายลงโฆษณา มาดู เปรียบเทียบ และแชร์ในโปรเจกต์เดียว ด้วยสกุลเงินและเขตเวลาเดียวกัน'
  },
  hero_title_editorial: { zh: '多个投放方，<br>一个口径。', en: 'Many delivery teams.<br>One reporting standard.', th: 'หลายฝ่ายลงโฆษณา<br>มาตรฐานการดูข้อมูลเดียว' },
  hero_body_editorial: {
    zh: '把不同 Facebook 个号下的广告数据，同步到一个项目里看清楚。',
    en: 'Sync ad data from different Facebook profiles into one project, and see it clearly.',
    th: 'ซิงก์ข้อมูลโฆษณาจากหลายโปรไฟล์ Facebook เข้าโปรเจกต์เดียว และดูได้อย่างชัดเจน'
  },
  hero_title_metrics: { zh: '看清每一个账户的<br>真实消耗', en: 'See the real spend<br>of every ad account', th: 'เห็นยอดใช้จ่ายจริง<br>ของทุกบัญชีโฆษณา' },
  hero_body_metrics: {
    zh: '一键同步多个 Facebook 广告账户，按项目币种和时区统一查看。',
    en: 'Sync multiple Facebook ad accounts in one click, and review them in the project currency and time zone.',
    th: 'ซิงก์หลายบัญชีโฆษณา Facebook ในคลิกเดียว แล้วดูด้วยสกุลเงินและเขตเวลาของโปรเจกต์'
  },

  points_kicker: { zh: '为什么用 AD Counter', en: 'Why AD Counter', th: 'ทำไมต้องใช้ AD Counter' },
  points_title: { zh: '同步快，数据真，口径一致', en: 'Fast sync, authentic data, consistent settings', th: 'ซิงก์เร็ว ข้อมูลจริง มาตรฐานเดียวกัน' },
  p1_title: { zh: '插件取数，不伤号', en: 'Extension capture, accounts unharmed', th: 'ดึงข้อมูลด้วยส่วนขยาย ไม่กระทบต่อบัญชี' },
  p1_body: { zh: '读取广告后台可见数据，不操作广告、不改设置。', en: 'Reads only the data visible in Ads Manager. It does not change ads or settings.', th: 'อ่านเฉพาะข้อมูลที่แสดงใน Ads Manager ไม่แก้ไขโฆษณาหรือการตั้งค่า' },
  p2_title: { zh: '一键同步，省时', en: 'One-click sync, less waiting', th: 'ซิงก์ในคลิกเดียว ประหยัดเวลา' },
  p2_body: { zh: '批量同步多个广告账户，结果逐条可见。', en: 'Sync multiple ad accounts in one batch, and review each result.', th: 'ซิงก์หลายบัญชีโฆษณาพร้อมกัน และดูผลลัพธ์ทีละบัญชี' },
  p3_title: { zh: '刷新即取，防篡改', en: 'Refresh to pull, tamper-resistant', th: 'รีเฟรชแล้วดึงทันที กันการแก้ไข' },
  p3_body: { zh: '以取数当时的页面数据为准，即时拉取。', en: 'Pulls the page data at the moment of capture.', th: 'ดึงข้อมูลจากหน้าจอ ณ เวลาที่เก็บ ไม่ให้แก้ไขย้อนหลัง' },
  p4_title: { zh: '时区与货币换算', en: 'Time zone and currency conversion', th: 'แปลงเขตเวลาและสกุลเงิน' },
  p4_body: { zh: '按项目币种和时区统一查看。', en: 'Review everything in the project currency and time zone.', th: 'ดูข้อมูลตามสกุลเงินและเขตเวลาของโปรเจกต์' },

  how_kicker: { zh: '使用流程', en: 'How it works', th: 'วิธีใช้' },
  how_title: { zh: '从同步到查看，四步完成', en: 'From sync to review, in four steps', th: 'จากซิงก์ถึงดูข้อมูล ในสี่ขั้นตอน' },
  how1_title: { zh: '创建项目', en: 'Create a project', th: 'สร้างโปรเจกต์' },
  how1_body: { zh: '设置币种和时区，邀请投放方上传、项目方查看。', en: 'Set currency and time zone. Invite delivery teams to upload, and advertisers to view.', th: 'ตั้งสกุลเงินและเขตเวลา เชิญฝ่ายลงโฆษณาให้อัปโหลด และฝ่ายโปรเจกต์ให้ดูข้อมูล' },
  how2_title: { zh: '安装扩展、绑定个号', en: 'Install the extension and connect a profile', th: 'ติดตั้งส่วนขยายและเชื่อมโปรไฟล์' },
  how2_body: { zh: '在浏览器登录 Facebook，由扩展发现可访问的广告账户。', en: 'Log in to Facebook in your browser. The extension finds ad accounts you can access.', th: 'เข้าสู่ระบบ Facebook ในเบราว์เซอร์ ส่วนขยายจะค้นบัญชีโฆษณาที่เข้าถึงได้' },
  how3_title: { zh: '分配账户并同步', en: 'Assign accounts and sync', th: 'กำหนดบัญชีแล้วซิงก์' },
  how3_body: { zh: '把广告账户分配到项目，一键同步数据。', en: 'Assign ad accounts to a project and sync in one click.', th: 'กำหนดบัญชีโฆษณาเข้าโปรเจกต์ แล้วซิงก์ข้อมูลในคลิกเดียว' },
  how4_title: { zh: '查看与分享', en: 'Review and share', th: 'ดูและแชร์' },
  how4_body: { zh: '按统一口径比较，生成快照分享。', en: 'Compare with shared settings, then create a snapshot to share.', th: 'เปรียบเทียบด้วยมาตรฐานเดียวกัน แล้วสร้างสแนปช็อตเพื่อแชร์' },

  trust_kicker: { zh: '数据可信', en: 'Trust', th: 'ความน่าเชื่อถือ' },
  trust_title: { zh: '数据无法造假，<br>扩展不侵入 Facebook 账号', en: 'Data cannot be faked.<br>The extension does not intrude on Facebook accounts.', th: 'ข้อมูลไม่สามารถปลอมแปลงได้<br>ส่วนขยายไม่รบกวนบัญชี Facebook' },
  trust_body: { zh: '扩展只读页面可见的业务数据，不读取 Cookie，不上传登录信息；服务端不访问 Facebook。', en: 'The extension only reads business data visible on the page. It does not read cookies or upload login information. The server never accesses Facebook.', th: 'ส่วนขยายอ่านเฉพาะข้อมูลธุรกิจที่แสดงบนหน้า ไม่อ่านคุกกี้ และไม่อัปโหลดข้อมูลเข้าสู่ระบบ เซิร์ฟเวอร์ไม่เข้าถึง Facebook' },
  trust_1: { zh: '只读可见数据', en: 'Read-only visible data', th: 'อ่านเฉพาะข้อมูลที่เห็น' },
  trust_2: { zh: '不读 Cookie，不碰登录信息', en: 'No cookies, no login secrets', th: 'ไม่อ่านคุกกี้ ไม่แตะข้อมูลเข้าสู่ระบบ' },
  trust_3: { zh: '服务端从不访问 Facebook', en: 'The server never calls Facebook', th: 'เซิร์ฟเวอร์ไม่เรียก Facebook' },

  roles_kicker: { zh: '两种身份', en: 'Two roles', th: 'สองบทบาท' },
  roles_title: { zh: '项目方查看，投放方同步', en: 'Advertisers review. Delivery teams sync.', th: 'ฝ่ายโปรเจกต์ดูข้อมูล ฝ่ายลงโฆษณาซิงก์' },
  role_adv_title: { zh: '项目方', en: 'Advertiser', th: 'ฝ่ายโปรเจกต์' },
  role_adv_body: { zh: '无需安装扩展，按项目口径查看多个投放方的数据，并分享快照。', en: 'View data from multiple delivery teams with project settings. No extension required. Share snapshots.', th: 'ดูข้อมูลจากหลายฝ่ายลงโฆษณาตามมาตรฐานของโปรเจกต์ โดยไม่ต้องติดตั้งส่วนขยาย และแชร์สแนปช็อตได้' },
  role_adv_point1: { zh: '按项目币种和时区查看', en: 'Review in the project currency and time zone', th: 'ดูด้วยสกุลเงินและเขตเวลาของโปรเจกต์' },
  role_adv_point2: { zh: '比较多个投放方的数据', en: 'Compare data across delivery teams', th: 'เปรียบเทียบข้อมูลจากหลายฝ่ายลงโฆษณา' },
  role_adv_point3: { zh: '生成快照并分享', en: 'Create and share snapshots', th: 'สร้างและแชร์สแนปช็อต' },
  role_buy_title: { zh: '投放方', en: 'Delivery team', th: 'ฝ่ายลงโฆษณา' },
  role_buy_body: { zh: '在自己的浏览器里同步广告账户，上传到项目。', en: 'Sync ad accounts in your own browser and upload them to the project.', th: 'ซิงก์บัญชีโฆษณาในเบราว์เซอร์ของตนเอง แล้วอัปโหลดเข้าโปรเจกต์' },
  role_buy_point1: { zh: '绑定本人 Facebook 个号', en: 'Connect your own Facebook profile', th: 'เชื่อมโปรไฟล์ Facebook ของตนเอง' },
  role_buy_point2: { zh: '一键同步已分配的广告账户', en: 'Sync assigned ad accounts in one click', th: 'ซิงก์บัญชีโฆษณาที่ได้รับมอบหมายในคลิกเดียว' },
  role_buy_point3: { zh: '登录信息留在自己的浏览器', en: 'Login information stays in your browser', th: 'ข้อมูลเข้าสู่ระบบอยู่ที่เบราว์เซอร์ของตนเอง' },

  close_title: { zh: '把多账户数据同步到一个项目', en: 'Sync every account into one project', th: 'ซิงก์ข้อมูลหลายบัญชีเข้าโปรเจกต์เดียว' },
  close_body: { zh: '创建项目并邀请投放方，按同一口径查看广告数据。', en: 'Create a project, invite delivery teams, and review ad data with shared settings.', th: 'สร้างโปรเจกต์ เชิญฝ่ายลงโฆษณา แล้วดูข้อมูลโฆษณาด้วยมาตรฐานเดียวกัน' },

  footer_blurb: { zh: '多个投放方、多个 Facebook 个号的广告数据，汇到一个项目里看清楚。', en: 'Ad data from multiple delivery teams and Facebook profiles, clear in one project.', th: 'ข้อมูลโฆษณาจากหลายฝ่ายลงโฆษณาและหลายโปรไฟล์ Facebook รวมในโปรเจกต์เดียว' },
  footer_note: { zh: '投放方在自己的浏览器里取数，AD Counter 不接触 Facebook 登录信息。', en: 'Delivery teams collect data in their own browsers. AD Counter never touches Facebook login information.', th: 'ฝ่ายลงโฆษณาดึงข้อมูลในเบราว์เซอร์ของตนเอง AD Counter ไม่แตะข้อมูลเข้าสู่ระบบของ Facebook' },
  footer_privacy: { zh: '隐私政策', en: 'Privacy', th: 'นโยบายความเป็นส่วนตัว' },
  footer_terms: { zh: '服务条款', en: 'Terms', th: 'ข้อกำหนดการให้บริการ' },
  footer_product: { zh: '产品', en: 'Product', th: 'ผลิตภัณฑ์' },
  footer_copy: { zh: '© 2026 AD Counter', en: '© 2026 AD Counter', th: '© 2026 AD Counter' },
  demo_label: { zh: '官网改版 Demo，非线上页面', en: 'Website redesign demo, not the live site', th: 'เดโมออกแบบเว็บไซต์ใหม่ ไม่ใช่หน้าเว็บจริง' },

  mock_caption: { zh: '示例数据', en: 'Sample data', th: 'ข้อมูลตัวอย่าง' },
  mock_project: { zh: 'Aurora · 海外增长', en: 'Aurora · Overseas growth', th: 'Aurora · การเติบโตต่างประเทศ' },
  mock_range: { zh: '2026-10-31 ~ 2026-11-06 · Asia/Shanghai · USD', en: '2026-10-31 ~ 2026-11-06 · Asia/Shanghai · USD', th: '2026-10-31 ~ 2026-11-06 · Asia/Shanghai · USD' },
  mock_updated: { zh: '已更新于 11-06 16:25', en: 'Updated 11-06 16:25', th: 'อัปเดต 11-06 16:25' },
  mock_spend: { zh: '已花费金额', en: 'Amount spent', th: 'ยอดใช้จ่าย' },
  mock_impr: { zh: '展示次数', en: 'Impressions', th: 'การแสดงผล' },
  mock_clicks: { zh: '点击', en: 'Clicks', th: 'คลิก' },
  mock_org: { zh: '组织项目', en: 'Organization project', th: 'โปรเจกต์ขององค์กร' },
  status_ok: { zh: '已更新', en: 'Updated', th: 'อัปเดตแล้ว' },
  status_fail: { zh: '失败，保留旧数据', en: 'Failed, keeping previous data', th: 'ล้มเหลว คงข้อมูลเดิม' },
  status_run: { zh: '进行中', en: 'In progress', th: 'กำลังดำเนินการ' },
  status_empty: { zh: '暂无成功数据', en: 'No successful data yet', th: 'ยังไม่มีข้อมูลที่สำเร็จ' },
  profile_label: { zh: 'Facebook 个号', en: 'Facebook profile', th: 'โปรไฟล์ Facebook' },
  accounts_n: { zh: '个广告账户', en: 'ad accounts', th: 'บัญชีโฆษณา' },
  sync_from: { zh: 'Facebook 广告账户', en: 'Facebook ad accounts', th: 'บัญชีโฆษณา Facebook' },
  sync_via: { zh: '扩展同步', en: 'Extension sync', th: 'ซิงก์ด้วยส่วนขยาย' },
  sync_to: { zh: '项目看板', en: 'Project dashboard', th: 'แดชบอร์ดโปรเจกต์' },
  sync_ready: { zh: '可取数', en: 'Ready', th: 'พร้อมดึงข้อมูล' },
  sync_offline: { zh: '离线', en: 'Offline', th: 'ออฟไลน์' },
  currency_note: { zh: '币种只在口径中出现一次，数值不再重复单位。', en: 'Currency appears once in the report settings. Values show numbers only.', th: 'สกุลเงินแสดงครั้งเดียวในการตั้งค่า ตัวเลขไม่ซ้ำหน่วย' },
  mini_new_project: { zh: '新项目', en: 'New project', th: 'โปรเจกต์ใหม่' },
  mini_currency: { zh: '币种', en: 'Currency', th: 'สกุลเงิน' },
  mini_timezone: { zh: '时区', en: 'Time zone', th: 'เขตเวลา' },
  mini_invite: { zh: '邀请投放方', en: 'Invite delivery team', th: 'เชิญฝ่ายลงโฆษณา' },
  mini_discover: { zh: '发现可访问账户', en: 'Accounts found', th: 'พบบัญชีที่เข้าถึงได้' },
  mini_assign: { zh: '分配到项目', en: 'Assign to project', th: 'กำหนดเข้าโปรเจกต์' },
  mini_sync: { zh: '同步', en: 'Sync', th: 'ซิงก์' },
  mini_snapshot: { zh: '快照', en: 'Snapshot', th: 'สแนปช็อต' },
  trust_visible: { zh: '页面可见数据', en: 'Visible page data', th: 'ข้อมูลที่เห็นในหน้า' },
  trust_unread: { zh: '不读取', en: 'Not read', th: 'ไม่ถูกอ่าน' },
  trust_lock_cookie: { zh: 'Cookie', en: 'Cookies', th: 'คุกกี้' },
  trust_lock_login: { zh: '登录信息', en: 'Login details', th: 'ข้อมูลเข้าสู่ระบบ' },
  trust_lock_server: { zh: '服务端访问 Facebook', en: 'Server access to Facebook', th: 'เซิร์ฟเวอร์เข้าถึง Facebook' },
  trust_never: { zh: '从不读取', en: 'Never read', th: 'ไม่เคยอ่าน' },
};


export function currentLang() {
  const q = new URLSearchParams(location.search).get('lang');
  if (q && I18N.nav_start[q]) return q;
  const saved = localStorage.getItem('adc-lang');
  if (saved && I18N.nav_start[saved]) return saved;
  return 'zh';
}

export function t(key, lang) {
  return (I18N[key] && I18N[key][lang]) || '';
}

export function applyLang(lang) {
  const meta = LANGS.find((l) => l.id === lang) || LANGS[0];
  document.documentElement.lang = meta.htmlLang;
  document.documentElement.dataset.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const val = t(key, lang);
    if (val) el.textContent = val;
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    const val = t(key, lang);
    if (val) el.innerHTML = val;
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    const val = t(key, lang);
    if (val) el.setAttribute('aria-label', val);
  });
  document.querySelectorAll('[data-lang]').forEach((el) => {
    const on = el.getAttribute('data-lang') === lang;
    el.classList.toggle('is-active', on);
    el.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  localStorage.setItem('adc-lang', lang);
  const url = new URL(location.href);
  url.searchParams.set('lang', lang);
  history.replaceState(null, '', url);
}

export function initI18n() {
  document.querySelectorAll('[data-lang]').forEach((el) => {
    el.addEventListener('click', () => applyLang(el.getAttribute('data-lang')));
  });
  applyLang(currentLang());
}

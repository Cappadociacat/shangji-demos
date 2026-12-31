import {
  Home,
  Package,
  ReceiptText,
  ShieldCheck,
  Megaphone,
  CalendarDays,
  Compass,
  BarChart3,
  Wallet,
  Grid2X2,
  Star,
  Bell,
  BookOpen,
  ScrollText,
  Flag,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';

const groups = [
  { type: 'item', label: '首页', icon: Home },
  {
    type: 'group',
    label: '经营能力',
    items: [{ label: '商品出价' }, { label: '价格力' }, { label: '服务分' }],
  },
  { type: 'item', label: '商品', icon: Package },
  { type: 'item', label: '交易', icon: ReceiptText },
  { type: 'item', label: '售后', icon: ShieldCheck },
  {
    type: 'group',
    label: '商品成长',
    items: [{ label: '新品成长' }],
  },
  { type: 'item', label: '营销', icon: Megaphone },
  { type: 'item', label: '活动', icon: CalendarDays },
  {
    type: 'group',
    label: '选品指南',
    items: [
      { label: '商机推荐', icon: Compass, active: true },
      { label: '市场榜单' },
      { label: '货单匹配' },
    ],
  },
  { type: 'item', label: '数据', icon: BarChart3 },
  { type: 'item', label: '财务', icon: Wallet },
  { type: 'item', label: '其他', icon: Grid2X2 },
  { type: 'item', label: '常用', icon: Star },
];

export function AppShell({ merchant, onNavClick, onTopAction, children }) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-row">
          <div className="brand-mark">得</div>
          <div className="brand-text">
            <strong>得物</strong>
            <span>商家后台</span>
          </div>
          <button
            type="button"
            className="brand-switch"
            onClick={() => onTopAction('「返回旧版」为演示占位')}
          >
            返回旧版
          </button>
        </div>

        <nav className="side-nav" aria-label="商家后台导航">
          {groups.map((g) => {
            if (g.type === 'item') {
              const Icon = g.icon;
              return (
                <button
                  key={g.label}
                  type="button"
                  className="nav-item"
                  onClick={() => onNavClick(g.label)}
                >
                  <Icon size={16} strokeWidth={1.8} />
                  <span>{g.label}</span>
                </button>
              );
            }
            return (
              <div className="nav-group" key={g.label}>
                <div className="nav-group-title">
                  <span>{g.label}</span>
                  <ChevronDown size={13} strokeWidth={1.8} />
                </div>
                {g.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      className={`nav-subitem ${item.active ? 'is-active' : ''}`}
                      onClick={() => !item.active && onNavClick(item.label)}
                    >
                      {Icon ? <Icon size={16} strokeWidth={1.9} /> : <span className="nav-dot" />}
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </nav>
      </aside>

      <div className="app-body">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="topbar-mobile-brand"
              onClick={() => onTopAction('得物商家后台 · 商机推荐演示')}
            >
              <div className="brand-mark">得</div>
              <span>商家后台</span>
            </button>
            <div className="crumbs">
              <span>商家后台</span>
              <ChevronRight size={12} />
              <span>经营</span>
              <ChevronRight size={12} />
              <strong>商机推荐</strong>
            </div>
          </div>
          <div className="topbar-right">
            <button type="button" className="top-action" onClick={() => onTopAction('消息中心为演示占位')}>
              <Bell size={15} strokeWidth={1.8} />
              <span>消息</span>
            </button>
            <button type="button" className="top-action" onClick={() => onTopAction('商家课堂为演示占位')}>
              <BookOpen size={15} strokeWidth={1.8} />
              <span>课堂</span>
            </button>
            <button type="button" className="top-action" onClick={() => onTopAction('规则中心为演示占位')}>
              <ScrollText size={15} strokeWidth={1.8} />
              <span>规则</span>
            </button>
            <button type="button" className="top-action" onClick={() => onTopAction('举报入口为演示占位')}>
              <Flag size={15} strokeWidth={1.8} />
              <span>举报</span>
            </button>
            <div className={`top-avatar tone-${merchant.avatarTone}`} title={`${merchant.name} · ${merchant.typeNote}`}>
              {merchant.avatarText}
            </div>
          </div>
        </header>

        <main className="main-content">{children}</main>
      </div>
    </div>
  );
}

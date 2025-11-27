import {
  LayoutDashboard,
  FolderKanban,
  Ticket,
  Users,
  UserSquare2,
  CreditCard,
  Wallet,
  AppWindow,
  ChevronDown,
  FileCode,
  X
} from 'lucide-react';

function Sidebar({ onClose }: { onClose?: () => void }) {
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', active: false },
    { icon: FolderKanban, label: 'Projects', active: false },
    { icon: Ticket, label: 'Tickets', active: false },
    { icon: Users, label: 'Our Clients', active: false },
    { icon: UserSquare2, label: 'Employees', active: true },
    { icon: CreditCard, label: 'Accounts', active: false },
    { icon: Wallet, label: 'Payroll', active: false },
    { icon: AppWindow, label: 'App', active: false },
    { icon: FileCode, label: 'Other Pages', active: false, hasSubmenu: true },
    { icon: FileCode, label: 'UI Components', active: false, hasSubmenu: true },
  ];

  return (
    <aside className="h-full flex flex-col bg-gradient-to-b from-violet-900 to-violet-700 rounded-2xl shadow-xl"
      style={{
        background: 'linear-gradient(135deg, #4c1d95 0%, #5b21b6 50%, #6d28d9 100%)',
        boxShadow: '-8px 8px 24px rgba(0,0,0,0.2), -4px 4px 12px rgba(0,0,0,0.15), inset -2px -2px 8px rgba(0,0,0,0.1)'
      }}>
      <div className="p-4 md:p-6 flex items-center justify-between gap-3 border-b border-indigo-700/50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 md:w-10 md:h-10 bg-white rounded-lg flex items-center justify-center shadow-lg">
            <LayoutDashboard className="w-5 h-5 md:w-6 md:h-6 text-indigo-900" />
          </div>
          <span className="text-lg md:text-xl font-semibold text-white truncate">My-Task</span>
        </div>
        <button 
          onClick={onClose}
          className="lg:hidden p-1 rounded-md text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      <nav className="flex-1 px-2 md:px-4 py-4 space-y-1 overflow-y-auto">
        {menuItems.map((item, index) => (
          <button
            key={index}
            className={`w-full flex items-center gap-3 px-2 py-2 md:px-3 md:py-2.5 rounded-lg text-sm transition-all duration-200 ${
              item.active
                ? 'bg-white/20 backdrop-blur-sm text-white shadow-lg'
                : 'text-indigo-100 hover:bg-white/10 hover:text-white'
            }`}
          >
            <item.icon className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" />
            <span className="flex-1 text-left truncate">{item.label}</span>
            {item.hasSubmenu && <ChevronDown className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
}
          </button>
        ))}
      </nav>

      <div className="p-3 md:p-4 space-y-3">
        <div className="bg-white/15 backdrop-blur-md rounded-lg p-3 space-y-2 border border-white/20">
          <div className="flex items-center gap-2 text-xs md:text-sm">
            <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></div>
            <span className="text-indigo-100 truncate">Enable Dark Mode!</span>
          </div>
          <div className="flex items-center gap-2 text-xs md:text-sm">
            <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></div>
            <span className="text-indigo-100 truncate">Enable RTL Mode!</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
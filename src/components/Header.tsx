import { Search, Bell, Menu } from 'lucide-react';

function Header({ onMenuClick }: { onMenuClick?: () => void }) {
  const avatars = [
    'https://i.pravatar.cc/150?img=1',
    'https://i.pravatar.cc/150?img=2',
    'https://i.pravatar.cc/150?img=3',
    'https://i.pravatar.cc/150?img=4',
    'https://i.pravatar.cc/150?img=5',
  ];

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3 md:px-6 md:py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button 
            onClick={onMenuClick}
            className="lg:hidden p-1 rounded-md text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
          >
            <Menu className="h-6 w-6" />
          </button>
          <div className="flex-1 max-w-xl relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 md:gap-4 ml-4">
          <div className="relative">
            <Bell className="w-5 h-5 text-gray-600 cursor-pointer" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-indigo-600 text-white text-xs rounded-full flex items-center justify-center">
              3
            </span>
          </div>

          <div className="hidden sm:flex items-center -space-x-2">
            {avatars.map((avatar, index) => (
              <img
                key={index}
                src={avatar}
                alt=""
                className="w-8 h-8 rounded-full border-2 border-white"
              />
            ))}
          </div>

          <div className="flex items-center gap-2 md:gap-3 ml-2">
            <img
              src="https://i.pravatar.cc/150?img=12"
              alt="Profile"
              className="w-8 h-8 md:w-10 md:h-10 rounded-full"
            />
            <div className="hidden sm:block text-sm">
              <div className="font-semibold text-gray-900">Keshav</div>
              <div className="text-gray-500 text-xs">Admin Profile</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
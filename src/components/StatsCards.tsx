import { Notebook, Users, UserCheck, Briefcase } from 'lucide-react';

function StatsCards() {
  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-xl p-4 md:p-6 text-white shadow-lg">
        <div className="flex items-start justify-between mb-3 md:mb-4">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
            <Notebook className="w-5 h-5 md:w-6 md:h-6" />
          </div>
          <div className="text-right">
            <div className="text-xs md:text-sm opacity-90 mb-1">Applications</div>
          </div>
        </div>
        <div className="text-3xl md:text-4xl font-bold mb-2">1546</div>
        <div className="flex items-center gap-2 justify-end">
          <img
            src="https://i.pravatar.cc/150?img=8"
            alt="Illustration"
            className="w-16 h-16 md:w-20 md:h-20 opacity-80"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 md:p-5 shadow-sm border border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-100 rounded-full flex items-center justify-center">
            <Users className="w-5 h-5 md:w-6 md:h-6 text-emerald-600" />
          </div>
          <div className="flex-1">
            <div className="text-2xl md:text-3xl font-bold text-gray-900">246</div>
            <div className="text-xs md:text-sm text-gray-500">Interviews</div>
          </div>
          <div className="w-12 h-12 md:w-16 md:h-16">
            <svg viewBox="0 0 50 50" className="w-full h-full">
              <path
                d="M 10 40 Q 20 25, 30 30 T 50 15"
                stroke="#059669"
                strokeWidth="2"
                fill="none"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 md:p-5 shadow-sm border border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-100 rounded-full flex items-center justify-center">
            <UserCheck className="w-5 h-5 md:w-6 md:h-6 text-blue-600" />
          </div>
          <div className="flex-1">
            <div className="text-2xl md:text-3xl font-bold text-gray-900">101</div>
            <div className="text-xs md:text-sm text-gray-500">Hired</div>
          </div>
          <div className="w-12 h-12 md:w-16 md:h-16">
            <svg viewBox="0 0 50 50" className="w-full h-full">
              <path
                d="M 10 30 Q 20 15, 30 20 T 50 10"
                stroke="#2563eb"
                strokeWidth="2"
                fill="none"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StatsCards;
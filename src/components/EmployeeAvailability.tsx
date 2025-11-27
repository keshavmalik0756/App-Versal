import { CheckSquare, Clock, XCircle, FileText } from 'lucide-react';

function EmployeeAvailability() {
  // Employee statistics data
  const stats = [
    { 
      icon: CheckSquare, 
      label: 'Attendance', 
      count: '400', 
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      percentage: 94.3
    },
    { 
      icon: Clock, 
      label: 'Late Coming', 
      count: '17', 
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
      percentage: 4.0
    },
    { 
      icon: XCircle, 
      label: 'Absent', 
      count: '06', 
      color: 'text-rose-600',
      bgColor: 'bg-rose-50',
      percentage: 1.4
    },
    { 
      icon: FileText, 
      label: 'Leave Apply', 
      count: '14', 
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      percentage: 3.3
    },
  ];

  // Gender distribution data
  const genderData = {
    men: { count: 260, percentage: 61.5, color: '#3b82f6' },
    women: { count: 163, percentage: 38.5, color: '#ec4899' }
  };

  const totalEmployees = genderData.men.count + genderData.women.count;

  return (
    <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm border border-gray-100">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Employee Availability</h2>
        <div className="mt-2 sm:mt-0 text-sm text-gray-500">
          Total: <span className="font-semibold text-gray-900">{totalEmployees}</span> employees
        </div>
      </div>

      {/* Gender Distribution Chart */}
      <div className="mb-8">
        <h3 className="text-sm font-medium text-gray-700 mb-4">Gender Distribution</h3>
        <div className="flex flex-col md:flex-row items-center gap-6">
          {/* Pie Chart Visualization */}
          <div className="relative">
            <svg width="120" height="120" viewBox="0 0 120 120" className="drop-shadow-sm">
              {/* Background circle */}
              <circle 
                cx="60" 
                cy="60" 
                r="50" 
                fill="none" 
                stroke="#f3f4f6" 
                strokeWidth="12" 
              />
              
              {/* Men segment */}
              <circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke={genderData.men.color}
                strokeWidth="12"
                strokeDasharray={`${genderData.men.percentage * 3.6} 360`}
                strokeDashoffset="0"
                transform="rotate(-90 60 60)"
                strokeLinecap="round"
              />
              
              {/* Women segment */}
              <circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke={genderData.women.color}
                strokeWidth="12"
                strokeDasharray={`${genderData.women.percentage * 3.6} 360`}
                strokeDashoffset={`-${genderData.men.percentage * 3.6}`}
                transform="rotate(-90 60 60)"
                strokeLinecap="round"
              />
              
              {/* Center circle with total */}
              <circle cx="60" cy="60" r="30" fill="white" />
              <text 
                x="60" 
                y="60" 
                textAnchor="middle" 
                dy="0.3em" 
                className="text-lg font-bold fill-gray-900"
              >
                {totalEmployees}
              </text>
            </svg>
          </div>
          
          {/* Legend */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <div>
                <div className="font-medium text-gray-900">Men</div>
                <div className="text-sm text-gray-500">
                  {genderData.men.count} ({genderData.men.percentage}%)
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-pink-500"></div>
              <div>
                <div className="font-medium text-gray-900">Women</div>
                <div className="text-sm text-gray-500">
                  {genderData.women.count} ({genderData.women.percentage}%)
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div 
            key={index} 
            className="flex flex-col items-center text-center p-3 rounded-lg border border-gray-100 hover:shadow-sm transition-shadow"
          >
            <div className={`w-12 h-12 ${stat.bgColor} rounded-full flex items-center justify-center mb-3`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div className="text-xl font-bold text-gray-900 mb-1">{stat.count}</div>
            <div className="text-xs text-gray-500 mb-2">{stat.label}</div>
            <div className="w-full bg-gray-200 rounded-full h-1.5">
              <div 
                className={`h-1.5 rounded-full ${stat.color.replace('text-', 'bg-')}`} 
                style={{ width: `${stat.percentage}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EmployeeAvailability;
import { CheckSquare, Clock, XCircle, FileText, Users, Calendar, UserCheck, UserX } from 'lucide-react';

function EmployeeAvailabilitySection() {
  // Employee statistics data with enhanced information and appropriate icons
  const stats = [
    { 
      icon: UserCheck, 
      label: 'Attendance', 
      count: '400', 
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      percentage: 94.3,
      trend: '+2.1%',
      description: 'On time arrivals'
    },
    { 
      icon: Clock, 
      label: 'Late Coming', 
      count: '17', 
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
      percentage: 4.0,
      trend: '-0.5%',
      description: 'Delayed entries'
    },
    { 
      icon: XCircle, 
      label: 'Absent', 
      count: '06', 
      color: 'text-rose-600',
      bgColor: 'bg-rose-50',
      percentage: 1.4,
      trend: '-0.2%',
      description: 'Unexplained absences'
    },
    { 
      icon: Calendar, 
      label: 'Leave Apply', 
      count: '14', 
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      percentage: 3.3,
      trend: '+1.2%',
      description: 'Approved requests'
    },
  ];

  // Gender distribution data
  const genderData = {
    men: { count: 260, percentage: 61.5, color: '#3b82f6' },
    women: { count: 163, percentage: 38.5, color: '#ec4899' }
  };

  const totalEmployees = genderData.men.count + genderData.women.count;

  return (
    <div className="space-y-6">
      {/* Total Employees Card with Gender Distribution Pie Chart */}
      <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm border border-gray-100">
        <div className="flex flex-col lg:flex-row items-center gap-6">
          {/* Left side - Employee count and details */}
          <div className="flex-1">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500">Total Employees</h3>
                <div className="text-2xl font-bold text-gray-900 mt-1">{totalEmployees}</div>
              </div>
            </div>
          </div>
          
          {/* Right side - Gender Distribution Pie Chart */}
          <div className="flex flex-col items-center">
            <div className="relative">
              <svg width="100" height="100" viewBox="0 0 100 100" className="drop-shadow-sm">
                {/* Background circle */}
                <circle 
                  cx="50" 
                  cy="50" 
                  r="40" 
                  fill="none" 
                  stroke="#f3f4f6" 
                  strokeWidth="10" 
                />
                
                {/* Men segment */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke={genderData.men.color}
                  strokeWidth="10"
                  strokeDasharray={`${genderData.men.percentage * 3.6} 360`}
                  strokeDashoffset="0"
                  transform="rotate(-90 50 50)"
                  strokeLinecap="round"
                />
                
                {/* Women segment */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke={genderData.women.color}
                  strokeWidth="10"
                  strokeDasharray={`${genderData.women.percentage * 3.6} 360`}
                  strokeDashoffset={`-${genderData.men.percentage * 3.6}`}
                  transform="rotate(-90 50 50)"
                  strokeLinecap="round"
                />
                
                {/* Center circle with total */}
                <circle cx="50" cy="50" r="25" fill="white" />
                <text 
                  x="50" 
                  y="50" 
                  textAnchor="middle" 
                  dy="0.3em" 
                  className="text-base font-bold fill-gray-900"
                >
                  {totalEmployees}
                </text>
              </svg>
            </div>
            
            {/* Gender legend */}
            <div className="flex gap-4 mt-3">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <span className="text-xs text-gray-600">Men: {genderData.men.count}</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-pink-500"></div>
                <span className="text-xs text-gray-600">Women: {genderData.women.count}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics Cards - Updated icons */}
      <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Employees Availability</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="flex flex-col p-4 rounded-lg border border-gray-100 hover:shadow-sm transition-all duration-200"
            >
              <div className="flex items-start justify-between">
                <div className={`w-10 h-10 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-gray-900">{stat.count}</div>
                  <div className={`text-xs font-medium ${stat.trend.startsWith('+') ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {stat.trend}
                  </div>
                </div>
              </div>
              <div className="mt-3">
                <div className="text-sm font-medium text-gray-900">{stat.label}</div>
                <div className="text-xs text-gray-500 mt-1">{stat.description}</div>
              </div>
              <div className="mt-3 w-full bg-gray-200 rounded-full h-1.5">
                <div 
                  className={`h-1.5 rounded-full ${stat.color.replace('text-', 'bg-')}`} 
                  style={{ width: `${stat.percentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default EmployeeAvailabilitySection;
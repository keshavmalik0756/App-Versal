import { Clock } from 'lucide-react';

function UpcomingInterviews() {
  const interviews = [
    {
      name: 'Natalie Gibson',
      role: 'UI/UX Designer',
      time: '1:30 - 1:30',
      avatar: 'https://i.pravatar.cc/150?img=10',
      bgColor: 'bg-amber-100',
    },
    {
      name: 'Peter Piperg',
      role: 'Web Developer',
      time: '3:00 - 1:30',
      avatar: 'https://i.pravatar.cc/150?img=11',
      bgColor: 'bg-orange-100',
    },
  ];

  return (
    <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-gray-900 mb-4 md:mb-6">Upcoming Interviews</h2>

      <div className="space-y-4">
        {interviews.map((interview, index) => (
          <div key={index} className="flex items-center gap-3 md:gap-4">
            <div className={`w-10 h-10 md:w-12 md:h-12 ${interview.bgColor} rounded-full flex items-center justify-center flex-shrink-0`}>
              <img
                src={interview.avatar}
                alt={interview.name}
                className="w-8 h-8 md:w-10 md:h-10 rounded-full"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-gray-900 truncate text-sm md:text-base">{interview.name}</div>
              <div className="text-xs md:text-sm text-gray-500 truncate">{interview.role}</div>
            </div>
            <div className="flex items-center gap-1 text-xs md:text-sm text-gray-600">
              <Clock className="w-3 h-3 md:w-4 md:h-4" />
              <span className="truncate">{interview.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UpcomingInterviews;
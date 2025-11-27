function EmployeesChart() {
  const dataPoints = [
    { date: '01 Jan', value: 30 },
    { date: '11 Jan', value: 45 },
    { date: '22 Feb', value: 25 },
    { date: '16 Mar', value: 60 },
    { date: '05 Apr', value: 35 },
    { date: '28 Apr', value: 55 },
    { date: '17 May', value: 40 },
    { date: '08 Jun', value: 70 },
    { date: '26 Jun', value: 50 },
    { date: '20 Jul', value: 65 },
  ];

  const maxValue = Math.max(...dataPoints.map((d) => d.value));

  return (
    <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-gray-900 mb-4 md:mb-6">Employees Info</h2>

      <div className="relative h-48 md:h-64">
        <svg className="w-full h-full" viewBox="0 0 800 200" preserveAspectRatio="none">
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#FFA07A', stopOpacity: 0.8 }} />
              <stop offset="50%" style={{ stopColor: '#FF6B6B', stopOpacity: 0.8 }} />
              <stop offset="100%" style={{ stopColor: '#FFB347', stopOpacity: 0.8 }} />
            </linearGradient>
          </defs>

          <path
            d={`M 0 ${200 - (dataPoints[0].value / maxValue) * 180} ${dataPoints
              .map(
                (point, index) =>
                  `L ${(index * 800) / (dataPoints.length - 1)} ${
                    200 - (point.value / maxValue) * 180
                  }`
              )
              .join(' ')} L 800 200 L 0 200 Z`}
            fill="url(#gradient1)"
            opacity="0.3"
          />

          <path
            d={`M 0 ${200 - (dataPoints[0].value / maxValue) * 180} ${dataPoints
              .map(
                (point, index) =>
                  `L ${(index * 800) / (dataPoints.length - 1)} ${
                    200 - (point.value / maxValue) * 180
                  }`
              )
              .join(' ')}`}
            stroke="url(#gradient1)"
            strokeWidth="3"
            fill="none"
          />

          {dataPoints.map((point, index) => (
            <circle
              key={index}
              cx={(index * 800) / (dataPoints.length - 1)}
              cy={200 - (point.value / maxValue) * 180}
              r="5"
              fill="#FF6B6B"
            />
          ))}
        </svg>

        <div className="absolute bottom-0 left-0 right-0 flex justify-between px-2 text-[0.6rem] md:text-xs text-gray-500">
          {dataPoints.map((point, index) => (
            <span key={index} className="truncate">{point.date}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default EmployeesChart;
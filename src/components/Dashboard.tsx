import { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import EmployeesChart from './EmployeesChart';
import EmployeeAvailabilitySection from './EmployeeAvailabilitySection';
import StatsCards from './StatsCards';
import UpcomingInterviews from './UpcomingInterviews';

function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar - Now floating with margins on all sides */}
      <div className={`fixed inset-y-0 left-0 z-50 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 lg:inset-y-auto lg:top-6 lg:bottom-6 lg:left-6 lg:right-auto lg:w-64 lg:rounded-2xl`}>
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 lg:mr-6 lg:mt-6">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        
        <main className="flex-1 p-4 md:p-6 overflow-auto">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
              <div className="lg:col-span-2 space-y-4 md:space-y-6">
                <EmployeesChart />
                <EmployeeAvailabilitySection />
              </div>
              
              <div className="space-y-4 md:space-y-6">
                <StatsCards />
                <UpcomingInterviews />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
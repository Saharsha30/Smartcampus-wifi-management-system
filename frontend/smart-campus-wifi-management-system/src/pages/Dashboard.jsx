import React from 'react';
import { FiWifi, FiUsers, FiHardDrive, FiAlertTriangle, FiBarChart2, FiList } from 'react-icons/fi';
import Navbar from '../components/Navbar';


const kpiData = [
  { title: 'Total Access Points', value: 88, icon: FiWifi, color: 'blue' },
  { title: 'Online / Offline', value: '82 / 6', icon: FiWifi, color: 'green' },
  { title: 'Live Connected Users', value: 1428, icon: FiUsers, color: 'purple' },
  { title: 'Real-time Bandwidth', value: '2.8 Gbps', icon: FiHardDrive, color: 'orange' },
];

const accessPoints = [
  { name: 'Library-Floor1-AP1', status: 'Online', users: 45, usage: '150 Mbps' },
  { name: 'Engineering-Hall-AP1', status: 'High Load', users: 82, usage: '420 Mbps' },
  { name: 'Admin-Building-AP1', status: 'Offline', users: 0, usage: '0 Mbps' },
  { name: 'Science-Wing-AP3', status: 'Online', users: 22, usage: '98 Mbps' },
  { name: ' cafeteria-AP2', status: 'Online', users: 67, usage: '280 Mbps' },
  { name: 'Gymnasium-AP1', status: 'High Load', users: 95, usage: '550 Mbps' },
];

const alerts = [
  { message: 'Admin-Building-AP1 went offline', time: '5m ago' },
  { message: 'High interference on Gymnasium-AP1', time: '28m ago' },
  { message: 'Firmware update available for 12 APs', time: '2h ago' },
];

const highLoadAps = [
  { name: 'Gymnasium-AP1', users: 95 },
  { name: 'Engineering-Hall-AP1', users: 82 },
  { name: 'Cafeteria-AP2', users: 67 },
];


const StatusIndicator = ({ status }) => {
  const color = {
    Online: 'bg-green-500',
    'High Load': 'bg-yellow-500',
    Offline: 'bg-red-500',
  }[status];
  return <div className={`h-3 w-3 rounded-full ${color}`}></div>;
};


const Dashboard = () => {
  return (

    <div>

        <Navbar></Navbar>
      <div className="bg-gray-100 min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Wi-Fi Management Dashboard</h1>
        </header>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {kpiData.map((kpi, index) => (
            <div key={index} className="bg-white p-5 rounded-lg shadow-md flex items-center">
              <div className={`p-3 rounded-full bg-${kpi.color}-100 text-${kpi.color}-600`}>
                <kpi.icon className="h-6 w-6" />
              </div>
              <div className="ml-4">
                <p className="text-gray-500 text-sm">{kpi.title}</p>
                <p className="text-2xl font-bold text-gray-800">{kpi.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: AP Status Grid */}
          <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Access Point Status</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {accessPoints.map((ap, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg shadow-sm">
                  <div className="flex justify-between items-center mb-2">
                    <p className="font-semibold text-gray-700">{ap.name}</p>
                    <StatusIndicator status={ap.status} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Users: <span className="font-medium text-gray-800">{ap.users}</span></p>
                    <p className="text-sm text-gray-500">Usage: <span className="font-medium text-gray-800">{ap.usage}</span></p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Alerts and Lists */}
          <div className="space-y-6">
            {/* Recent Alerts */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center"><FiAlertTriangle className="mr-2 text-red-500" />Recent Alerts</h2>
              <ul className="space-y-4">
                {alerts.map((alert, index) => (
                  <li key={index}>
                    <p className="text-gray-800">{alert.message}</p>
                    <p className="text-xs text-gray-400">{alert.time}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* High-Load Access Points */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center"><FiList className="mr-2 text-yellow-500" />High-Load APs</h2>
              <ul className="space-y-3">
                {highLoadAps.map((ap, index) => (
                  <li key={index} className="flex justify-between items-center">
                    <p className="text-gray-700">{ap.name}</p>
                    <p className="font-bold text-gray-800">{ap.users} users</p>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* 24-Hour Usage Trend (Placeholder) */}
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center"><FiBarChart2 className="mr-2 text-indigo-500" />24-Hour Usage Trend</h2>
                {/* For a real chart, use a library like Recharts or Chart.js */}
                <div className="text-center text-gray-400 py-10">
                    <p>[Chart Placeholder]</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>


    </div>
    
  );
};

export default Dashboard;
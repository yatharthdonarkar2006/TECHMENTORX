const ActivityDashboard = () => {
  // Mock data
  const stats = [
    { label: 'Total Therapies', value: 0, color: 'bg-blue-500' },
    { label: 'Completed', value: 0, color: 'bg-green-500' },
    { label: 'Ongoing', value: 0, color: 'bg-yellow-500' },
    { label: 'Missed/Cancelled', value: 0, color: 'bg-red-500' },
  ];

  return (
    <div className="bg-white shadow rounded-lg p-6 mb-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Activity Overview</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-100">
            <p className="text-sm text-gray-500">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
              <div className={`${stat.color} h-1.5 rounded-full`} style={{ width: '0%' }}></div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <h4 className="text-sm font-medium text-gray-700 mb-2">Upcoming Sessions</h4>
        <div className="bg-blue-50 p-3 rounded-md text-sm text-blue-700">
          No upcoming sessions scheduled.
        </div>
      </div>
    </div>
  );
};

export default ActivityDashboard;
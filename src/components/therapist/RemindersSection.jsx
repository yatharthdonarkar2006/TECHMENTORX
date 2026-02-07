const RemindersSection = () => {
    return (
        <div className="bg-white shadow rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Smart Reminders</h3>
            <ul className="space-y-3">
                <li className="flex items-start">
                    <div className="flex-shrink-0 h-2 w-2 mt-2 rounded-full bg-blue-500"></div>
                    <div className="ml-3">
                        <p className="text-sm font-medium text-gray-900">Upcoming Session: 2:00 PM</p>
                        <p className="text-xs text-gray-500">Video call with John Doe</p>
                    </div>
                </li>
                <li className="flex items-start">
                    <div className="flex-shrink-0 h-2 w-2 mt-2 rounded-full bg-yellow-500"></div>
                    <div className="ml-3">
                        <p className="text-sm font-medium text-gray-900">Pending Report Upload</p>
                        <p className="text-xs text-gray-500">Upload progress report for Charlie Brown</p>
                    </div>
                </li>
                 <li className="flex items-start">
                    <div className="flex-shrink-0 h-2 w-2 mt-2 rounded-full bg-red-500"></div>
                    <div className="ml-3">
                        <p className="text-sm font-medium text-gray-900">License Expiring Soon</p>
                        <p className="text-xs text-gray-500">Renew within 30 days to avoid account suspension.</p>
                    </div>
                </li>
            </ul>
        </div>
    );
};

export default RemindersSection;
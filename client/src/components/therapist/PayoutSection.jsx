const PayoutSection = () => {
    return (
        <div className="bg-white shadow rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Payout & Earnings</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-green-50 p-4 rounded-lg">
                    <p className="text-sm text-green-700">Total Earnings</p>
                    <p className="text-2xl font-bold text-green-900">₹0</p>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg">
                    <p className="text-sm text-yellow-700">Pending Payout</p>
                    <p className="text-2xl font-bold text-yellow-900">₹0</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm text-blue-700">Therapies Completed</p>
                    <p className="text-2xl font-bold text-blue-900">0</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                    <p className="text-sm text-purple-700">Avg. per Therapy</p>
                    <p className="text-2xl font-bold text-purple-900">₹0</p>
                </div>
            </div>
            
            <h4 className="text-sm font-medium text-gray-700 mb-2">Recent Payouts</h4>
            <div className="bg-gray-50 rounded-lg p-4 text-center text-sm text-gray-500">
                No payout history available.
            </div>
        </div>
    );
};

export default PayoutSection;
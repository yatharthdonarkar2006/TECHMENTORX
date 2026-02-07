const OutcomeInsights = () => {
    return (
        <div className="bg-white shadow rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Therapy Outcome Insights</h3>
            
            <div className="space-y-4">
                <div>
                    <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-700">Overall Therapy Success Rate</span>
                        <span className="font-medium text-green-600">88%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '88%' }}></div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-red-50 p-3 rounded-md border border-red-100">
                        <p className="text-xs font-bold text-red-800 uppercase">Dropout Risk</p>
                        <p className="text-sm text-red-700 mt-1">No data available yet.</p>
                    </div>
                    <div className="bg-green-50 p-3 rounded-md border border-green-100">
                        <p className="text-xs font-bold text-green-800 uppercase">High Improver</p>
                        <p className="text-sm text-green-700 mt-1">No data available yet.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OutcomeInsights;
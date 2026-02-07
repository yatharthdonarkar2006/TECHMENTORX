const GrowthInsights = () => {
    return (
        <div className="bg-white shadow rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Therapist Growth Insights</h3>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-purple-50 p-3 rounded-md">
                    <p className="text-xs text-purple-700">Best Performing Therapy</p>
                    <p className="text-sm font-bold text-purple-900">Physical Rehab</p>
                </div>
                <div className="bg-blue-50 p-3 rounded-md">
                    <p className="text-xs text-blue-700">Patient Retention</p>
                    <p className="text-sm font-bold text-blue-900">92%</p>
                </div>
            </div>

            <div>
                <p className="text-xs text-gray-500 uppercase font-semibold mb-2">Peak Working Hours</p>
                <div className="flex items-end space-x-1 h-20">
                    <div className="w-1/6 bg-gray-200 h-1/2 rounded-t"></div>
                    <div className="w-1/6 bg-blue-300 h-3/4 rounded-t"></div>
                    <div className="w-1/6 bg-blue-500 h-full rounded-t relative group">
                        <div className="absolute -top-6 left-0 bg-black text-white text-xs p-1 rounded opacity-0 group-hover:opacity-100">2pm</div>
                    </div>
                    <div className="w-1/6 bg-blue-400 h-4/5 rounded-t"></div>
                    <div className="w-1/6 bg-gray-200 h-1/3 rounded-t"></div>
                    <div className="w-1/6 bg-gray-200 h-1/4 rounded-t"></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>10am</span>
                    <span>12pm</span>
                    <span>2pm</span>
                    <span>4pm</span>
                    <span>6pm</span>
                    <span>8pm</span>
                </div>
            </div>
        </div>
    );
};

export default GrowthInsights;
const FeedbackSection = () => {
    return (
        <div className="bg-white shadow rounded-lg p-6 mb-6">
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Patient Feedback</h3>
                <div className="flex items-center bg-yellow-100 px-3 py-1 rounded-full">
                    <span className="text-yellow-500 mr-1">★</span>
                    <span className="font-bold text-yellow-800">4.8</span>
                </div>
            </div>
            
            <div className="space-y-4">
                <div className="border-b border-gray-100 pb-3">
                    <div className="flex justify-between mb-1">
                        <span className="font-medium text-sm">Sarah J.</span>
                        <span className="text-yellow-400 text-xs">★★★★★</span>
                    </div>
                    <p className="text-gray-600 text-sm">"Great session, really helped with my mobility."</p>
                </div>
                <div className="border-b border-gray-100 pb-3">
                    <div className="flex justify-between mb-1">
                        <span className="font-medium text-sm">Mike T.</span>
                        <span className="text-yellow-400 text-xs">★★★★☆</span>
                    </div>
                    <p className="text-gray-600 text-sm">"Good exercises, but internet connection was a bit unstable."</p>
                </div>
            </div>

            <div className="mt-4 bg-indigo-50 p-3 rounded-md">
                <p className="text-xs text-indigo-800 font-semibold">AI Improvement Suggestion:</p>
                <p className="text-xs text-indigo-700">Consider allowing 5 mins break between intense sets for elderly patients.</p>
            </div>
        </div>
    );
};

export default FeedbackSection;
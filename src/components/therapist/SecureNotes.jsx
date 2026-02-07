const SecureNotes = () => {
    return (
        <div className="bg-white shadow rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Secure Therapy Notes</h3>
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
                <div className="flex">
                    <div className="ml-3">
                        <p className="text-sm text-yellow-700">
                            Notes are encrypted and compliant with health data standards.
                        </p>
                    </div>
                </div>
            </div>
            <button className="w-full border-2 border-dashed border-gray-300 rounded-lg p-4 text-center text-gray-500 hover:border-blue-500 hover:text-blue-500 transition-colors">
                + Create New Session Note
            </button>
            <div className="mt-4 space-y-2">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
                    <span className="text-sm font-medium text-gray-700">Session #45 - Alice Smith</span>
                    <span className="text-xs text-gray-500">Oct 24, 2023</span>
                </div>
            </div>
        </div>
    );
};

export default SecureNotes;
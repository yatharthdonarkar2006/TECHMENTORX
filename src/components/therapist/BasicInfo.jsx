import { useState } from 'react';

const BasicInfo = ({ user }) => {
  const [status, setStatus] = useState(user?.therapistProfile?.availabilityStatus || 'online');

  return (
    <div className="bg-white shadow rounded-lg p-6 mb-6 flex flex-col md:flex-row items-center justify-between">
      <div className="flex items-center space-x-4">
        <div className="h-20 w-20 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
            {user?.therapistProfile?.profilePhoto ? (
                <img src={user.therapistProfile.profilePhoto} alt="Profile" className="h-full w-full object-cover" />
            ) : (
                <span className="text-2xl text-gray-500">{user?.fullName?.charAt(0) || 'T'}</span>
            )}
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{user?.fullName || 'Therapist Name'}</h2>
          <p className="text-gray-600">{user?.therapistProfile?.specialization || 'General Therapist'}</p>
          <div className="flex items-center mt-2 space-x-2">
            <span className={`px-2 py-1 text-xs rounded-full ${user?.therapistProfile?.verificationStatus === 'verified' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
              {user?.therapistProfile?.verificationStatus === 'verified' ? 'Verified Professional' : 'Verification Pending'}
            </span>
            <div className="flex items-center bg-gray-100 rounded-full px-2 py-1">
                <div className={`h-2 w-2 rounded-full mr-2 ${status === 'online' ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                <select 
                    value={status} 
                    onChange={(e) => setStatus(e.target.value)}
                    className="bg-transparent text-xs border-none focus:ring-0 p-0 text-gray-700"
                >
                    <option value="online">Online</option>
                    <option value="offline">Offline</option>
                </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BasicInfo;
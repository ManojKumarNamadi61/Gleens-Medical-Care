import { useState } from 'react';
import { FlaskConical, Clock, CheckCircle, AlertCircle, Download, Search } from 'lucide-react';

export default function LabCoordination() {
  const [filterStatus, setFilterStatus] = useState('all');

  const labTests = [
    {
      id: 'LAB-001',
      testName: 'Complete Blood Count (CBC)',
      patientId: 'PT-001',
      patientName: 'John Smith',
      doctor: 'Dr. Sarah Johnson',
      requestDate: '2024-12-16',
      sampleCollected: true,
      collectionTime: '09:30 AM',
      status: 'in-progress',
      expectedDelivery: '2024-12-16 02:00 PM',
      priority: 'normal',
    },
    {
      id: 'LAB-002',
      testName: 'Lipid Profile',
      patientId: 'PT-001',
      patientName: 'John Smith',
      doctor: 'Dr. Sarah Johnson',
      requestDate: '2024-12-16',
      sampleCollected: true,
      collectionTime: '09:30 AM',
      status: 'in-progress',
      expectedDelivery: '2024-12-16 03:00 PM',
      priority: 'normal',
    },
    {
      id: 'LAB-003',
      testName: 'HbA1c Test',
      patientId: 'PT-003',
      patientName: 'Robert Wilson',
      doctor: 'Dr. Michael Chen',
      requestDate: '2024-12-16',
      sampleCollected: false,
      collectionTime: null,
      status: 'pending-collection',
      expectedDelivery: '2024-12-17 11:00 AM',
      priority: 'high',
    },
    {
      id: 'LAB-004',
      testName: 'Thyroid Function Test',
      patientId: 'PT-004',
      patientName: 'Lisa Anderson',
      doctor: 'Dr. Priya Patel',
      requestDate: '2024-12-15',
      sampleCollected: true,
      collectionTime: '2024-12-15 10:00 AM',
      status: 'ready',
      expectedDelivery: '2024-12-16 09:00 AM',
      priority: 'normal',
      reportUrl: '#',
    },
    {
      id: 'LAB-005',
      testName: 'Kidney Function Test',
      patientId: 'PT-005',
      patientName: 'Michael Brown',
      doctor: 'Dr. James Wilson',
      requestDate: '2024-12-15',
      sampleCollected: true,
      collectionTime: '2024-12-15 11:30 AM',
      status: 'ready',
      expectedDelivery: '2024-12-16 10:00 AM',
      priority: 'normal',
      reportUrl: '#',
    },
  ];

  const filteredTests = filterStatus === 'all' 
    ? labTests 
    : labTests.filter(test => test.status === filterStatus);

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      'pending-collection': 'bg-yellow-100 text-yellow-700',
      'in-progress': 'bg-[#fde9df] text-[#a8502a]',
      'ready': 'bg-green-100 text-green-700',
      'delivered': 'bg-gray-100 text-gray-700',
    };
    return colors[status] || 'bg-gray-100 text-gray-700';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending-collection':
        return <AlertCircle className="w-5 h-5 text-yellow-600" />;
      case 'in-progress':
        return <Clock className="w-5 h-5 text-[#E0773B]" />;
      case 'ready':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      default:
        return <FlaskConical className="w-5 h-5 text-gray-600" />;
    }
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 min-h-screen bg-white">
      <div className="mb-6 md:mb-8 mt-16 lg:mt-0">
        <h1 className="text-xl md:text-2xl lg:text-3xl text-gray-900 mb-2">Lab Coordination</h1>
        <p className="text-sm md:text-base text-gray-600">Track and manage laboratory test requests</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Total Tests</div>
            <FlaskConical className="w-5 h-5 text-[#E0773B]" />
          </div>
          <div className="text-3xl text-gray-900">{labTests.length}</div>
        </div>

        <div className="bg-yellow-50 rounded-xl border border-yellow-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-yellow-700">Pending Collection</div>
            <AlertCircle className="w-5 h-5 text-yellow-600" />
          </div>
          <div className="text-3xl text-yellow-900">
            {labTests.filter(t => t.status === 'pending-collection').length}
          </div>
        </div>

        <div className="bg-[#fde9df] rounded-xl border border-[#fbd0be] p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-[#a8502a]">In Progress</div>
            <Clock className="w-5 h-5 text-[#E0773B]" />
          </div>
          <div className="text-3xl text-[#E0773B]">
            {labTests.filter(t => t.status === 'in-progress').length}
          </div>
        </div>

        <div className="bg-green-50 rounded-xl border border-green-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-green-700">Ready</div>
            <CheckCircle className="w-5 h-5 text-green-600" />
          </div>
          <div className="text-3xl text-green-900">
            {labTests.filter(t => t.status === 'ready').length}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
        <div className="flex items-center gap-4 flex-wrap">
          <label className="text-sm text-gray-700">Filter by Status:</label>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filterStatus === 'all'
                  ? 'bg-[#E0773B] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Tests ({labTests.length})
            </button>
            <button
              onClick={() => setFilterStatus('pending-collection')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filterStatus === 'pending-collection'
                  ? 'bg-yellow-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Pending Collection ({labTests.filter(t => t.status === 'pending-collection').length})
            </button>
            <button
              onClick={() => setFilterStatus('in-progress')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filterStatus === 'in-progress'
                  ? 'bg-[#E0773B] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              In Progress ({labTests.filter(t => t.status === 'in-progress').length})
            </button>
            <button
              onClick={() => setFilterStatus('ready')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filterStatus === 'ready'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Ready ({labTests.filter(t => t.status === 'ready').length})
            </button>
          </div>
        </div>
      </div>

      {/* Lab Tests List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-gray-900">Laboratory Tests</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {filteredTests.map((test) => (
            <div key={test.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-start gap-6">
                {/* Status Icon */}
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  test.priority === 'high' ? 'bg-red-100 border-2 border-red-400' : 'bg-gray-100'
                }`}>
                  {getStatusIcon(test.status)}
                </div>

                {/* Test Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-gray-900">{test.testName}</h3>
                        {test.priority === 'high' && (
                          <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            Priority
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-gray-600 mb-1">
                        Patient: {test.patientName} ({test.patientId})
                      </div>
                      <div className="text-sm text-gray-600">
                        Requested by: {test.doctor} • Test ID: {test.id}
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs whitespace-nowrap ${getStatusColor(test.status)}`}>
                      {test.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg mb-4">
                    <div>
                      <div className="text-xs text-gray-600 mb-1">Request Date</div>
                      <div className="text-sm text-gray-900">{test.requestDate}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-600 mb-1">Sample Collection</div>
                      {test.sampleCollected ? (
                        <div className="text-sm text-green-600 flex items-center gap-1">
                          <CheckCircle className="w-4 h-4" />
                          {test.collectionTime}
                        </div>
                      ) : (
                        <div className="text-sm text-yellow-600 flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          Pending
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="text-xs text-gray-600 mb-1">Expected Delivery</div>
                      <div className="text-sm text-gray-900">{test.expectedDelivery}</div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    {test.status === 'pending-collection' && (
                      <button className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors text-sm">
                        Mark Sample Collected
                      </button>
                    )}

                    {test.status === 'in-progress' && (
                      <button className="px-4 py-2 bg-[#E0773B] text-white rounded-lg hover:bg-[#c96632] transition-colors text-sm">
                        Check Progress
                      </button>
                    )}

                    {test.status === 'ready' && (
                      <>
                        <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm flex items-center gap-2">
                          <Download className="w-4 h-4" />
                          Download Report
                        </button>
                        <button className="px-4 py-2 bg-[#E0773B] text-white rounded-lg hover:bg-[#c96632] transition-colors text-sm">
                          Notify Patient
                        </button>
                      </>
                    )}

                    <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredTests.length === 0 && (
          <div className="text-center py-12">
            <FlaskConical className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No lab tests found with this status</p>
          </div>
        )}
      </div>
    </div>
  );
}
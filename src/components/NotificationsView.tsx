import { Bell, Calendar, AlertCircle, Eye, Edit, Trash2 } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { useState } from 'react';

export default function NotificationsView() {
  const { notifications, deleteNotification } = useAppData();
  const [query, setQuery] = useState('');

  const filtered = notifications.filter(n =>
    n.title.toLowerCase().includes(query.toLowerCase()) ||
    n.message.toLowerCase().includes(query.toLowerCase()) ||
    n.audience.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="p-4 md:p-6 lg:p-8 min-h-screen bg-white">
      <div className="flex items-center justify-between mb-6 mt-16 lg:mt-0">
        <div>
          <h1 className="text-2xl text-gray-900">Customize Notifications</h1>
          <p className="text-sm text-gray-600">Manage templates and scheduled messages</p>
        </div>
        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Search Properties"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-md w-64"
          />
          <button className="px-4 py-2 bg-[#10B981] text-white rounded-md">Create Notifications</button>
        </div>
      </div>

      <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#f8fafb] border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left">Title</th>
                <th className="px-4 py-3 text-left">Message Preview</th>
                <th className="px-4 py-3 text-left">Audience</th>
                <th className="px-4 py-3 text-left">Channel</th>
                <th className="px-4 py-3 text-left">Scheduled / Sent Time</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(n => (
                <tr key={n.id} className="hover:bg-gray-50">
                  <td className="px-4 py-4">{n.title}</td>
                  <td className="px-4 py-4 text-gray-600">{n.message.length > 50 ? n.message.slice(0, 50) + '...' : n.message}</td>
                  <td className="px-4 py-4">{n.audience}</td>
                  <td className="px-4 py-4">{n.channel}</td>
                  <td className="px-4 py-4">{n.scheduledTime || n.sentTime || '-'}</td>
                  <td className="px-4 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${n.status === 'Delivered' || n.status === 'Sent' ? 'bg-green-50 text-green-700' : n.status === 'Scheduled' ? 'bg-yellow-50 text-yellow-700' : 'bg-red-50 text-red-700'}`}>
                      {n.status}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <button title="View" className="text-gray-600 hover:text-gray-900"><Eye className="w-4 h-4" /></button>
                      <button title="Edit" className="text-gray-600 hover:text-gray-900"><Edit className="w-4 h-4" /></button>
                      <button title="Delete" onClick={() => deleteNotification(n.id)} className="text-red-500 hover:text-red-700"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
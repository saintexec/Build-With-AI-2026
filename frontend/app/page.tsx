import { Activity, Clock, MessageSquare, CheckCircle } from 'lucide-react';

const mockActivities = [
  {
    id: 1,
    type: 'match',
    user: 'Alex Chen',
    action: 'was matched with',
    target: 'Global Tech Innovation Programme',
    time: '2 hours ago',
    icon: Activity,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
  },
  {
    id: 2,
    type: 'milestone',
    user: 'Elena Rodriguez',
    action: 'completed milestone',
    target: 'Q3 Partnership Agreement',
    time: '4 hours ago',
    icon: CheckCircle,
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
  },
  {
    id: 3,
    type: 'comment',
    user: 'David Kim',
    action: 'commented on',
    target: 'Ecosystem Graph Beta',
    time: '5 hours ago',
    icon: MessageSquare,
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
  },
  {
    id: 4,
    type: 'system',
    user: 'System',
    action: 'processed',
    target: '1,240 new data points for smart matching',
    time: '12 hours ago',
    icon: Clock,
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
  },
];

export default function ActivityFeed() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Activity Feed</h1>
        <p className="mt-1 text-sm text-gray-500">
          Stay updated with the latest events and milestones across your network.
        </p>
      </div>

      <div className="bg-white shadow-sm border border-gray-200 rounded-lg overflow-hidden">
        <ul role="list" className="divide-y divide-gray-200">
          {mockActivities.map((activity) => (
            <li key={activity.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-start space-x-4">
                <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${activity.iconBg}`}>
                  <activity.icon className={`h-5 w-5 ${activity.iconColor}`} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-gray-900">
                    {activity.user}{' '}
                    <span className="font-normal text-gray-500">{activity.action}</span>{' '}
                    <span className="font-semibold text-gray-900">{activity.target}</span>
                  </p>
                  <p className="text-sm text-gray-500 mt-1">{activity.time}</p>
                </div>
                <div>
                  <button className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors">
                    View
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

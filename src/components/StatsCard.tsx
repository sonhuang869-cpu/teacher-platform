import { TrendingUpIcon } from '@/icons';

interface StatsCardProps {
  title: string;
  value: string | number;
  trend?: number;
  icon: React.ReactNode;
  iconBgColor?: string;
}

export default function StatsCard({
  title,
  value,
  trend,
  icon,
  iconBgColor = 'bg-primary-100',
}: StatsCardProps) {
  return (
    <div className="card">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {trend !== undefined && (
            <div className="flex items-center gap-1 mt-2">
              <TrendingUpIcon
                size={16}
                className={trend >= 0 ? 'text-green-500' : 'text-red-500 rotate-180'}
              />
              <span className={`text-sm ${trend >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {trend >= 0 ? '+' : ''}{trend}%
              </span>
              <span className="text-sm text-gray-400">vs mês anterior</span>
            </div>
          )}
        </div>
        <div className={`${iconBgColor} p-3 rounded-xl`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

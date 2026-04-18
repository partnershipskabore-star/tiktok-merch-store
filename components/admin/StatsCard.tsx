interface Stat {
  title: string;
  value: string;
  change: string;
  icon: string;
}

export function StatsCard({ stat }: { stat: Stat }) {
  const isPositive = stat.change.startsWith('+');
  
  return (
    <div className="bg-tiktok-dark rounded-lg p-6 border border-tiktok-purple">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-400 text-sm">{stat.title}</p>
          <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
          <p className={`text-sm mt-2 ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
            {stat.change} from last month
          </p>
        </div>
        <div className="text-3xl">{stat.icon}</div>
      </div>
    </div>
  );
}
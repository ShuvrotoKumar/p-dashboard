'use client';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: string;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color }) => {
  const getLink = () => {
    if (title === 'Total Employees' || title === 'Active Employees') {
      return '/employees';
    }
    if (title === 'Departments') {
      return '/employees';
    }
    return '#';
  };

  return (
    <a
      href={getLink()}
      className={`glass-card rounded-xl shadow-lg p-6 border-l-4 ${color} hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer block`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
        </div>
        <div className="text-4xl">{icon}</div>
      </div>
      <div className="mt-3 text-xs text-blue-600 font-medium flex items-center">
        View Details →
      </div>
    </a>
  );
};

interface DashboardStatsProps {
  totalEmployees?: number;
  activeEmployees?: number;
  departments?: number;
}

export const DashboardStats: React.FC<DashboardStatsProps> = ({
  totalEmployees = 0,
  activeEmployees = 0,
  departments = 0,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <StatCard
        title="Total Employees"
        value={totalEmployees}
        icon="👥"
        color="border-blue-500"
      />
      <StatCard
        title="Active Employees"
        value={activeEmployees}
        icon="✅"
        color="border-green-500"
      />
      <StatCard
        title="Departments"
        value={departments}
        icon="🏢"
        color="border-purple-500"
      />
    </div>
  );
};

'use client';

import { useAppSelector } from '@/lib/hooks';
import { useGetEmployeesQuery } from '@/lib/features/api/apiSlice';
import { DashboardStats, LoadingSpinner, Alert } from '@/components';

export default function DashboardPage() {
  const { user } = useAppSelector((state) => state.auth);
  
  // Fetch employees data for stats (only if admin)
  const { data, isLoading, error } = useGetEmployeesQuery(
    { page: 1, limit: 1000 },
    { skip: user?.role !== 'admin' }
  );

  const employees = data?.data?.employees || [];
  const totalEmployees = employees.length;
  const activeEmployees = employees.filter(emp => emp.status === 'active').length;
  const departments = new Set(employees.map(emp => emp.department)).size;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Welcome to your employee management dashboard
        </p>
      </div>

      {user?.role === 'admin' ? (
        <>
          {isLoading ? (
            <div className="flex justify-center py-12">
              <LoadingSpinner size="lg" />
            </div>
          ) : error ? (
            <Alert
              type="error"
              message="Failed to load dashboard statistics"
            />
          ) : (
            <DashboardStats
              totalEmployees={totalEmployees}
              activeEmployees={activeEmployees}
              departments={departments}
            />
          )}

          <div className="glass-card rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Quick Actions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a
                href="/employees"
                className="p-4 border border-gray-200 rounded-xl hover:border-blue-500 hover:shadow-xl transition-all transform hover:-translate-y-1 glass-card"
              >
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">👥</span>
                  <div>
                    <h3 className="font-semibold text-gray-900">Manage Employees</h3>
                    <p className="text-sm text-gray-600">View and manage all employees</p>
                  </div>
                </div>
              </a>
              <a
                href="/employees/new"
                className="p-4 border border-gray-200 rounded-xl hover:border-blue-500 hover:shadow-xl transition-all transform hover:-translate-y-1 glass-card"
              >
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">➕</span>
                  <div>
                    <h3 className="font-semibold text-gray-900">Add Employee</h3>
                    <p className="text-sm text-gray-600">Create a new employee record</p>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </>
      ) : (
        <div className="glass-card rounded-2xl shadow-xl p-8 text-center">
          <div className="text-6xl mb-4">👤</div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            Welcome, {user?.email}
          </h2>
          <p className="text-gray-600 mb-6">
            You are logged in as a regular user. Access your profile to view your information.
          </p>
          <a
            href="/profile"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            View My Profile
          </a>
        </div>
      )}
    </div>
  );
}

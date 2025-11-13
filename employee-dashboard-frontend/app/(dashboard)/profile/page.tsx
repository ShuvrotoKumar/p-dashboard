'use client';

import { useGetProfileQuery } from '@/lib/features/api/apiSlice';
import { LoadingSpinner, Alert } from '@/components';

export default function ProfilePage() {
  const { data, isLoading, error } = useGetProfileQuery();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !data?.data) {
    return (
      <div className="space-y-6">
        <Alert type="error" message="Failed to load profile information" />
      </div>
    );
  }

  const { user, employee } = data.data;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
        <p className="text-gray-600 mt-2">View your account and employee information</p>
      </div>

      {/* User Account Information */}
      <div className="glass-card rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Account Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-600">Email</label>
            <p className="mt-1 text-gray-900">{user.email}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600">Role</label>
            <p className="mt-1">
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium capitalize">
                {user.role}
              </span>
            </p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600">User ID</label>
            <p className="mt-1 text-gray-900 font-mono text-sm">{user.id}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600">Employee ID</label>
            <p className="mt-1 text-gray-900 font-mono text-sm">{user.employeeId || 'N/A'}</p>
          </div>
        </div>
      </div>

      {/* Employee Information */}
      {employee ? (
        <div className="glass-card rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Employee Information</h2>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-600">First Name</label>
                <p className="mt-1 text-gray-900">{employee.firstName}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600">Last Name</label>
                <p className="mt-1 text-gray-900">{employee.lastName}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-600">Email</label>
                <p className="mt-1 text-gray-900">{employee.email}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600">Phone</label>
                <p className="mt-1 text-gray-900">{employee.phone || 'N/A'}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-600">Department</label>
                <p className="mt-1 text-gray-900">{employee.department || 'N/A'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600">Role</label>
                <p className="mt-1 text-gray-900">{employee.role || 'N/A'}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-600">Salary</label>
                <p className="mt-1 text-gray-900">
                  ${employee.salary?.toLocaleString() || 'N/A'}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600">Hire Date</label>
                <p className="mt-1 text-gray-900">
                  {employee.hireDate
                    ? new Date(employee.hireDate).toLocaleDateString()
                    : 'N/A'}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600">Status</label>
                <p className="mt-1">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      employee.status === 'active'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {employee.status}
                  </span>
                </p>
              </div>
            </div>

            {employee.address && (
              <div className="border-t pt-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Address</h3>
                <div className="space-y-2">
                  <p className="text-gray-900">{employee.address.street || 'N/A'}</p>
                  <p className="text-gray-900">
                    {employee.address.city && employee.address.state
                      ? `${employee.address.city}, ${employee.address.state} ${employee.address.zipCode}`
                      : 'N/A'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="glass-card rounded-xl shadow-lg p-6">
          <Alert
            type="info"
            message="No employee record found for this account"
          />
        </div>
      )}
    </div>
  );
}

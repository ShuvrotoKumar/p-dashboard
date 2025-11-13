'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import {
  useGetEmployeeByIdQuery,
  useUpdateEmployeeMutation,
} from '@/lib/features/api/apiSlice';
import { EmployeeForm, Alert, LoadingSpinner, ProtectedRoute } from '@/components';
import { Employee } from '@/types';

export default function EditEmployeePage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const { data, isLoading: isFetching, error: fetchError } = useGetEmployeeByIdQuery(id);
  const [updateEmployee, { isLoading: isUpdating }] = useUpdateEmployeeMutation();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const employee = data?.data?.employee;

  const handleSubmit = async (formData: Partial<Employee>) => {
    setError(null);
    setSuccess(false);
    try {
      await updateEmployee({ id, data: formData }).unwrap();
      setSuccess(true);
      setTimeout(() => {
        router.push('/employees');
      }, 1500);
    } catch (err: any) {
      setError(err?.data?.error?.message || 'Failed to update employee');
    }
  };

  if (isFetching) {
    return (
      <ProtectedRoute requireAdmin>
        <div className="flex justify-center items-center min-h-screen">
          <LoadingSpinner size="lg" />
        </div>
      </ProtectedRoute>
    );
  }

  if (fetchError || !employee) {
    return (
      <ProtectedRoute requireAdmin>
        <div className="max-w-4xl mx-auto space-y-6">
          <Alert type="error" message="Employee not found" />
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute requireAdmin>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Edit Employee</h1>
          <p className="text-gray-600 mt-2">
            Update employee information for {employee.firstName} {employee.lastName}
          </p>
        </div>

        {success && (
          <Alert
            type="success"
            message="Employee updated successfully! Redirecting..."
          />
        )}

        {error && (
          <Alert type="error" message={error} onClose={() => setError(null)} />
        )}

        <div className="glass-card rounded-xl shadow-lg p-6">
          <EmployeeForm
            mode="edit"
            employee={employee}
            onSubmit={handleSubmit}
            isLoading={isUpdating}
          />
        </div>
      </div>
    </ProtectedRoute>
  );
}

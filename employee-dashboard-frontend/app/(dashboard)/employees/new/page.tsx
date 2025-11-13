'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCreateEmployeeMutation } from '@/lib/features/api/apiSlice';
import { EmployeeForm, Alert, ProtectedRoute } from '@/components';
import { Employee } from '@/types';

export default function NewEmployeePage() {
  const router = useRouter();
  const [createEmployee, { isLoading }] = useCreateEmployeeMutation();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (data: Partial<Employee>) => {
    setError(null);
    try {
      await createEmployee(data).unwrap();
      router.push('/employees');
    } catch (err: any) {
      setError(err?.data?.error?.message || 'Failed to create employee');
    }
  };

  return (
    <ProtectedRoute requireAdmin>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Add New Employee</h1>
          <p className="text-gray-600 mt-2">
            Fill in the employee information below
          </p>
        </div>

        {error && (
          <Alert type="error" message={error} onClose={() => setError(null)} />
        )}

        <div className="glass-card rounded-xl shadow-lg p-6">
          <EmployeeForm
            mode="create"
            onSubmit={handleSubmit}
            isLoading={isLoading}
          />
        </div>
      </div>
    </ProtectedRoute>
  );
}

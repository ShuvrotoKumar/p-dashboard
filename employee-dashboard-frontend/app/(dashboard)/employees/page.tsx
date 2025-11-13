'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  useGetEmployeesQuery,
  useDeleteEmployeeMutation,
} from '@/lib/features/api/apiSlice';
import {
  EmployeeTable,
  SearchBar,
  FilterPanel,
  Button,
  Modal,
  Alert,
} from '@/components';

export default function EmployeesPage() {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [role, setRole] = useState('');
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const { data, isLoading, error } = useGetEmployeesQuery({
    page,
    limit: 10,
    search,
    department,
    role,
  });

  const [deleteEmployee, { isLoading: isDeleting }] = useDeleteEmployeeMutation();

  const employees = data?.data?.employees || [];
  const pagination = data?.data?.pagination || { page: 1, totalPages: 1, total: 0 };

  const handleSearch = useCallback((searchTerm: string) => {
    setSearch(searchTerm);
    setPage(1);
  }, []);

  const handleDepartmentChange = (dept: string) => {
    setDepartment(dept);
    setPage(1);
  };

  const handleRoleChange = (r: string) => {
    setRole(r);
    setPage(1);
  };

  const handleClearFilters = () => {
    setDepartment('');
    setRole('');
    setPage(1);
  };


  const handleEdit = (id: string) => {
    router.push(`/employees/${id}`);
  };

  const handleDeleteClick = (id: string) => {
    setEmployeeToDelete(id);
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!employeeToDelete) return;

    try {
      await deleteEmployee(employeeToDelete).unwrap();
      setSuccessMessage('Employee deleted successfully');
      setDeleteModalOpen(false);
      setEmployeeToDelete(null);
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err: any) {
      console.error('Failed to delete employee:', err);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteModalOpen(false);
    setEmployeeToDelete(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Employees</h1>
          <p className="text-gray-600 mt-1">
            Manage your employee records ({pagination.total} total)
          </p>
        </div>
        <Button onClick={() => router.push('/employees/new')}>
          Add Employee
        </Button>
      </div>

      {successMessage && (
        <Alert
          type="success"
          message={successMessage}
          onClose={() => setSuccessMessage(null)}
        />
      )}

      {error && (
        <Alert type="error" message="Failed to load employees" />
      )}

      <div className="glass-card rounded-xl shadow-lg p-6 space-y-4">
        <SearchBar
          onSearch={handleSearch}
          placeholder="Search by name, email, or ID..."
        />

        <FilterPanel
          department={department}
          role={role}
          onDepartmentChange={handleDepartmentChange}
          onRoleChange={handleRoleChange}
          onClearFilters={handleClearFilters}
        />
      </div>

      <div className="glass-card rounded-xl shadow-lg p-6">
        <EmployeeTable
          employees={employees}
          isLoading={isLoading}
          onEdit={handleEdit}
          onDelete={handleDeleteClick}
          currentPage={pagination.page}
          totalPages={pagination.totalPages}
          onPageChange={setPage}
        />
      </div>

      <Modal
        isOpen={deleteModalOpen}
        onClose={handleDeleteCancel}
        title="Confirm Delete"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Are you sure you want to delete this employee? This action cannot be undone.
          </p>
          <div className="flex justify-end space-x-2">
            <Button variant="secondary" onClick={handleDeleteCancel}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={handleDeleteConfirm}
              disabled={isDeleting}
            >
              {isDeleting ? 'Deleting...' : 'Delete'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

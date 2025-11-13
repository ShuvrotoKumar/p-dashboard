'use client';

import { Select, Button } from '@/components';

interface FilterPanelProps {
  department: string;
  role: string;
  onDepartmentChange: (department: string) => void;
  onRoleChange: (role: string) => void;
  onClearFilters: () => void;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  department,
  role,
  onDepartmentChange,
  onRoleChange,
  onClearFilters,
}) => {
  const departmentOptions = [
    { value: '', label: 'All Departments' },
    { value: 'Engineering', label: 'Engineering' },
    { value: 'Marketing', label: 'Marketing' },
    { value: 'Sales', label: 'Sales' },
    { value: 'HR', label: 'HR' },
    { value: 'Finance', label: 'Finance' },
  ];

  const roleOptions = [
    { value: '', label: 'All Roles' },
    { value: 'Software Engineer', label: 'Software Engineer' },
    { value: 'Senior Software Engineer', label: 'Senior Software Engineer' },
    { value: 'Manager', label: 'Manager' },
    { value: 'Director', label: 'Director' },
    { value: 'Analyst', label: 'Analyst' },
  ];

  return (
    <div className="flex flex-wrap gap-4 items-end">
      <div className="flex-1 min-w-[200px]">
        <Select
          label="Department"
          options={departmentOptions}
          value={department}
          onChange={(e) => onDepartmentChange(e.target.value)}
        />
      </div>
      <div className="flex-1 min-w-[200px]">
        <Select
          label="Role"
          options={roleOptions}
          value={role}
          onChange={(e) => onRoleChange(e.target.value)}
        />
      </div>
      <Button variant="secondary" onClick={onClearFilters}>
        Clear Filters
      </Button>
    </div>
  );
};

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { EmployeesState, Employee } from '@/types';

const initialState: EmployeesState = {
  list: [],
  currentEmployee: null,
  loading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
  },
  filters: {
    search: '',
    department: '',
    role: '',
  },
};

const employeesSlice = createSlice({
  name: 'employees',
  initialState,
  reducers: {
    setEmployees: (state, action: PayloadAction<Employee[]>) => {
      state.list = action.payload;
    },
    setCurrentEmployee: (state, action: PayloadAction<Employee | null>) => {
      state.currentEmployee = action.payload;
    },
    addEmployee: (state, action: PayloadAction<Employee>) => {
      state.list.push(action.payload);
    },
    updateEmployee: (state, action: PayloadAction<Employee>) => {
      const index = state.list.findIndex(emp => emp.id === action.payload.id);
      if (index !== -1) {
        state.list[index] = action.payload;
      }
    },
    removeEmployee: (state, action: PayloadAction<string>) => {
      state.list = state.list.filter(emp => emp.id !== action.payload);
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setPagination: (
      state,
      action: PayloadAction<{ page: number; limit: number; total: number }>
    ) => {
      state.pagination = action.payload;
    },

    setFilters: (
      state,
      action: PayloadAction<{ search?: string; department?: string; role?: string }>
    ) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = {
        search: '',
        department: '',
        role: '',
      };
    },
  },
});

export const {
  setEmployees,
  setCurrentEmployee,
  addEmployee,
  updateEmployee,
  removeEmployee,
  setLoading,
  setError,
  setPagination,
  setFilters,
  clearFilters,
} = employeesSlice.actions;

export default employeesSlice.reducer;

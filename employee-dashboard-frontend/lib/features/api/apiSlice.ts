import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Employee, User } from '@/types';
import { RootState } from '@/lib/store';

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API_URL,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.token;
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery,
  tagTypes: ['Employee', 'User'],
  endpoints: (builder) => ({
    // Auth endpoints
    login: builder.mutation<
      { success: boolean; data: { token: string; user: User } },
      { email: string; password: string }
    >({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
    }),

    getProfile: builder.query<
      { success: boolean; data: { user: User; employee: Employee | null } },
      void
    >({
      query: () => '/auth/profile',
      providesTags: ['User'],
    }),

    // Employee endpoints
    getEmployees: builder.query<
      {
        success: boolean;
        data: {
          employees: Employee[];
          pagination: { page: number; limit: number; total: number; totalPages: number };
        };
      },
      { page?: number; limit?: number; search?: string; department?: string; role?: string }
    >({
      query: (params) => ({
        url: '/employees',
        params,
      }),
      providesTags: ['Employee'],
    }),


    getEmployeeById: builder.query<
      { success: boolean; data: { employee: Employee } },
      string
    >({
      query: (id) => `/employees/${id}`,
      providesTags: (result, error, id) => [{ type: 'Employee', id }],
    }),

    createEmployee: builder.mutation<
      { success: boolean; data: { employee: Employee } },
      Partial<Employee>
    >({
      query: (employee) => ({
        url: '/employees',
        method: 'POST',
        body: employee,
      }),
      invalidatesTags: ['Employee'],
    }),

    updateEmployee: builder.mutation<
      { success: boolean; data: { employee: Employee } },
      { id: string; data: Partial<Employee> }
    >({
      query: ({ id, data }) => ({
        url: `/employees/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Employee', id }, 'Employee'],
    }),

    deleteEmployee: builder.mutation<
      { success: boolean; data: { message: string } },
      string
    >({
      query: (id) => ({
        url: `/employees/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Employee'],
    }),
  }),
});

export const {
  useLoginMutation,
  useGetProfileQuery,
  useGetEmployeesQuery,
  useGetEmployeeByIdQuery,
  useCreateEmployeeMutation,
  useUpdateEmployeeMutation,
  useDeleteEmployeeMutation,
} = apiSlice;

import { api } from './apiSlice';

export const identityApi = api.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (body: { email: string; password: string }) => ({
        url: '/identity/login',
        method: 'POST',
        body,
      }),
    }),
    registerUser: builder.mutation({
      query: (body: { email: string; name: string; password: string; role: string }) => ({
        url: '/identity/register',
        method: 'POST',
        body,
      }),
    }),
    getUser: builder.query({
      query: (userId: string) => `/identity/users/${userId}`,
      providesTags: ['User'],
    }),
  }),
});

export const studentsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    registerStudent: builder.mutation({
      query: (body: {
        name: string; age: number; gender: string; grade: number; school: string;
        country: string; state: string; district: string; address: string;
        preferredLanguage: string; learningStyle: string; userId: string;
      }) => ({
        url: '/students/register',
        method: 'POST',
        body,
      }),
    }),
    getStudent: builder.query({
      query: (studentId: string) => `/students/${studentId}`,
      providesTags: ['Student'],
    }),
  }),
});

export const tutorsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    registerTutor: builder.mutation({
      query: (body: {
        name: string; email: string; phone: string; subjects: string[];
        experienceYears: number; documentUrls: string[]; userId: string;
      }) => ({
        url: '/tutors/register',
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const { useLoginMutation, useRegisterUserMutation, useGetUserQuery } = identityApi;
export const { useRegisterStudentMutation, useGetStudentQuery } = studentsApi;
export const { useRegisterTutorMutation } = tutorsApi;

import { createApi, fetchBaseQuery } 
from "@reduxjs/toolkit/query/react";

export interface Todo {
  id: string;  
  title: string;
  completed: boolean;
}

export const todoApi = createApi({
  reducerPath: "todos",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://698e217aaded595c25312913.mockapi.io",  
  }),
  tagTypes: ["Todos"],

  endpoints: (builder) => ({

   
    getAllTasks: builder.query<Todo[], void>({
      query: () => "/todos",
      providesTags: ["Todos"],
    }),


    addTask: builder.mutation<Todo, Partial<Todo>>({
      query: (body) => ({
        url: "/todos",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Todos"],
    }),


    updateTask: builder.mutation<Todo, Todo>({
      query: (todo) => ({
        url: `/todos/${todo.id}`,
        method: "PUT",
        body: todo,
      }),
      invalidatesTags: ["Todos"],
    }),


    deleteTask: builder.mutation<void, string>({  
      query: (id) => ({
        url: `/todos/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Todos"],
    }),

  }),
});

export const {
  useGetAllTasksQuery,
  useAddTaskMutation,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
} = todoApi;

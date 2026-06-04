import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

// Define a type for the slice state
interface TaskType {
  id: number | null;
  title: string | null;
  description: string | null;
}

  

// Define the initial state using that type
const initialState: TaskType[] = [];

export const taskSlice = createSlice({
  name: 'task',
  initialState,
  reducers: {
    // Action to set task details and mark as active
     addTask: (state, action: PayloadAction<TaskType>) => {
      state.push(action.payload);
    },

    updateTask: (state, action: PayloadAction<Partial<TaskType> & { id:  number }>) => {
      const index = state.findIndex(task => task.id === action.payload.id);
      if (index !== -1) {
        state[index] = { ...state[index], ...action.payload };
      }
    },

    // Action to delete current task
    deleteTask: (state, action: PayloadAction<number>) => {
      return state.filter(task => task.id !== action.payload);
    },


    // Action to clear all task details 
    clearAllTask: () => {
      return [];
    },

  },
});

export const { addTask, updateTask, deleteTask, clearAllTask } = taskSlice.actions;
export default taskSlice.reducer;
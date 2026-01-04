import { createStoreDIY } from "./shared/createStore";

type Task = {
  text: string;
  id: number;
};

type TaskStore = {
  tasks: Task[];
  addTask: (text: string) => void;
};

export const taskStore = createStoreDIY<TaskStore>((set, get) => ({
  tasks: [],
  addTask: (text: string) => {
    const { tasks } = get();
    set({
      tasks: [...tasks, { text, id: tasks.length + 1 }],
    });
  },
}));

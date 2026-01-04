import { createStore } from "zustand";



export const taskStore = 

taskStore.getState();
taskStore.getInitialState();
taskStore.setState({ tasks: [] });
taskStore.subscribe((state, prevState) => console.log(state.tasks));

const countStore = createStore<number>(() => 0);

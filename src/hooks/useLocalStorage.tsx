import { useEffect, useState } from 'react'
import type { Task } from '../types';
const useLocalStorage = () => {
    const [input, setInput] = useState('');
    // sirve para obtener todas las tasks almacenadas en el local storage
    function getLocalTasks() {
        return JSON.parse(localStorage.getItem('tasks') || '[]');
    }
    const [tasks, setTasks] = useState<Task[]>(getLocalTasks)

    // actualizamos el local storage con el nuevo estado de las tasks automaticamente
    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks])

    // agregamos tasks
    function addTask() {
        const inputFree = input.trim();
        if (inputFree === '') return;
        const newTask: Task = {
            id: Date.now(),
            text: inputFree,
            done: false
        }
        setTasks([newTask, ...tasks])
        setInput('')
    }
    // marcamos como completa una tasks
    const toggleTask = (id: number) => {
        setTasks(tasks.map(t =>
            t.id === id ? { ...t, done: !t.done } : t
        )
        )
    }

    // eliminamos una task
    const removeTask = (id: number) => {
        setTasks(
            tasks.filter(task => task.id !== id)
        )
    }

    return {
        tasks,
        addTask,
        toggleTask,
        removeTask,
        input,
        setInput
    }
}

export default useLocalStorage

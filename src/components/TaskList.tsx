
import type { Task } from '../types';
interface taskListProps {
    tasks: Task[];
    toggleTask: (value: number) => void;
    removeTask: (value: number) => void;
}
const TaskList = ({ tasks, toggleTask, removeTask }: taskListProps) => {

    return (
        <div>
            <div>
                <ul className="lista-tareas">
                    {tasks.length === 0 && (
                        <li> No hay Tareas aún. </li>
                    )}
                    {tasks.map((task: Task) => (
                        <li
                            key={task.id}
                            className="linea-tarea"
                        >
                            <span
                                className={task.done ? 'done' : ''}
                                onClick={() => toggleTask(task.id)}
                                title="Marcar como completada">
                                {task.text}
                            </span>
                            <button
                                onClick={() => removeTask(task.id)}
                                title="Eliminar Tarea"
                            >
                                x
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default TaskList

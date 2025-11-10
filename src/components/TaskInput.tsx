interface TaskInputProps {
    addTask: () => void;
    input: string;
    setInput: (value: string) => void;
}

const TaskInput = ({ addTask, input, setInput }: TaskInputProps) => {
    return (
        <div>
            <br />
            <div>
                <input
                    type="text"
                    placeholder="Nueva tarea..."
                    value={input}
                    onChange={e => setInput(e.target.value)}
                />
                <button onClick={addTask}> Agregar Tareita </button>
            </div></div>
    )
}

export default TaskInput
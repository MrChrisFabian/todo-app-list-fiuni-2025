import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import useLocalStorage from "./hooks/useLocalStorage";
function App() {
	const { tasks, addTask, setInput, input, removeTask, toggleTask } = useLocalStorage()
	return (
		<div>
			<h1> Todo List </h1>
			<TaskInput addTask={addTask} input={input} setInput={setInput} />
			<TaskList tasks={tasks} toggleTask={toggleTask} removeTask={removeTask} />
		</div>
	)
}

export default App;
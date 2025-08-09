
import React, { useState } from 'react';
import { ArrowLeftIcon } from '../components/icons';
import { useNotification } from '../contexts/NotificationContext';

type TaskStatus = 'todo' | 'inProgress' | 'done';

interface Task {
    id: string;
    content: string;
}

const TaskColumn: React.FC<{ title: string, status: TaskStatus, tasks: Task[], onDragStart: (e: React.DragEvent<HTMLDivElement>, task: Task, sourceStatus: TaskStatus) => void, onDragOver: (e: React.DragEvent<HTMLDivElement>) => void, onDrop: (e: React.DragEvent<HTMLDivElement>, targetStatus: TaskStatus) => void }> = ({ title, status, tasks, onDragStart, onDragOver, onDrop }) => (
    <div
        className="bg-gray-200 dark:bg-gray-900/70 rounded-lg p-4 flex-1 min-h-[500px]"
        onDragOver={onDragOver}
        onDrop={(e) => onDrop(e, status)}
    >
        <h4 className="font-bold text-lg mb-4 text-gray-700 dark:text-gray-300 border-b border-gray-400 dark:border-gray-600 pb-2">{title}</h4>
        <div className="space-y-3 h-full overflow-y-auto">
            {tasks.map(task => (
                <div
                    key={task.id}
                    draggable
                    onDragStart={(e) => onDragStart(e, task, status)}
                    className="bg-white dark:bg-gray-800 p-3 rounded-md shadow cursor-move"
                >
                    {task.content}
                </div>
            ))}
        </div>
    </div>
);


const TaskWorkflowPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [tasks, setTasks] = useState<{ [key in TaskStatus]: Task[] }>({
        todo: [
            { id: 'task-1', content: 'Finalize Q3 budget report for Sunset Villa' },
            { id: 'task-2', content: 'Onboard new hire - Sarah Jenkins' },
            { id: 'task-3', content: 'Schedule photoshoot for Malibu Beach House' },
        ],
        inProgress: [
            { id: 'task-4', content: 'Develop new landing page design' },
        ],
        done: [
            { id: 'task-5', content: 'Fix login page bug reported by customer' },
            { id: 'task-6', content: 'Update customer support documentation' },
        ]
    });
    const [newTaskContent, setNewTaskContent] = useState('');
    const [draggedItem, setDraggedItem] = useState<{ task: Task; sourceStatus: TaskStatus } | null>(null);
    const { addNotification } = useNotification();

    const handleAddTask = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTaskContent.trim()) return;
        const newTask: Task = {
            id: `task-${Date.now()}`,
            content: newTaskContent.trim(),
        };
        setTasks(prev => ({ ...prev, todo: [...prev.todo, newTask] }));
        addNotification({ message: 'New task added to "To Do".', type: 'success' });
        setNewTaskContent('');
    };

    const handleDragStart = (e: React.DragEvent<HTMLDivElement>, task: Task, sourceStatus: TaskStatus) => {
        setDraggedItem({ task, sourceStatus });
        e.dataTransfer.effectAllowed = 'move';
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>, targetStatus: TaskStatus) => {
        e.preventDefault();
        if (!draggedItem || draggedItem.sourceStatus === targetStatus) {
            return;
        }

        setTasks(prev => {
            const newTasks = { ...prev };
            // Remove from source
            newTasks[draggedItem.sourceStatus] = newTasks[draggedItem.sourceStatus].filter(t => t.id !== draggedItem.task.id);
            // Add to target
            newTasks[targetStatus] = [...newTasks[targetStatus], draggedItem.task];
            return newTasks;
        });

        const statusText = {
           todo: 'To Do',
           inProgress: 'In Progress',
           done: 'Done'
        };
        addNotification({ message: `Task moved to "${statusText[targetStatus]}".`, type: 'info' });

        setDraggedItem(null);
    };

    return (
        <div className="min-h-screen text-gray-800 dark:text-gray-200">
            <main className="container mx-auto p-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-3xl font-bold">Task Management Workflow</h2>
                        <button onClick={onBack} className="flex items-center space-x-2 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition">
                            <ArrowLeftIcon className="w-5 h-5"/>
                            <span>Back to Dashboard</span>
                        </button>
                    </div>
                     <p className="text-gray-600 dark:text-gray-400">Drag and drop tasks to change their status.</p>
                </div>
                
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    <form onSubmit={handleAddTask} className="flex gap-4 mb-6">
                        <input
                            type="text"
                            value={newTaskContent}
                            onChange={(e) => setNewTaskContent(e.target.value)}
                            placeholder="Add a new task to 'To Do'..."
                            className="flex-grow p-3 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button type="submit" className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 disabled:bg-gray-400">
                            Add Task
                        </button>
                    </form>
                    <div className="flex flex-col md:flex-row gap-6">
                        <TaskColumn title="To Do" status="todo" tasks={tasks.todo} onDragStart={handleDragStart} onDragOver={handleDragOver} onDrop={handleDrop} />
                        <TaskColumn title="In Progress" status="inProgress" tasks={tasks.inProgress} onDragStart={handleDragStart} onDragOver={handleDragOver} onDrop={handleDrop} />
                        <TaskColumn title="Done" status="done" tasks={tasks.done} onDragStart={handleDragStart} onDragOver={handleDragOver} onDrop={handleDrop} />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default TaskWorkflowPage;

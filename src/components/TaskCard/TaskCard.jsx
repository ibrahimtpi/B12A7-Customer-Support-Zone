import React from 'react';
import { toast } from 'react-toastify';

const TaskCard = ({task, removeTasks}) => {
    const handleTasks = (tasks) => {
        removeTasks(tasks);
        toast("Task Completed!");
    }
    
    return (
        <div key={task.id} className='mb-4 p-4 bg-white rounded-md shadow-sm'>
            <p className='text-lg font-medium mb-4'>{task.title}</p>
            <button onClick={() => handleTasks(task)} className={`w-full px-4 py-2 cursor-pointer text-white rounded-sm bg-[#02A53B]`}>Complete</button>
        </div>
    );
};

export default TaskCard;
import React from 'react';
import TaskCard from '../TaskCard/TaskCard';

const TaskStatus = ({taskStatus, removeTasks}) => {
    const hasTasks = taskStatus.length > 0;

    return (
        <div className='task-status'>
            <h2 className='text-2xl font-semibold mb-4'>Task Status</h2>
            {hasTasks ? (
                taskStatus.map(task => <TaskCard key={task.id} task={task} removeTasks={removeTasks}></TaskCard>)
            ) : (
                <p className='mb-4'>Select a ticket to add to Task Status</p>
            )}
        </div>
    );
};

export default TaskStatus;
import React from 'react';

const ResolvedTasks = ({taskResolved}) => {
    const hasResolved = taskResolved.length > 0;
    
    return (        
        <div className='resolved-status'>
            <h2 className='text-2xl font-semibold mb-4'>Resolved Task</h2>
            {hasResolved ? (
                taskResolved.map(res => <p key={res.id} className='bg-[#E0E7FF] text-lg font-medium mb-4 p-4'>{res.title}</p>)
            ) : (
                <p className='mt-4'>No resolved tasks yet.</p>
            )}
        </div>
    );
};

export default ResolvedTasks;
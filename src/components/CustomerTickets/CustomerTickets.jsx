import React, {use} from 'react';
import TicketCard from '../TicketCard/TicketCard';

const CustomerTickets = ({taskStatus, setTaskStatus, inProgress, setInProgress, taskResolved, ticketItems, ticketsPromise}) => {
    const ticketData = use(ticketsPromise);    
    const hasTasksResolved = taskResolved.length > 0;

    return (
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            {!hasTasksResolved ? (
                ticketData.map(ticket => <TicketCard taskStatus={taskStatus} setTaskStatus={setTaskStatus} inProgress={inProgress} setInProgress={setInProgress} key={ticket.id} ticket={ticket}></TicketCard>)
            ) : (
                ticketItems.map(ticket => <TicketCard taskStatus={taskStatus} setTaskStatus={setTaskStatus} inProgress={inProgress} setInProgress={setInProgress} key={ticket.id} ticket={ticket}></TicketCard>)
            )}
        </div>
    );
};

export default CustomerTickets;
import React from 'react';
import calendarImg from '../../assets/calendar-line.png'
import { toast } from 'react-toastify';

const TicketCard = ({taskStatus, setTaskStatus, inProgress, setInProgress, ticket}) => {
    // destructuring
    const {id, title, description, customer, priority, status, createdAt} = ticket;
    
    // Formatting date
    function convertDate(date) {
        const part1 = date.slice(0, 4);
        const part2 = date.slice(5, 7);
        const part3 = date.slice(8, 10);
        return `${part2}/${part3}/${part1}`;
    }
    
    // Ticket status color function
    function ticketStatus(status) {
        if(status === 'Open') {
            return 'bg-[#B9F8CF] text-[#0B5E06] font-medium px-4 py-1.5 rounded-full'
        } else {
            return 'bg-[#F8F3B9] text-[#9C7700] font-medium px-4 py-1.5 rounded-full'
        }
    }

    // Priority color function
    function priorityColor(priority) {
        if(priority === 'High') {
            return 'text-red-600 font-semibold'
        } else if(priority === 'Medium') {
            return 'text-yellow-500 font-semibold'
        } else {
            return 'text-green-500 font-semibold'
        }
    }

    const handleProgress = (tickets) => {
        setInProgress(inProgress + 1);
        toast("In Progress Ticket Added!");                        
        setTaskStatus([...taskStatus, tickets]);
    }

    return (
        <div onClick={() => {handleProgress(ticket)}} key={id} className="card bg-white shadow-md cursor-pointer">
            <div className="card-body">
                <div className='flex justify-between items-center'>
                    <h2 className="card-title text-[18px]">{title}</h2>
                    <div>
                        <p className={`flex flex-end items-center justify-center ${ticketStatus(status)}`}>
                            <span className={`inline-flex ${(status === "Open") ? "bg-[#02A53B]" : "bg-[#FEBB0C]"} w-4 h-4 p-0.5 mr-2 rounded-full`}>&nbsp;</span> {status}
                        </p>
                    </div>                    
                </div>                
                <div className='flex justify-between'>
                    <p className='text-base'>{description}</p>
                </div>
                <div className='flex justify-between'>
                    <span>#{id}</span>
                    <span className={priorityColor(priority)}>{priority} Priority</span>
                    <span className='flex-end'>{customer}</span>
                    <span className='flex flex-end'><img className='mr-1 w-5 h-5' src={calendarImg} alt="calendar-img" />{convertDate(createdAt)}</span>
                </div>
            </div>
        </div>
    );
};

export default TicketCard;
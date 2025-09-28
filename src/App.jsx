import './App.css'
import { use, useState, Suspense } from 'react'
import Navbar from './components/Navbar/Navbar'
import Banner from './components/Banner/Banner'
import Footer from './components/Footer/Footer'
import CustomerTickets from './components/CustomerTickets/CustomerTickets'
import TaskStatus from './components/TaskStatus/TaskStatus'
import ResolvedTasks from './components/ResolvedTasks/ResolvedTasks';
import { ToastContainer } from 'react-toastify';

const fetchTickets = async () => {
  const res = await fetch('./customer_tickets.json')
  const data = res.json()
  return data
} 
const ticketsPromise = fetchTickets();

function App() {
  const [inProgress, setInProgress] = useState(0);
  const [resolved, setResolved] = useState(0);
  const [taskStatus, setTaskStatus] = useState([]);
  const [taskResolved, setTaskResolved] = useState([]);
  const upTicketData = use(ticketsPromise);

  const [ticketItems, setTicketItems] = useState(upTicketData);
  const [updatedList, setUpdatedList] = useState([]);

  
  const removeTasks = (rmvTasks) => {
    const filteredTasks = taskStatus.filter(tsk => tsk.id !== rmvTasks.id);
    setTaskStatus(filteredTasks);
    
    if(inProgress > 0) {
      setInProgress(inProgress - 1);
    }
    setResolved(resolved + 1);
    setTaskResolved([...taskResolved, rmvTasks]);
    
    // 1. Find the item to move
    const itemToMove = ticketItems.find(item => item.id === rmvTasks.id);
    if (!itemToMove) return;

    // 2. Remove from Tickets List (using filter)
    setTicketItems(prev => prev.filter(item => item.id !== rmvTasks.id));

    // 3. Add to Updated List (using spread)
    const newItem = { ...itemToMove, status: 'Completed' };
    setUpdatedList(prev => [...prev, newItem]);
  }

  return (
    <>
      <Navbar></Navbar>

      <Banner inProgress={inProgress} resolved={resolved}></Banner>

      <div className="bg-[#F5F5F5] pb-8">
        <div className='max-w-[1600px] mx-auto px-4 flex flex-col lg:flex-row gap-8'>
          <div className='lg:w-9/12'>
            <h2 className='text-2xl font-semibold mb-4'>Customer Tickets</h2>
            <Suspense fallback={<h2>Loading...</h2>}>
              <CustomerTickets taskStatus={taskStatus} setTaskStatus={setTaskStatus} inProgress={inProgress} setInProgress={setInProgress} taskResolved={taskResolved} updatedList={updatedList} ticketItems={ticketItems} ticketsPromise={ticketsPromise}></CustomerTickets>
            </Suspense>
          </div>
          <div className='lg:w-3/12'>
              <TaskStatus removeTasks={removeTasks} taskStatus={taskStatus}></TaskStatus>
              <ResolvedTasks taskResolved={taskResolved}></ResolvedTasks>
          </div>
        </div>
      </div>

      <Footer></Footer>

      <ToastContainer />
    </>
  )
}

export default App

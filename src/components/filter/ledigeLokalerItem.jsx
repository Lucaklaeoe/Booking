import { Button } from '@mantine/core';
import { Link, useRouteContext } from '@tanstack/react-router';

const LokaleStyle = {
    borderRadius:"2px",
    background: "white",
    color: "black",
    display:"flex",
    padding:"0 26px",
    justifyContent:"space-between",
    alignItems:"center",
    marginBottom:"15px"
}

/**
 * A component that renders a list of available classrooms for a given date and floor.
 * The component is a list item with the room number, start and end times, and a button to book the room.
 * The component also stores the selected classroom, start time, end time, floor, and date in the context when the button is clicked.
 * @param {string} lokale - The name of the classroom.
 * @param {string} startTime - The start time of the available time slot.
 * @param {string} endTime - The end time of the available time slot.
 * @param {string} etage - The floor of the classroom.
 * @param {string} date - The date of the available time slot.
 */
function LedigeLokalerItem({lokale, startTime, endTime, etage, date}) {

  const context = useRouteContext({ from: "/" });


  /**
   * Handles the button click. The function is called when the button to book a room is clicked.
   * The function stores the selected classroom, start time, end time, floor, and date in the context.
   */
  function handleButtonClick() {
    context.setBookingInfo({lokale: lokale, startTime: startTime, endTime: endTime, etage: etage, date: date});
  }

  const key = lokale + startTime;

  return (
    <div key={key} id={key} style={LokaleStyle}>
        <h3 style={{width:"33%"}}>{lokale}</h3>
        <p style={{width:"40%"}}>{startTime} - {endTime}</p>
        
        <Link to="/BookLokale">
          <Button onClick={handleButtonClick} variant="filled" size="md">Book lokale </Button>
        </Link>
    </div>
  )
}

export default LedigeLokalerItem;
import { Button } from '@mantine/core';
import { useRouteContext } from '@tanstack/react-router';

const timeStyle = {
  width: "45%",
  padding: "10px 0",
}

/**
 * Renders a button with the given time period as text. The button is green if the time period is available, yellow if it's booked by someone else, and red if it's booked by a teacher. When clicked, it will set the stepper to step 2 and save the selected time period and classroom in the context.
 * @param {function} setStepper - Function to set the stepper to the given step.
 * @param {string} start - The start time of the time period.
 * @param {string} end - The end time of the time period.
 * @param {string} status - The status of the time period. Can be "ledig", "optaget" or "teacher".
 * @param {string} lokale - The name of the classroom.
 * @param {function} setActiveBooking - Function to set the active booking to the given key.
 * @param {string} activeBooking - The key of the active booking.
 * @param {function} setSelectedInfo - Function to set the selected info to the given object.
 */
function Tider({setStepper, start, end, status, lokale, setActiveBooking, activeBooking, setSelectedInfo}) {
  const context = useRouteContext({ from: "/BookLokale" });
  let color = "green";
  const buttonKey = lokale + "-" + start;

  /**
   * Handles the button click. If the time period is available, it sets the stepper to step 2 and saves the selected time period and classroom in the context. If the time period is booked by someone else and the user is a teacher, it allows the teacher to book the time period. Otherwise, the button is disabled.
   */
  const handleClick = () => {

    if(color == "green"){
      setStepper("2");
      setActiveBooking(buttonKey);

      setSelectedInfo({lokale: lokale, startTime: start, endTime: end, isTeacher: false})

    }
    else if(color == "yellow" && context.userInfo.userdata.isTeacher){
      setStepper("2");
      setActiveBooking(buttonKey);

      setSelectedInfo({lokale: lokale, startTime: start, endTime: end, isTeacher: true})
    }
  }
  
  if(status == "optaget"){
    color = "yellow";
  }
  else if(status == "teacher"){
    color = "red";
  }
   
  return(
    <div style={timeStyle} id={buttonKey}>
      <Button
        style={{width:"100%"}}
        color={activeBooking == buttonKey ? "cyan" : color}
        onClick={() => handleClick()}> {start} - {end}
      </Button>
    </div>
  )
}

export default Tider
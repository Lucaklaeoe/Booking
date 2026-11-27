import { DateInput } from '@mantine/dates';
import { Button, Select } from '@mantine/core';
import { Link } from '@tanstack/react-router';
import { useRouteContext } from '@tanstack/react-router';
import { useState } from "react";

const BookLokaleStyle = {
    display: "flex",
    width:"926px",
    borderRadius:"2px",
    background: "#364FC7",
    justifyContent:"center",
    alignItems:"center",
    padding:"26px 55px",
    gap: "32px",
    color:"black"
}
const BookStyle = {
    margin:"0 auto",
    color: "#364FC7",
    marginBottom:"140px",
}


/**
 * Filter component. This component is used to filter the list of available 
 * classrooms based on the selected date and floor. The component consists of a 
 * date picker and a dropdown menu to select the floor. The selected date and 
 * floor are stored in the context and can be accessed by the child components. 
 * The component also renders a button that will redirect to the /BookLokale route 
 * when clicked. The button is only rendered if a floor has been selected, otherwise 
 * a button with a message to select a floor is rendered.
 * @param {Date} filterDate - The selected date. If no date is selected, then the 
 * current date is used as default.
 * @param {function} setFilterDate - Function to set the selected date. This function is 
 * called when the user selects a new date in the date picker.
 * @returns {JSX.Element} - The Filter component.
 */

function Filter({filterDate, setFilterDate}) { 

    const context = useRouteContext({ from: "/" });
    const [etage, setEtage] = useState('');

    /**
     * Handles the button click. The function is called when the button to go to the /BookLokale route is clicked.
     * The function formats the selected date to a string and stores the selected floor and date in the context.
     * The function also resets the selected classroom, start time and end time to empty strings.
     */
    function handleButtonClick() {
        const formattedDate = filterDate.toLocaleDateString('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit' });
        context.setBookingInfo({etage: etage, date: formattedDate, lokale: "", startTime: "", endTime: ""});
 
    }

    return (
        <div style={BookStyle}>
            <h1>Book Lokale</h1>

            <div style={BookLokaleStyle}>
                <Select placeholder="Etage" data={['1', '2', '3', '4']} 
                    value={etage} 
                    onChange={(value) => setEtage(value)} 
                />
                
                <DateInput valueFormat="YYYY MMM DD" placeholder="Dato" 
                    value={filterDate} 
                    onChange={(value) => setFilterDate(value)} 
                    minDate={new Date()}
                />
                
                {/* Conditional rendering */}
                {etage ? 
                    <Link to="/BookLokale">
                        <Button variant="filled" color="yellow" size="xl" radius="xs" onClick={handleButtonClick} style={{ color: "black" }}>SØG HER</Button>
                    </Link>
                    :
                    <Button variant="filled" color="yellow" size="xl" radius="xs" onClick={() => alert("Vælg etage")} style={{ color: "black" }}>SØG HER</Button>
                }
            
            </div>
        </div>
    )
}

export default Filter;
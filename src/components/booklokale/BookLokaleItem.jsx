import { useEffect, useState } from 'react';
import { Button, useMantineTheme } from '@mantine/core';
import Confirm from '../popup/confirm.jsx';
import Tider from './tider.jsx';
import { IoInformation } from "react-icons/io5";
import FarvePopup from './../popup/farver.jsx';
import LokaleBillede from './lokaleBillede.jsx';
import { useRouteContext } from '@tanstack/react-router';
import ConfirmTeacher from './../popup/ConfirmTeacher.jsx';

const TiderStyle = {
  display: "flex", 
  borderRadius: "9px",
  background: "#A5D8FF",
  width:"1164px",
  padding: "0 35px 26px 30px",
  position: "relative",
  justifyContent: "space-between",
}

/**
 * @description
 * This component renders a single booking item for the user to select.
 * It displays the available times for the selected room and allows the user to book a time slot.
 * It also displays a button to book the room and a button to get more information about the colors used in the booking system.
 * @param {function} setStepper - a function to set the stepper to the next step
 * @param {string} lokale - the name of the room
 * @param {array} times - an array of objects containing the start and end times of the available time slots
 * @param {function} setActiveBooking - a function to set the active booking
 * @param {object} activeBooking - the currently active booking
 * @returns {JSX.Element} - a JSX element representing the booking item
 */
function BookLokaleItem({setStepper, lokale, times, setActiveBooking, activeBooking}) {
    const theme = useMantineTheme();
    const context = useRouteContext({ from: "/BookLokale" });

    const [selectedInfo, setSelectedInfo] = useState({lokale: lokale, startTime: context.bookingInfo.startTime, endTime: context.bookingInfo.endTime});

    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [isPopupOpenTeacher, setIsPopupOpenTeacher] = useState(false);
    const openPopup = () => {
        setIsPopupOpen(!isPopupOpen);
    };
    /**
     * Opens or closes the popup for teachers to confirm the booking details.
     * @function
     * @name openPopupTeacher
     */
    const openPopupTeacher = () => {
        setIsPopupOpenTeacher(!isPopupOpenTeacher);
    };

/**
 * Attempts to add a booking for the selected time slot and room. 
 * If the user is a teacher, it updates the existing booking with the teacher's details.
 * If the selected start time is invalid, an alert prompts the user to choose a time.
 * Sends a PATCH request if the selected user is a teacher, otherwise sends a POST request to create a new booking.
 * Opens a popup if the booking is successful.
 */
    async function addBooking() {   
        //undefined og null betyder næsten det samme, vi bruger begge for "sikkerhed"
        if(selectedInfo.startTime == undefined || selectedInfo.startTime == null || selectedInfo.startTime == ""){
            alert("Vælg venligst en tid");
            return;
        }

        const supabaseKey = "sb_publishable_kYK2uf6wOP-XB3g37DvCrw_XUrIWj6l"
        if(selectedInfo.isTeacher){
            const response = await fetch(`https://ddkauuedycswyzwsrvvv.supabase.co/rest/v1/currentBookings?roomNumber=eq.${selectedInfo.lokale}&bookingDate=eq.${context.bookingInfo.date}&startTime=eq.${selectedInfo.startTime}:00`, {
                method: "PATCH",
                body: JSON.stringify({
                    email: context.userInfo.user.email,
                    user_id: context.userInfo.user.id,
                    isTeacher: true
                }),
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                    "apikey": supabaseKey,
                    "Authorization": `Bearer ${context.userInfo.session.access_token}`,  
                    'Prefer': 'return=representation'             
                }
            })
            const data = await response.json();
            console.log(data)
            if(response.ok){
                openPopupTeacher();
                return;
            }
        }
        const response = await fetch(`https://ddkauuedycswyzwsrvvv.supabase.co/rest/v1/currentBookings`, {
            method: "POST",
            body: JSON.stringify(
                {
                    email: context.userInfo.user.email,
                    user_id: context.userInfo.user.id,
                    isTeacher: context.userInfo.userdata.isTeacher,

                    bookingDate: context.bookingInfo.date,
                    floor: context.bookingInfo.etage,

                    startTime: selectedInfo.startTime + ":00",
                    endTime: selectedInfo.endTime + ":00",
                    roomNumber: selectedInfo.lokale,
                }),
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "apikey": supabaseKey,
                "Authorization": `Bearer ${context.userInfo.session.access_token}`,      
                'Prefer': 'return=representation'          
            }
        })
        const data = await response.json();
        console.log(data)
        if(response.ok){
            openPopup();
        }
    }

    useEffect(() => {
        if(context.bookingInfo.startTime != ""){
            setStepper("2");
        }
    }, [])
  
    const [isInfoPopupOpen, setIsInfoPopupOpen] = useState(false);

    /**
     * Toggles the isInfoPopupOpen state variable to open or close the "Information about colors" popup.
     * @function
     * @name changeInfoPopup
     */
    const changeInfoPopup = () => {
        setIsInfoPopupOpen(!isInfoPopupOpen);
    };

  return (
    <div style={TiderStyle}>
        {isPopupOpen && <Confirm onClose={openPopup} lokale={selectedInfo.lokale} starttid={selectedInfo.startTime} sluttid={selectedInfo.endTime} date={context.bookingInfo.date}/>}
        {isPopupOpenTeacher && <ConfirmTeacher onClose={openPopupTeacher} lokale={selectedInfo.lokale} starttid={selectedInfo.startTime} sluttid={selectedInfo.endTime} date={context.bookingInfo.date}/>}
        {isInfoPopupOpen && <FarvePopup onClose={changeInfoPopup}/>} 

        <div style={{display:"flex", flexDirection:"column"}}>
            <h2 style={{color: theme.colors.indigo[9], width:"250px"}}>
                Grupperum - {lokale}
            </h2>
            <LokaleBillede lokale={lokale} />
        </div>

        <div style={{width:"400px"}}>
            <h2>Ledige tider</h2>
            <div style={{display:"flex", flexWrap:"wrap", justifyContent:"space-between", gap:"10%"}}>
                {
                    times.map((time) => (
                        <Tider key={lokale + time.endTime} start={time.startTime} end={time.endTime} status={time.bookingStatus} setStepper={setStepper} setActiveBooking={setActiveBooking} activeBooking={activeBooking} lokale={lokale} setSelectedInfo={setSelectedInfo} />
                    ))
                }
            </div>
        </div>

        <div style={{alignSelf:"center"}}>
            <Button style={{alignSelf:"center"}} onClick={addBooking} className='BookLokale' radius={"md"} size='xl' color="indigo">Book lokale</Button>      
        </div>

        <div style={{position:"absolute", top:"10px", right:"35px", display:"flex", alignItems:"center"}}>

            <p style={{color: theme.colors.blue[8],fontWeight:"bold"}}>Hvad betyder farverne ?</p>
            <button style={{borderColor:"red", marginLeft:"10px"}} onClick={changeInfoPopup}>
                <IoInformation style={{color:"red", fontSize:"24px"}}  />
            </button>
        </div> 
    </div>
  );
}

export default BookLokaleItem
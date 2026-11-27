import { Button } from '@mantine/core';
import { useRouteContext } from "@tanstack/react-router";

const centerBackground={
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    position: "fixed",
    top: "0",
    left: "0",
    right: "0",
    bottom: "0",
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    zIndex: " 3"
}

const cancellationStyle={
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    flexDirection:"column",
    backgroundColor: "#FFF",
    bordorRadius: "8px",
    padding: "26px 55px",
    width: "762px",
}
const buttonStyle = {
    color: "white",
}
/**
 * Renders a cancellation dialog for the user to confirm cancellation of a booking.
 * The dialog shows the start time and end time of the booking.
 * The dialog also shows two buttons, one to confirm the cancellation and one to cancel the cancellation.
 * If the user clicks on the "Ja" button, the booking is removed from the server and the user is redirected to the "ownBooking" route.
 * If the user clicks on the "Nej" button, the dialog is closed.
 * @param {function} onClose - Function to close the dialog.
 * @param {function} onConfirm - Function to confirm the cancellation.
 * @param {string} starttid - The start time of the booking.
 * @param {string} sluttid - The end time of the booking.
 * @param {number} id - The id of the booking.
 * @returns {JSX.Element} - The rendered component.
 */
function cancellation({onClose, onConfirm, starttid, sluttid, id}) {

    const context = useRouteContext({ from: "/ownBooking" });

/**
 * Handles the button click event for confirming booking cancellation.
 * Calls the removeBooking function to delete the booking with the specified id.
 */
    function handleButton(){
        removeBooking(id)
        // onConfirm()
    }

/**
 * Deletes a booking with the specified id from the server.
 * Makes a DELETE request to the server with the booking id.
 * If the response is ok, logs a message and calls the onConfirm function.
 * @param {number} id - The id of the booking to delete.
 */
    async function removeBooking(id) {
        console.log (context)
        const supabaseKey = "sb_publishable_kYK2uf6wOP-XB3g37DvCrw_XUrIWj6l"
        const response = await fetch(`https://ddkauuedycswyzwsrvvv.supabase.co/rest/v1/currentBookings?id=eq.${id}`, {
            method: "DELETE",
            headers: {
                "apikey": supabaseKey,
                "Authorization": `Bearer ${context.userInfo.session.access_token}`, 
                "Content-Type": "application/json",
                "Prefer": "return=representation"
            }
        })
        if (response.ok) {
            console.log("booking deleted")
            onConfirm()
        }
    }
    
    return (
        <div style={centerBackground}>
            <div style={cancellationStyle}>
                <h1 style={{color: "#364FC7"}}>Vil du annullere din booking?</h1>
                <p style={{color: "black"}}>Din booking {starttid} til {sluttid} vil blive annulleret </p>
                <div style={{display:"flex", gap:"100px", marginTop:"30px"}}>
                    <Button 
                        onClick={handleButton}
                        variant="filled" 
                        color="#2B8A3E" 
                        size="lg" 
                        radius="md" 
                        style={buttonStyle}>Ja
                    </Button>
                    <Button
                        onClick={onClose}
                        variant="filled" 
                        color="#C92A2A" 
                        size="lg" 
                        radius="md" 
                        style={buttonStyle}>Nej
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default cancellation
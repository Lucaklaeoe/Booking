import Cancellation from "../popup/cancellation";
import { useState } from "react";
import ConfirmCancellation from "../popup/confirmCancellation";

const itemStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 38px",
    color: "white",
    position: "relative",
    background: "#A5D8FF",
    borderBottomLeftRadius: "2px",
    borderBottomRightRadius: "2px",
    height: "112px",
    borderBottom: "2px solid #74C0FC",
}
const infoStyle = {
    width: "20%",
    fontSize: "22px",
    fontWeight: "700",
    height: "32px",
    display: "flex",
    alignItems: "center",
}
/**
 * OwnBookingItem component. This component is responsible for displaying booking information for a given user.
 * It takes in the booking id, date, room number, start time, end time, and a function to update the user's booking data.
 * When the user clicks on the "Annuller booking" button, a popup appears with a confirm button to cancel the booking.
 * If the user confirms the cancellation, the booking is removed from the user's booking data.
 * The component also renders a Cancellation popup and a ConfirmCancellation popup.
 */
function OwnBookingItem({id, dato, lokale, starttid, sluttid, setUserBookingData}) {

    const [popupState, setPopupState] = useState(null);

    const closePopup = () => setPopupState(null);
    const openCancellationPopup = () => setPopupState("cancellation");
    const openConfirmCancellationPopup = () => setPopupState("confirm");

/**
 * Closes the confirm cancellation popup and updates the user's booking data.
 * Removes the booking with the specified id from the user's booking data.
 * Sets the popup state to null, effectively closing the popup.
 */
    const closeConfirmCancellationPopup = () => {
        //filterer og gemmer alle id'er som ikke er ens med dens egen id
        setUserBookingData((prevBookings) => prevBookings.filter((booking) => booking.id !== id));
        setPopupState(null);
    }

    return (
        <div style={itemStyle}>
            <div style={infoStyle}>
                <p style={{backgroundColor: "#1C7ED6", padding: "10px", borderRadius: "6px"}}>{dato}</p>
            </div>

            <div style={infoStyle}>
                <p style={{backgroundColor: "#1C7ED6", padding: "10px", borderRadius: "6px"}}>{lokale}</p>
            </div>

            <div style={infoStyle}>
                <p style={{backgroundColor: "#1C7ED6", padding: "10px", borderRadius: "6px"}}>{starttid}</p>
            </div>

            <div style={infoStyle}>
                <p style={{backgroundColor: "#1C7ED6", padding: "10px", borderRadius: "6px"}}> {sluttid}</p>
            </div>
            
            <div id={id} style={{ ...infoStyle, cursor: "pointer"}}>
                <button onClick={openCancellationPopup} style={{backgroundColor: "#C92A2A", padding: "10px", borderRadius: "6px", color: "white", border: "none"}}> Annuller booking</button>
            </div>
            {popupState === "cancellation" && <Cancellation onClose={closePopup} onConfirm={openConfirmCancellationPopup} starttid={starttid} sluttid={sluttid} id={id}  setUserBookingData={setUserBookingData}/>}
            {popupState === "confirm" && <ConfirmCancellation onClose={closeConfirmCancellationPopup} starttid={starttid} sluttid={sluttid} />}
        </div>
    )
}

export default OwnBookingItem;

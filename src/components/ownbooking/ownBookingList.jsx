import OwnBookingItem from "./ownBookingItem";
import { useState, useEffect } from "react";
import { useRouteContext } from "@tanstack/react-router";

//style
const ownBookingListBarStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    witdh: "100%",
    height: "70px",
    borderRadius: "10px",
    padding: "0 38px",
    color: "white",
    position: "relative",
    background: "#364FC7",
}
const ownBookingListStyle = {
    margin: "-20px 0",
    borderLeft: "2px solid #74C0FC",
    borderRight: "2px solid #74C0FC",
    padding: "20px 0 0 0",
    background: "#A5D8FF",
    display: "flex",
    flexDirection: "column",
    borderBottomLeftRadius: "2px",
    borderBottomRightRadius: "px",
}

/**
 * OwnBookingList component. This component displays a list of the logged-in user's bookings.
 * 
 * The component fetches the user's bookings from the server and renders an OwnBookingItem component for each booking.
 * The OwnBookingItem component displays the booking details and allows the user to cancel the booking.
 * The component also manages the state of the user's bookings and re-renders when the user cancels a booking.
 * 
 * @returns {JSX.Element} - The rendered OwnBookingList component.
 */
function OwnBookingList() {
    const [userBookingData, setUserBookingData] = useState([])
    const context = useRouteContext({ from: "/ownBooking" });
    const userId = context.userInfo.user.id

    const getUserBookings = async () => {
        const supabaseKey = "sb_publishable_kYK2uf6wOP-XB3g37DvCrw_XUrIWj6l"
        const response = await fetch(`https://ddkauuedycswyzwsrvvv.supabase.co/rest/v1/currentBookings?user_id=eq.${userId}`, {
            headers: {
                "apikey": supabaseKey,
                "Authorization": `Bearer ${context.userInfo.session.access_token}`,   
                "Prefer": "return=representation",
                "content-type": "application/json"            
            }
        })
        const data = await response.json();

        setUserBookingData(data)
    }

    useEffect(() => {
        getUserBookings()
    }, []);

    return (
        <div>
            <div style={ownBookingListBarStyle}>
                <p style={{ width: "20%", fontSize: "22px", fontWeight: "700" }}>Dato</p>
                <p style={{ width: "20%", fontSize: "22px", fontWeight: "700" }}>Lokale</p>
                <p style={{ width: "20%", fontSize: "22px", fontWeight: "700" }}>Start tid</p>
                <p style={{ width: "20%", fontSize: "22px", fontWeight: "700" }}>Slut tid</p>
                <p style={{ width: "20%", fontSize: "22px", fontWeight: "700" }}>Annuller booking</p>
            </div>
            <div style={ownBookingListStyle}>
                {userBookingData.map((booking) => (
                    <OwnBookingItem key={booking.id} id={booking.id} dato={booking.bookingDate} lokale={booking.roomNumber} starttid={booking.startTime} sluttid={booking.endTime} setUserBookingData={setUserBookingData} />
                ))}
            </div>
        </div>
    )
}

export default OwnBookingList;

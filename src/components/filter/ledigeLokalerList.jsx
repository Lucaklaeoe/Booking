import LedigeLokalerItem from "./ledigeLokalerItem"
import { useState, useEffect } from "react";
import { useRouteContext } from "@tanstack/react-router";

const Lokaler = {
  margin:"0 auto",
  borderRadius: "8px",
  background: "#A5D8FF",
  width:"926px",
  padding:"26px 55px",
  color: "#364FC7",
  marginBottom:"100px",
}
const LokaleOversigtStyle = {
  display:"flex",
  flexDirection:"column",
  height:"515px",
  overflowY:"scroll",
 
}
  
/**
 * This component renders a list of available rooms and their available times for a given date.
 * It fetches booking data from the server and updates the state with available times for each room.
 * If a room is booked by a teacher, it is marked as 'teacher', otherwise, it is marked as 'optaget'.
 * If no bookings are found, all times are marked as 'ledig'.
 * The component also renders a list of available rooms with their available times.
 * @param {array} lokaler - an array of objects containing the room number and floor.
 * @param {array} times - an array of objects containing the start and end times of the available time slots.
 * @param {string} date - the date for which the available rooms are to be rendered.
 * @returns {JSX.Element} - the rendered component.
 */
function LedigeLokalerList({lokaler, times, date}) {
 
  const context = useRouteContext({ from: "/" });
  var lokaleAndTime = [];
  const [bookings, setBookings] = useState([]);


/**
 * Fetches booking data from the server and updates the state with available times for each room.
 * If no bookings are found for the given date, all times are marked as 'ledig'.
 * If a room is booked by a teacher, it is marked as 'teacher', otherwise, it is marked as 'optaget'.
 * The function also sets the context state bookings to the returned array.
 * @function
 * @name getBookingsfortoday
 */
  async function getBookingsfortoday() {
    var data = [];
    try{
      const supabaseKey = "sb_publishable_kYK2uf6wOP-XB3g37DvCrw_XUrIWj6l"
      const response = await fetch(`https://ddkauuedycswyzwsrvvv.supabase.co/rest/v1/currentBookings?bookingDate=eq.${date}`, {
          headers: {
              "apikey": supabaseKey,
              "Authorization": `Bearer ${context.userInfo.session.access_token}`,
              "prefer": "return=representation",
              "Content-Type": "application/json"           
          }
      })
      data = await response.json();
    }
    catch (error) {
      console.log(error)
    }

    //reset lokaleAndTime
    lokaleAndTime = [];
    //hvis der ikke er noget i data basen
    if (data.length === 0) {
      for (let i = 0; i < lokaler.length; i++) {
        for (let j = 0; j < times.length; j++) {
          lokaleAndTime.push({ 
            lokale: lokaler[i].lokale, 
            etage: lokaler[i].etage, 
            startTime: times[j].startTime, 
            endTime: times[j].endTime, 
            date: date 
          });
        }
      }
    }
    //hvis der er noget i databasen
    else {
      for (let i = 0; i < lokaler.length; i++) {
        for (let j = 0; j < times.length; j++) {
          let found = false;
          for (let k = 0; k < data.length; k++) {
            if (lokaler[i].lokale == data[k].roomNumber && times[j].startTime == data[k].startTime.slice(0, -3)) {
              if(context.userInfo.userdata.isTeacher && data[k].isTeacher == false){
                lokaleAndTime.push({
                  lokale: lokaler[i].lokale,
                  etage: lokaler[i].etage,
                  startTime: times[j].startTime,
                  endTime: times[j].endTime,
                  date: date,
                });
              }
              // Bryd ud af det inderste loop, hvis der er match
              found = true;
              break;
            }
          }
          //hvis der ikke er fundet noget, tilføj til lokaleAndTime
          if (!found) {
            lokaleAndTime.push({
              lokale: lokaler[i].lokale,
              etage: lokaler[i].etage,
              startTime: times[j].startTime,
              endTime: times[j].endTime,
              date: date,
            });
          }
        }
      }
    }   

    setBookings(lokaleAndTime)
  }

  useEffect(() => {
    getBookingsfortoday();
  }, []);

  return (
    <div style={Lokaler}>
        <h1>Ledige lokaler idag </h1>

        <div style={{display:"flex", flexDirection:"row", justifyContent:"flex-start", gap:"33%", color: "#5C5F66"}}>
          <p>Lokale</p>
          <p>Ledige Tider</p>
        </div>
        <div style={LokaleOversigtStyle}>
        {
          bookings.map((data) => (
            <LedigeLokalerItem key={data.lokale + data.startTime} lokale={data.lokale} etage={data.etage} startTime={data.startTime} endTime={data.endTime} date={data.date}/>
          ))
        }
        </div>
    </div>
  )
}

export default LedigeLokalerList;
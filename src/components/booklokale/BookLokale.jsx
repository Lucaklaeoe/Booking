import { useState, useEffect } from 'react';
import { useMantineTheme } from '@mantine/core';
import { useRouteContext } from '@tanstack/react-router';
import BookLokaleItem from './BookLokaleItem.jsx';


/**
 * BookLokale component. This component is responsible for displaying available 
 * rooms and their booking statuses for a selected date and floor. It fetches 
 * booking data from the server and updates the state with available times for 
 * each room. If a room is booked by a teacher, it is marked as 'teacher', 
 * otherwise, it is marked as 'optaget'. If no bookings are found, all times 
 * are marked as 'ledig'. The component also manages the active booking state 
 * and renders BookLokaleItem components for each room.
 * 
 * @param {function} setStepper - Function to update the current step in a 
 * multi-step process.
 * 
 * @returns {JSX.Element} - The rendered BookLokale component.
 */
function BookLokale({setStepper}) {

  const theme = useMantineTheme();
  const context = useRouteContext({ from: "/BookLokale" });
  const [filteredLokale, setFilteredLokale] = useState([]);
  const [activeBooking, setActiveBooking] = useState(null);

/**
 * Function to get the status of bookings for a given date and floor.
 * Returns an array of objects with the room number as key and an array of times as value.
 * Each time object has the properties startTime, endTime and bookingStatus (ledig, optaget, teacher).
 * If no bookings are found for the given date and floor, all times are returned as available (ledig).
 * If a booking is found, the booking status is set to optaget or teacher depending on the booking.
 * If a teacher booking is found, it is marked as teacher, otherwise it is marked as optaget.
 * The function also sets the context state filteredLokale to the returned array.
 */
  async function StatusOfBookings() {   
    
    var response = "";
    const supabaseKey = "sb_publishable_kYK2uf6wOP-XB3g37DvCrw_XUrIWj6l"
    if(context.bookingInfo.lokale == undefined || context.bookingInfo.lokale == null || context.bookingInfo.lokale == ""){
      response = await fetch(`https://ddkauuedycswyzwsrvvv.supabase.co/rest/v1/currentBookings?bookingDate=eq.${context.bookingInfo.date}&floor=eq.${context.bookingInfo.etage}`, {
          headers: {
            "apikey": supabaseKey,
            "Authorization": `Bearer ${context.userInfo.session.access_token}`,
            "Prefer": "return=representation",
            "content-type": "application/json"            
          }
      })
    }
    else{
      response = await fetch(`https://ddkauuedycswyzwsrvvv.supabase.co/rest/v1/currentBookings?bookingDate=eq.${context.bookingInfo.date}&floor=eq.${context.bookingInfo.etage}&roomNumber=eq.${context.bookingInfo.lokale}`, {
        headers: {
          "apikey": supabaseKey,
          "Authorization": `Bearer ${context.userInfo.session.access_token}`,
          "Prefer": "return=representation",
          "content-type": "application/json"            
        }
    })
    }
    const data = await response.json();
    console.log("data",data)

    const lokaleListe = [
      //1
      {lokale: "Audiotoriet", etage: "1"},
      {lokale: "Lobbyen", etage: "1"},
      {lokale: "3D print", etage: "1"},
      //2
      {lokale: "Medialab", etage: "2"},
      {lokale: "2.21", etage: "2"},
      //3
      {lokale: "3.1", etage: "3"},
      {lokale: "3.2", etage: "3"},
      {lokale: "3.4", etage: "3"},
      {lokale: "3.5", etage: "3"},
      {lokale: "3.6", etage: "3"},
      {lokale: "3.7", etage: "3"},
      {lokale: "3.9 Open Learning", etage: "3"},
      {lokale: "3.10", etage: "3"},
      {lokale: "3.11", etage: "3"},
      //4
      {lokale: "4.1", etage: "4"},
      {lokale: "4.2", etage: "4"},
      {lokale: "4.3", etage: "4"},
    ];
    const times = [
      { startTime: "08:30", endTime: "09:30" },
      { startTime: "09:30", endTime: "10:30" },
      { startTime: "10:30", endTime: "11:30" },
      { startTime: "11:30", endTime: "12:30" },
      { startTime: "12:30", endTime: "13:30" },
      { startTime: "13:30", endTime: "14:30" },
      { startTime: "14:30", endTime: "15:30" },
      { startTime: "15:30", endTime: "16:30" },
    ];

    const lokaleAndAbleTimes = [];
    let ableTimes = [];

    if(data.length === 0){
      for (let i = 0; i < lokaleListe.length; i++) {
        if(lokaleListe[i].etage == context.bookingInfo.etage){
          if(lokaleListe[i].lokale == context.bookingInfo.lokale || context.bookingInfo.lokale == ""){
            for (let j = 0; j < times.length; j++) {
              ableTimes.push({
                startTime: times[j].startTime,
                endTime: times[j].endTime,
                bookingStatus: "ledig"
              })
            }
            lokaleAndAbleTimes.push({
              lokale: lokaleListe[i].lokale,
              ableTimes: ableTimes
            })
            ableTimes = [];
          }
        }
      }
    }
    else{
      for (let i = 0; i < lokaleListe.length; i++) {
        if (lokaleListe[i].etage == context.bookingInfo.etage) {
          if(lokaleListe[i].lokale == context.bookingInfo.lokale || context.bookingInfo.lokale == ""){
            ableTimes = [];
            for (let j = 0; j < times.length; j++) {
              let found = false;
              
              for (let k = 0; k < data.length; k++) {
                if (times[j].startTime == data[k].startTime.slice(0, -3) && lokaleListe[i].lokale == data[k].roomNumber) {
                  if(data[k].isTeacher){
                    ableTimes.push({
                      startTime: times[j].startTime,
                      endTime: times[j].endTime,
                      bookingStatus: "teacher"
                    });
                  }
                  else{
                    ableTimes.push({
                      startTime: times[j].startTime,
                      endTime: times[j].endTime,
                      bookingStatus: "optaget"
                    });
                  }
                  //only one booking pr. time allowed break if found
                  found = true;
                  break; 
                }
              }
              // If no match found, it's available
              if (!found) {
                ableTimes.push({
                  startTime: times[j].startTime,
                  endTime: times[j].endTime,
                  bookingStatus: "ledig"
                });
              }
            }
            lokaleAndAbleTimes.push({
              lokale: lokaleListe[i].lokale,
              ableTimes: ableTimes
            });
          }
        }
      }
    }
    console.log(lokaleAndAbleTimes)
    setFilteredLokale(lokaleAndAbleTimes);
  }

  useEffect(() => {
    StatusOfBookings()
    if(context.bookingInfo.startTime != undefined || context.bookingInfo.startTime != null || context.bookingInfo.startTime != ""){
      setActiveBooking(context.bookingInfo.lokale + "-" + context.bookingInfo.startTime);
    }

  }, []);

  return (
    <div style={{display:"flex", flexDirection:"column", gap:"50px"}}>
      <h1 style={{color: theme.colors.indigo[9]}}> 
        {context.bookingInfo.etage}. Etage og tider for den {context.bookingInfo.date} 
      </h1>

      {
        filteredLokale.map((lokale) => (
          <BookLokaleItem key={lokale.lokale + lokale.ableTimes.startTime} lokale={lokale.lokale} times={lokale.ableTimes} setStepper={setStepper} activeBooking={activeBooking} setActiveBooking={setActiveBooking} />
        ))
      }
      
    </div>
  );
}

export default BookLokale
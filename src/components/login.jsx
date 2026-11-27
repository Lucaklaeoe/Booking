import { useState } from "react";
import { createClient } from '@supabase/supabase-js'
import { Button } from '@mantine/core';
import { TextInput } from '@mantine/core';
import { PasswordInput } from '@mantine/core';
import { useRouteContext, Link, Navigate } from '@tanstack/react-router';
import { useEffect } from "react";

const supabaseUrl = "https://ddkauuedycswyzwsrvvv.supabase.co"
const supabaseKey = "sb_publishable_kYK2uf6wOP-XB3g37DvCrw_XUrIWj6l"
const supabase = createClient(supabaseUrl, supabaseKey)

//style
const buttonStyle = {
    backgroundColor: "#F59F00",
    marginTop: "40px",
    color: "black",
}
const inputStyle = {
    width: "690px",
    marginTop: "55px",
    color: "#364FC7"
}

/**
 * Handles login to the application.
 * When the user logs in, their information will be stored in the context.
 * If the user already has a token, it will be used instead.
 * If the user does not have a token, they will be redirected to the home page.
 * @param {object} context The context of the application.
 * @param {function} setGoToIndex A function to set the route to go to after login.
 * @returns {JSX.Element} A form with a mail and password field, and a button to login.
 */
function Login() {
    //variabler
    const context = useRouteContext({ from: "/login" });
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [emailError, setemailError] = useState('hej')
    const [passwordError, setpasswordError] = useState('')
    const [goToIndex, setGoToIndex] = useState(false);

    /**
     * Handles the login process for a user.
     * Tries to sign in the user. If the user does not exist, it will be created.
     * Stores the user information in the context and localstorage.
     * Sets the token time to 1 hour later.
     * Deletes all old bookings from (not including) today.
     * When finished, redirects to the home page.
     */
    async function signUpNewUser() {
        //console.log("sending to supabase", email, password);
        const { data, error } = await supabase.auth.signInWithPassword(
            {email: email, password: password,},
        )
        .then()
        if(error){
            console.log("error", error)
            setemailError(error.message)
            setpasswordError(error.message)
            return
        }

        const response = await fetch(`https://ddkauuedycswyzwsrvvv.supabase.co/rest/v1/userData?user_id=eq.${data.user.id}`, {
            headers: {
                "apikey": supabaseKey,
                "Authorization": `Bearer ${data.session.access_token}`,
            }
        })
        .then()
        const userData = await response.json();

        //compine two objects
        const newdata = {userdata: userData[0]}
        const combinedData = {...data, ...newdata}

        //saves data in context
        context.setUserInfo(combinedData)

        //saves token in localstorage
        localStorage.setItem("token", JSON.stringify(combinedData))

        //set token for an hour later
        //3600000 == 1 hour
        const gettime = Date.now() + 3000000;
        localStorage.setItem("tokenTime", gettime)

        //delete all old bookings from (not including) today
        //converts date to yyyy-mm-dd
        const today = new Date().toISOString().split('T')[0]
        await fetch(`https://ddkauuedycswyzwsrvvv.supabase.co/rest/v1/currentBookings?user_id=eq.${data.user.id}&bookingDate=lt.${today}`, {
            method: "DELETE",
            headers: {
                "apikey": supabaseKey,
                "Authorization": `Bearer ${data.session.access_token}`,             
            }
        })

        //when clicked go to home
        setGoToIndex(true);
    }
      
    //on logind click
    const handleSignup = (event) => {
        event.preventDefault();
        signUpNewUser()
    }

    //e giver data fra det sendte react component
    function updatEmail(e){
        setEmail(e.target.value)
        setemailError(null)
    }
    /**
     * Updates the password state and clears any existing password error
     * @param {React.FormEvent<HTMLInputElement>} e
     */
    function updatePassword(e){
        setPassword(e.target.value)
        setpasswordError(null)
    }

    //if token is not expired
    useEffect(() => {
        if(Date.now() < localStorage.getItem("tokenTime")){
            console.log(JSON.parse(localStorage.getItem("token")))
            context.setUserInfo(JSON.parse(localStorage.getItem("token")))
            console.log("token not expired")

            setGoToIndex(true);
        }
    })

    return (
        <div>
            {goToIndex && <Navigate to="/"></Navigate>}

            <h1 style={{color: "#364FC7"}}>Login</h1>
            <form>
                <TextInput
                    size="xl"
                    radius="xs"
                    label="Mail"
                    placeholder="cph-business mail"
                    type="text"
                    value={email} onChange={(e) => updatEmail(e)}
                    style={inputStyle}
                    error={emailError}
                    required
                />
                <PasswordInput
                    size="xl"
                    radius="xs"
                    label="Kode"
                    placeholder="Adgangskode"
                    value={password} onChange={(e) => updatePassword(e)}
                    type="password"
                    style={inputStyle}
                    error={passwordError}
                    required
                />
                <Button 
                    type="submit" 
                    onClick={handleSignup} 
                    variant="filled" color="#F08C00" 
                    size="xl" 
                    radius="md" 
                    style={buttonStyle}>LOGIN
                </Button>
            </form>
        </div>
    )
}

export default Login;
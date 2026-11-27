import { useState } from "react";
import FørsteEtage from "./../Etager/FoersteEtage";
import AndenEtage from "./../Etager/AndenEtage";
import TredjeEtage from "./../Etager/TredjeEtage";
import FjerdeEtage from "./../Etager/FjerdeEtage";
import { Select } from '@mantine/core';

/**
 * Component that renders a select menu to choose a floor and a svg element that displays the floor plan
 * The select menu is used to set the state of the selected floor, which is used to conditionally render the correct floor plan
 * The component also renders a heading and a paragraph that explains how to use the component
 * @returns {JSX.Element} - The rendered component
 */
function LokaleKort (){
    
    // State to track selected floor
    const [selectedFloor, setSelectedFloor] = useState('FørsteEtage');
    
    const OversigtStyle = {
        width:"926px",
        flexDirection:"column",
        display:"flex",
        justifyContent:"center", 
        alignItems:"center", 
        color: "#364FC7",
        marginBottom:"100px",
        background:"#A5D8FF",
        margin:"0 auto",
        padding:"26px 55px",

    }
    const KortStyle = {
        width:"120%",
        height:"700px",
        overflow:"hidden"
    }
    return (
        <div style={OversigtStyle}>
            <h1 style={{alignSelf:"flex-start"}}>Book lokale via oversigten</h1>
            <p style={{alignSelf:"flex-start"}}>Tryk på det lokale du ønsker at booke</p>
            <Select style={{alignSelf:"flex-start"}}
                data={['FørsteEtage', 'AndenEtage', 'TredjeEtage', 'FjerdeEtage']}
                placeholder="Vælg etage"
                value={selectedFloor} 
                onChange={(value) => setSelectedFloor(value)}
            />
            <div style={KortStyle} >
                {selectedFloor === 'FørsteEtage' && <div id="FørsteEtage"><FørsteEtage /></div>}
                {selectedFloor === 'AndenEtage' && <div id="AndenEtage"> <AndenEtage /> </div>}
                {selectedFloor === 'TredjeEtage' && <div id="TredjeEtage"> <TredjeEtage /></div>}
                {selectedFloor === 'FjerdeEtage' && <div id="FjerdeEtage"> <FjerdeEtage /></div>}
            </div>
        </div>
    )
}
export default LokaleKort 
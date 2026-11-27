import './AndenEtageStyle.css';
import { useRouteContext } from '@tanstack/react-router';
import { Link } from '@tanstack/react-router';

/**
 * Renders the second floor layout with interactive SVG elements.
 * Utilizes the context to set booking information when specific areas
 * are clicked, allowing users to initiate bookings for the "Anden Etage".
 * Includes SVG graphics representing different rooms or zones, 
 * each with an event handler to update booking information.
 */
function AndenEtage () {

  const context = useRouteContext({ from: "/" });

  /**
   * Handles the button click. Sets the booking information in the context to the selected etage, date, lokale, startTime, and endTime.
   * @param {string} lokale - The name of the classroom.
   */
  function handlebutton(lokale){

    const date = new Date()
    const formattedDate = date.toISOString().split('T')[0];
    context.setBookingInfo({etage: "2", date: formattedDate, lokale: lokale, startTime: "", endTime: ""});
  }

return (
    <div> 
      {/* svg kode eksporteret fra illustator */}
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 841.89 595.28">
        <g id="base">
          <g id="Base">
            <polygon className="cls-1" points="109.37 183.55 109.37 323.37 249.78 323.37 249.78 401.04 389.3 401.04 389.3 479.02 507.31 479.02 507.31 542.95 650.41 542.95 650.41 402.54 544.66 402.54 544.66 333.22 420.94 333.22 420.94 263.32 545.25 263.32 545.25 180.26 631.29 180.26 631.29 37.46 506.41 37.46 506.41 128.88 390.5 128.88 390.5 168.91 248.89 168.91 248.89 184.44 109.37 183.55"/>
          </g>
          <g id="Open">
            <polygon className="cls-3" points="172.42 261.02 250.58 261.02 250.58 323.37 250.58 401.04 389.3 401.04 389.3 479.02 507.31 479.02 507.31 455.02 573.83 455.02 573.83 473.74 628.8 473.74 628.8 503.22 650.41 503.22 650.41 402.54 544.66 402.54 513.29 402.54 513.29 333.22 420.94 333.22 420.94 263.32 513.88 263.32 513.88 201.47 545.25 201.47 545.25 180.26 604.31 180.26 604.31 133.36 513.49 133.36 513.49 177.57 486.8 177.57 486.8 197.49 436.21 197.49 436.21 238.52 248.39 238.52 248.39 184.44 172.42 184.44 172.42 261.02"/>
          </g>
          <g id="Layer_4" data-name="Layer 4">
            <polygon className="cls-3" points="390.5 168.91 435.81 168.91 435.81 197.49 435.81 238.52 248.39 238.52 248.39 168.91 390.5 168.91"/>
          </g>
          <g id="Layer_5" data-name="Layer 5">
            <polygon className="cls-3" points="390.5 128.88 513.49 128.88 513.49 177.57 486.8 177.57 486.8 197.49 435.81 197.49 435.81 168.91 390.5 168.91 390.5 128.88"/>
          </g>
          <g id="Layer_8" data-name="Layer 8">
            <rect className="cls-3" x="283.54" y="259.73" width="103.37" height="78.27"/>
          </g>
          <g id="Layer_9" data-name="Layer 9">
            <path className="cls-6" d="m326.72,310v-1.28h5.24v-5.31h5.24v-5.31h6.53v1.28h-5.24v5.31h-5.24v5.31h-6.53Z"/>
            <path className="cls-6" d="m521.27,238.06v-1.28h5.24v-5.31h5.24v-5.31h6.53v1.28h-5.24v5.31h-5.24v5.31h-6.53Z"/>
            <path className="cls-6" d="m521.27,379v-1.28h5.24v-5.31h5.24v-5.31h6.53v1.28h-5.24v5.31h-5.24v5.31h-6.53Z"/>
            <path className="cls-6" d="m591.74,517.18h3.78v-5.35h1.26v-3.46c0-.69-.25-1.29-.74-1.78s-1.09-.74-1.78-.74h-1.26c-.69,0-1.29.25-1.78.74-.49.49-.74,1.09-.74,1.78v3.46h1.26v5.35Zm1.89-12.41c.48,0,.9-.17,1.24-.52s.52-.76.52-1.24-.17-.9-.52-1.24-.76-.52-1.24-.52-.9.17-1.24.52-.52.76-.52,1.24.17.9.52,1.24.76.52,1.24.52Zm5.51,2.96h6.3l-3.15-5.04-3.15,5.04Zm3.15,8.19l3.15-5.04h-6.3l3.15,5.04Zm-13.7,4.72c-.5,0-.94-.19-1.32-.57s-.57-.82-.57-1.32v-18.9c0-.48.19-.92.57-1.31s.82-.58,1.32-.58h18.9c.48,0,.92.19,1.31.58s.58.82.58,1.31v18.9c0,.5-.19.94-.58,1.32s-.82.57-1.31.57h-18.9Zm0-1.89h18.9v-18.9h-18.9v18.9Zm0,0v-18.9,18.9Z"/>
            <path className="cls-6" d="m195.68,296.49h3.78v-5.35h1.26v-3.46c0-.69-.25-1.29-.74-1.78s-1.09-.74-1.78-.74h-1.26c-.69,0-1.29.25-1.78.74-.49.49-.74,1.09-.74,1.78v3.46h1.26v5.35Zm1.89-12.41c.48,0,.9-.17,1.24-.52s.52-.76.52-1.24-.17-.9-.52-1.24-.76-.52-1.24-.52-.9.17-1.24.52-.52.76-.52,1.24.17.9.52,1.24.76.52,1.24.52Zm5.51,2.96h6.3l-3.15-5.04-3.15,5.04Zm3.15,8.19l3.15-5.04h-6.3l3.15,5.04Zm-13.7,4.72c-.5,0-.94-.19-1.32-.57s-.57-.82-.57-1.32v-18.9c0-.48.19-.92.57-1.31s.82-.58,1.32-.58h18.9c.48,0,.92.19,1.31.58s.58.82.58,1.31v18.9c0,.5-.19.94-.58,1.32s-.82.57-1.31.57h-18.9Zm0-1.89h18.9v-18.9h-18.9v18.9Zm0,0v-18.9,18.9Z"/>
            <path className="cls-6" d="m596,79.91h3.78v-5.35h1.26v-3.46c0-.69-.25-1.29-.74-1.78s-1.09-.74-1.78-.74h-1.26c-.69,0-1.29.25-1.78.74-.49.49-.74,1.09-.74,1.78v3.46h1.26v5.35Zm1.89-12.41c.48,0,.9-.17,1.24-.52s.52-.76.52-1.24-.17-.9-.52-1.24-.76-.52-1.24-.52-.9.17-1.24.52-.52.76-.52,1.24.17.9.52,1.24.76.52,1.24.52Zm5.51,2.96h6.3l-3.15-5.04-3.15,5.04Zm3.15,8.19l3.15-5.04h-6.3l3.15,5.04Zm-13.7,4.72c-.5,0-.94-.19-1.32-.57s-.57-.82-.57-1.32v-18.9c0-.48.19-.92.57-1.31s.82-.58,1.32-.58h18.9c.48,0,.92.19,1.31.58s.58.82.58,1.31v18.9c0,.5-.19.94-.58,1.32s-.82.57-1.31.57h-18.9Zm0-1.89h18.9v-18.9h-18.9v18.9Zm0,0v-18.9,18.9Z"/>
          </g>
        </g>
        <Link to="/BookLokale">
          <g id="Media" onClick={() => handlebutton("Medialab")} style={{cursor: 'pointer'}}>
            <rect className="cls-5" x="109.37" y="183.55" width="63.05" height="139.82"/>
            <text className="cls-7" transform="translate(111.35 259.9)"><tspan x="0" y="0">Medialab</tspan></text>
          </g>
          <g id="Lokale" onClick={() => handlebutton("Medialab")} style={{cursor: 'pointer'}}>
            <polygon className="cls-5" points="506.41 37.46 571.44 37.46 571.44 133.36 513.49 133.36 513.49 128.88 506.41 128.88 506.41 37.46"/>
          </g>
        </Link>

        <g id="Grupperum">
          <rect className="cls-2" x="571.44" y="112.44" width="32.86" height="20.91"/>
        </g>
      </svg>
    </div>
  )
}

export default AndenEtage
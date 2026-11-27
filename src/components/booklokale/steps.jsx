import { Stepper } from '@mantine/core';
import classes from './Demo.module.css';
const StepperStyle = {
    width: '700px',
}

/**
 * Renders a stepper component for booking.
 * The stepper is used to visualize the booking process.
 * The component takes an active prop which should be a number between 0 and 2.
 * 0 = Booking of room and floor
 * 1 = Booking of time
 * 2 = Booking complete
 * @param {Object} props - Component props
 * @param {number} props.active - The active step of the stepper
 * @returns {JSX.Element} - The stepper component
 */
function Steps ({active}) {
    return (
        <div>
            <Stepper style={StepperStyle} classNames={classes} active={active}>
                <Stepper.Step  description="Valg af sal og lokale" />
                <Stepper.Step  description="Vælg tidspunkt" />
                <Stepper.Step  description="Booking færdig" />
            </Stepper>
        </div>
    )
}

export default Steps
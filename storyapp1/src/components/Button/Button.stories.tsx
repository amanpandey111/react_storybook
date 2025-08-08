import Button from "./Button";


export default {
    title:'Button',
    Component:Button
}

export const Primary = () => <Button variant='primary'>PRIMARY</Button>
export const Secondary = () => <Button variant='secondary'>SECONDARY</Button>
export const Success = () => <Button variant='success'>SUCCESS</Button>
export const Danger = () => <Button variant='danger'>DANGER</Button>
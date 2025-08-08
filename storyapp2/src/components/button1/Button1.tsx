import { Button } from '@mui/material'

const Button1 = ({variant,children}:any) => {
  return (
    <Button variant='contained' color={variant} >{children ? children : "Default Message"}</Button>
    // <Button variant='contained' color={variant} >{children}</Button>
  )
}

export default Button1
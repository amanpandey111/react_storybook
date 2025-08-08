import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

const Button5 = (props:any) => {
    const { btext } = props
  return (
    <Box component="div" >
        <Button variant='contained' >{btext}</Button>
    </Box>
  )
}

export default Button5
import { Box, Button } from "@mui/material"

const Background1 = (props:any) => {
    const{ content } = props
  return (
    <Box component="div" >
        <Button variant="contained" >{content}</Button>
    </Box>
  )
}

export default Background1
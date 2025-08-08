import { Box, Button, CardMedia, Stack, Typography } from "@mui/material"
import { FaHeart } from "react-icons/fa";
// import java from 'java.png'

interface cart1props{
    iswish:boolean
}

const Cart1 = (props:cart1props) => {
    const{iswish} = props
    console.log(iswish);
  return (
    <Box component="div" sx={{ width:{xl:"25%",lg:"35%",md:"40%",sm:"55%"}, borderRadius:"0.6rem", boxShadow:"0 0 10px rgba(0, 0, 0, 0.5)", pb:"0.3rem" }} >
        <Box>
            <CardMedia 
            component="img"
            image="/java.png"
            sx={{width:"fullWidth",borderTopLeftRadius:"0.4rem",borderTopRightRadius:"0.4rem"}}
            />
        </Box>
        <Box sx={{m:"0.8rem"}} >
            <Stack spacing={2} >
                <Box> <Typography fontWeight="bold" fontSize={20} >Java Full Stack</Typography> </Box>
                <Box> <Typography>Java Full Stack development includes Spring Boot, Hibernate for the backend and frontend technologies like HTML, CSS, JavaScript, and React/Angular.</Typography> </Box>
                <Box>
                    <Stack direction="row" alignItems="center" justifyContent="space-between" >
                        <Box> <Button variant="contained" size="small" >Form MOre Detail</Button> </Box>
                        <Box> <Typography>299 ₹</Typography> </Box>
                        <Box> <Typography>⭐4.5</Typography> </Box>
                        <Box> <FaHeart fontSize={20} cursor="pointer"  color={ iswish ? "red" : "" } /> </Box>
                    </Stack>
                </Box>
            </Stack>
        </Box>
    </Box>
  )
}

export default Cart1
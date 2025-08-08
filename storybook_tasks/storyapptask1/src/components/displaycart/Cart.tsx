import { Box, Button, CardMedia, Stack, Typography } from "@mui/material"
// import java from 'java.png'

interface cartprops{
    cname:string,
    instrcutor:string,
    description:string,
    location:string,
    price:string,
    rating:string,
    rcount:string,
    enrolled?:boolean
}

const Cart = (props:cartprops) => {
    const { cname, instrcutor, description, location, price, rating, rcount, enrolled} = props
  return (
    <Box component="div" sx={{m:"auto",p:"1rem",width:{xl:"70%",lg:"70%",md:"80%",sm:"90%"},boxShadow:"0 0 10px rgba(0, 0, 0, 0.5)"}} >
        <Stack spacing={2} direction="row" >
            <Box>
                <Stack spacing={1} >
                    <CardMedia component="img"
                    image="https://cdn.pixabay.com/photo/2024/05/26/15/27/anime-8788959_640.jpg"
                    sx={{width:"20rem",borderRadius:"1rem"}}
                    />
                    <Box sx={{textAlign:"center"}} >
                        {enrolled ? <Typography fontWeight="bold" color="green" >Enrolled</Typography> : <Button variant="contained" sx={{width:"50%"}} >Enroll Now</Button> }
                    </Box>
                </Stack>
            </Box>
            <Stack spacing={0.7}>
                <Typography><Typography fontWeight="bold" sx={{display:"inline-block"}} >Course Name :</Typography> {cname}</Typography>
                <Typography><Typography fontWeight="bold" sx={{display:"inline-block"}} >Instrcutor :</Typography> {instrcutor}</Typography>
                <Typography><Typography fontWeight="bold" sx={{display:"inline-block"}} >Descreption :</Typography> {description}</Typography>
                <Typography><Typography fontWeight="bold" sx={{display:"inline-block"}} >Location :</Typography> {location}</Typography>
                <Typography><Typography fontWeight="bold" sx={{display:"inline-block"}} >Price :</Typography> {price} ₹</Typography>
                <Typography><Typography fontWeight="bold" sx={{display:"inline-block"}} >Rating :</Typography>⭐{rating}</Typography>
                <Typography><Typography fontWeight="bold" sx={{display:"inline-block"}} >ReviewCount :</Typography>{rcount}</Typography>
            </Stack>
        </Stack>
    </Box>
  )
}

export default Cart
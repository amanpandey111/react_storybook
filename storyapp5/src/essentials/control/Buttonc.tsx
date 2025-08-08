import { Box, Button, Typography } from "@mui/material"

// const Buttonc = (props:any) => {
//     const{ content, variant,children,someProperty } = props
//     console.log(someProperty);
//   return (
//     <Box component="div" >
//         <Button variant="contained" color={variant} >{content}</Button>
//         {children}
//     </Box>
//   )
// }

// export default Buttonc


//! Dealing with complex values
// const Buttonc = (props:any) => {
//     const{ content,someProperty } = props
//     console.log(someProperty);
//   return (
//     <Box component="div" >
//         <Button variant="contained">{content}</Button>
//         <Typography>Property A value is {someProperty.valuePropertyA}</Typography>
//         <Typography>Property B value is {someProperty.valuePropertyB}</Typography>
//     </Box>
//   )
// }

// export default Buttonc

//! Dealing with complex value part 2
const Buttonc = (props:any) => {
    const{ content, arrow } = props
    console.log(arrow);
  return (
    <Box component="div" >
        <Button variant="contained">{content}</Button>
    </Box>
  )
}

export default Buttonc
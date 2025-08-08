import { Button } from "@mui/material"

const ButtonSize = (props:any) => {
    const {bsize} = props
  return (
    // <Button size={bsize} >{bsize}</Button>
    <Button size={bsize} variant="contained" fullWidth={bsize=="large"?true:false} >{bsize=="large"?"Large Size":bsize}</Button>
  )
}

export default ButtonSize
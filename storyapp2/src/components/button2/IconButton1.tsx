import { Button } from "@mui/material"
import AcUnitIcon from '@mui/icons-material/AcUnit';

const IconButton1 = (props:any) => {
  const {starticon,endicon,label} = props
  return (
    <Button startIcon={starticon} endIcon={endicon} >{label}</Button>
  )
}

export default IconButton1
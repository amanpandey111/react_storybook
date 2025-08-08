import { Button } from "@mui/material"

const LoadingButton = (props:any) => {
    const{content,isloading,position} = props
  return (
    <Button variant="outlined"
    loading={isloading}
    loadingPosition={position}
    >{content}</Button>
  )
}

export default LoadingButton
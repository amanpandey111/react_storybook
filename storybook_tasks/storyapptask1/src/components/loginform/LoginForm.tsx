import { FaUserCircle } from "react-icons/fa";
import { Box, Button, Stack, TextField } from "@mui/material";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";

interface LoginFields {
    email:string,
    password:string
}
interface LoginFormProp{
    onSubmit:SubmitHandler<LoginFields>
}

const LoginForm = (props:LoginFormProp) => {
    const { onSubmit } = props
    const myform = useForm<LoginFields>({
        defaultValues:{
            email:"",
            password:""
        }
    })
    const { register, handleSubmit, getValues, formState: { errors } } = myform;
    // const onSubmit : SubmitHandler<LoginFields> = (data) => console.log(data);
  return (
    // <Box component="div" sx={{p:"1rem",width:"100%"}} >
        <Box component="div"  sx={{p:"2rem",width:"100%",border:"1px solid grey",borderRadius:"2rem"}} >
            <Box onSubmit={handleSubmit(onSubmit)} component="form" style={{width:"100%"}} >
                <Stack spacing={1.5} >
                    <Box sx={{textAlign:"center",fontSize:"4rem"}} >
                        <FaUserCircle color="#000" />
                    </Box>
                    <Box>
                        <TextField placeholder="Enter Email"
                        fullWidth
                        { ...register("email",{
                            required:"Email is mandatory",
                            pattern:{
                                value:/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                                message:"Invalid email address"
                            },
                            validate:{
                                validemail:(val)=>val=="aman@gmail.com" || "email not registered"
                            }
                        }) }
                        error={!!errors.email}
                        helperText={errors.email?.message}
                        />
                    </Box>
                    <Box>
                        <TextField placeholder="Enter Password" type="password"
                        fullWidth
                        { ...register("password",{
                            required:"Password is mandatory",
                            minLength:{
                                value:6,
                                message:"Password must be at least 6 characters"
                            },
                            validate:{
                                cpassword:(pas)=> {
                                    // console.log(getValues("email"));
                                    if(getValues("email")=="aman@gmail.com"){
                                        if(pas!=="12345678") return "Enter a correct password"
                                    }else{
                                        return "Enter a registered email adddress"
                                    }
                                }
                            }
                        }) }
                        error={!!errors.password}
                        helperText={errors.password?.message}
                        />
                    </Box>
                    <Box>
                        <Button fullWidth variant="contained" type="submit" >Log in</Button>
                    </Box>
                </Stack>
            </Box>
        </Box>
    // </Box>
  )
}

export default LoginForm
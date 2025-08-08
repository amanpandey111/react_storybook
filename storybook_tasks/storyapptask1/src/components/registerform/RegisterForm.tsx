import { Box, Button, Divider, Stack, TextField, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";

// Define the interface for your form fields (good practice!)
interface RegisterFields {
    firstname: string;
    lastname: string;
    email: string;
    password: string;
    cpassword: string;
}

// Define the props for your RegisterForm component
interface RegisterFormProps {
    fname: string;
    fdescription: string;
    onSubmit: SubmitHandler<RegisterFields>;
}

const RegisterForm = (props: RegisterFormProps) => { // Use the defined interface for props
    const { fname, fdescription, onSubmit } = props; // Destructure onSubmit from props

    const myform = useForm<RegisterFields>({
        defaultValues: {
            firstname: "",
            lastname: "",
            email: "",
            password: "",
            cpassword: "",
        },
    });

    const { register, handleSubmit, formState: { errors } } = myform;

    return (
        <Box component="div" sx={{ bgcolor: "white", borderRadius: "1.5rem", border: "1px solid grey" }}>
            <Stack sx={{ p: "1rem 2rem", mt: "2rem !important" }}>
                <Typography variant="h4">{fname}</Typography>
                <Typography variant="body1">{fdescription}</Typography>
            </Stack>
            <Divider />
            {/* Correct way to handle form submission with react-hook-form */}
            <Box component="form" onSubmit={handleSubmit(onSubmit)}>
                <Stack spacing={2} sx={{ p: "1rem 2rem" }}> {/* Added padding to the stack */}
                    <Box>
                        <Stack direction="row" spacing={2} sx={{ width: "100%" }}> {/* Changed to 100% width */}
                            <TextField
                                fullWidth // Make TextField take full available width
                                placeholder="First Name"
                                {...register("firstname", {
                                    required: "First Name is Required",
                                })}
                                error={!!errors.firstname} // Highlight error state
                                helperText={errors.firstname?.message} // Display error message below TextField
                            />
                            <TextField
                                fullWidth // Make TextField take full available width
                                placeholder="Last Name"
                                {...register("lastname")}
                                error={!!errors.lastname}
                                helperText={errors.lastname?.message}
                            />
                        </Stack>
                    </Box>
                    <Box>
                        <TextField
                            fullWidth
                            placeholder="Enter Email"
                            {...register("email", {
                                required: "Email is Required",
                                pattern: {
                                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                                    message: "Invalid email address"
                                }
                            })}
                            error={!!errors.email}
                            helperText={errors.email?.message}
                        />
                    </Box>
                    <Box>
                        <TextField
                            fullWidth
                            type="password"
                            placeholder="Enter Password"
                            {...register("password", {
                                required: "Password is Required",
                                minLength: {
                                    value: 6,
                                    message: "Password must be at least 6 characters"
                                }
                            })}
                            error={!!errors.password}
                            helperText={errors.password?.message}
                        />
                    </Box>
                    <Box>
                        <TextField
                            fullWidth
                            type="password"
                            placeholder="Re-enter Password"
                            {...register("cpassword", {
                                required: "Confirm Password is Required",
                                validate: (value) =>
                                    value === myform.getValues("password") || "Passwords do not match"
                            })}
                            error={!!errors.cpassword}
                            helperText={errors.cpassword?.message}
                        />
                    </Box>
                    <Box>
                        <Button variant="contained" type="submit" fullWidth>Sign Up</Button>
                    </Box>
                </Stack>
            </Box>
        </Box>
    );
};

export default RegisterForm;
import React from 'react'
import Box from "@mui/material/Box"
import { Typography } from '@mui/material'
import { useStoryContext } from 'storybook/internal/preview-api'

interface Loader1Props {
    todo: {
        id: number;
        title: string;
        completed: boolean;
    } | undefined; // Use undefined for when the data is still loading
}

const Loader1 = ({todo}:any) => {
    console.log(todo);
  return (
    <Box component="div" >
        <Typography>Let's Learn Loader</Typography>
    </Box>
  )
}

export default Loader1
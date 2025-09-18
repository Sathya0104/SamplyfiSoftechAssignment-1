
import Stack from '@mui/material/Stack';
import CircularProgress from '@mui/material/CircularProgress';
import './index.css'
const Spinner = () =>{ 
  return(
    <div className='spinner-container'>
        <Stack spacing={2} direction="row" alignItems="center">
            <CircularProgress size="5rem" />
        </Stack>
    </div>
  )
}


export default Spinner
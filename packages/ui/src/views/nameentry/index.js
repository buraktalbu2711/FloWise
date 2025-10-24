import { useState } from 'react'
import { useSelector } from 'react-redux'
import { Box, Stack, TextField, Button, Typography } from '@mui/material'
import { useTheme } from '@mui/material/styles'

// project imports
import MainCard from 'ui-component/cards/MainCard'

const NameEntry = () => {
    const theme = useTheme()
    const customization = useSelector((state) => state.customization)

    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [fullName, setFullName] = useState('')

    const handleSubmit = (event) => {
        event.preventDefault()
        const trimmedFirst = firstName.trim()
        const trimmedLast = lastName.trim()
        const composed = [trimmedFirst, trimmedLast].filter(Boolean).join(' ')
        setFullName(composed)
    }

    return (
        <MainCard sx={{ background: customization.isDarkMode ? theme.palette.common.black : '' }}>
            <Typography variant='h2' sx={{ mb: 2 }}>
                Name Entry
            </Typography>
            <Box component='form' onSubmit={handleSubmit} noValidate>
                <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }} sx={{ mb: 2 }}>
                    <TextField fullWidth label='First Name' value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                    <TextField fullWidth label='Last Name' value={lastName} onChange={(e) => setLastName(e.target.value)} />
                </Stack>
                <Button type='submit' variant='contained' sx={{ color: 'white' }}>
                    Submit
                </Button>
            </Box>
            {fullName && (
                <Typography variant='h4' sx={{ mt: 3 }}>
                    Hello, {fullName}!
                </Typography>
            )}
        </MainCard>
    )
}

export default NameEntry

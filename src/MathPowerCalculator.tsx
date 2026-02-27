import { useState } from 'react'
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Alert
} from '@mui/material'
import { useMutation } from '@tanstack/react-query'
import { API_ENDPOINT } from './constants'
import './MathPowerCalculator.css'

// Define types outside the component for better readability
type Payload = { base: string; exponent: string }
type Response = { body: string }

function MathPowerCalculator() {
  const [base, setBase] = useState('')
  const [exponent, setExponent] = useState('')

  const mutation = useMutation<Response, Error, Payload>({
    mutationFn: async (payload: Payload): Promise<Response> => {
      const response = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json',
            // "Access-Control-Allow-Origin": "*",
         },
        body: JSON.stringify(payload)
      })
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      return response.json()
    }
  })

  const handleCalculate = () => {
    if (!base || !exponent) return
    mutation.mutate({ base, exponent })
  }

  // UPDATED: Use .isPending instead of .isLoading
  const result = mutation.data?.body
  const error = mutation.error?.message
  const isPending = mutation.isPending 

  return (
    <Container className="math-power-container" maxWidth="sm">
      <Box sx={{ mt: 4, textAlign: 'center' }}>
        <Typography variant="h4" component="h1" gutterBottom>
          TO THE POWER OF MATH!
        </Typography>

        <Box component="form" noValidate autoComplete="off">
          <TextField
            label="Base number"
            variant="outlined"
            value={base}
            onChange={(e) => setBase(e.target.value)}
            sx={{ mb: 2, width: '100%' }}
          />

          <TextField
            label="...to the power of"
            variant="outlined"
            value={exponent}
            onChange={(e) => setExponent(e.target.value)}
            sx={{ mb: 2, width: '100%' }}
          />

          <Button
            variant="contained"
            color="success"
            onClick={handleCalculate}
            disabled={isPending}
            sx={{ width: '100%' }}
          >
            {isPending ? 'CALCULATING...' : 'CALCULATE'}
          </Button>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}

        {result && (
          <Alert severity="success" sx={{ mt: 2 }}>
            Result: {result}
          </Alert>
        )}
      </Box>
    </Container>
  )
}

export default MathPowerCalculator
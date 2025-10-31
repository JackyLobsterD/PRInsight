'use client'

import {Alert, AlertTitle} from '@mui/material'

type ErrorAlertProps = {
  errorMessage: string;
  onClose: () => void;
}

export default function ErrorAlert({errorMessage, onClose}: ErrorAlertProps) {
  if (!errorMessage) return null;

  return (
    <Alert
      severity="error"
      onClose={onClose}
      sx={{mt: 2}}
    >
      <AlertTitle>Error: {errorMessage}</AlertTitle>
    </Alert>
  )
}
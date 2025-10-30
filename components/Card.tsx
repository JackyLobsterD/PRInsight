import { Paper, PaperProps } from '@mui/material'
import { ReactNode } from 'react'

type Props = {
  children: ReactNode
} & PaperProps

export default function Card({ children, sx, ...props }: Props) {
  return (
    <Paper sx={{ p: 2, ...sx }} {...props}>
      {children}
    </Paper>
  )
}
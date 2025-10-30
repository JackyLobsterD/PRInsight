'use client'

import { useRouter } from 'next/navigation'
import { Button, Container, Typography, Box } from "@mui/material"

export default function Home() {
  const router = useRouter()

  return (
    <Container maxWidth="lg" sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ 
        flexGrow: 1, 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        alignItems: 'center',
        gap: 4 
      }}>
        <Typography variant="h3" component="h1" gutterBottom>
          My Template
        </Typography>
        <Button
          variant="contained"
          size="large"
          onClick={() => router.push("/main")}
        >
          Main Page
        </Button>
      </Box>
      <Box sx={{
        py: 3,
        textAlign: 'center'
      }}>
        <Typography variant="body2" color="text.secondary">
          Copyright by Jacky Duan
        </Typography>
      </Box>
    </Container>
  );
}

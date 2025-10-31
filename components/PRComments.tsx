'use client'

import { Typography, List, ListItem } from '@mui/material'
import { CommentData } from '@/types'
import Card from './Card'

type Props = {
  comments: CommentData[]
}

export default function PRComments({ comments }: Props) {
  if (!comments.length) return <Card>No comments</Card>
  return (
    <Card>
      <Typography>
        Comments ({comments?.length||0})
      </Typography>
      
      <List>
        {comments.map(comment => (
          <ListItem key={comment.id} sx={{ flexDirection: 'column', alignItems: 'flex-start' }}>
            <Typography variant="subtitle1" color="text.secondary" >
              {comment.user} -{comment.created_at}
            </Typography>
            <Typography variant="body1">{comment.body}</Typography>
          </ListItem>
        ))}
      </List>
    </Card>
  )
}
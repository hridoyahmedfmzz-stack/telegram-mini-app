const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())

let videos = []

app.get('/videos', (req, res) => {
  res.json(videos)
})

app.post('/upload', (req, res) => {

  const newVideo = {
    url: req.body.url,
    caption: req.body.caption,
    likes: 0,
    comments: []
  }

  videos.unshift(newVideo)

  res.json({
    success: true
  })

})

app.post('/like/:id', (req, res) => {

  const id = req.params.id

  videos[id].likes++

  res.json({
    likes: videos[id].likes
  })

})

app.post('/comment/:id', (req, res) => {

  const id = req.params.id

  videos[id].comments.push(
    req.body.text
  )

  res.json({
    success: true
  })

})

app.listen(5000, () => {
  console.log('Server running on 5000')
})
import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {

  const [videos, setVideos] = useState<any[]>([])
  const [file, setFile] = useState<any>(null)
  const [comment, setComment] = useState('')

  const getVideos = async () => {

    const res = await axios.get(
      'http://localhost:5000/videos'
    )

    setVideos(res.data)

  }

  useEffect(() => {
    getVideos()
  }, [])

  const uploadVideo = async () => {

    if (!file) return

    const data = new FormData()

    data.append('file', file)

    data.append(
      'upload_preset',
      'viralvideo'
    )

    const upload = await axios.post(

      'https://api.cloudinary.com/v1_1/dh9tgwt0z/video/upload',

      data

    )

    await axios.post(
      'http://localhost:5000/upload',
      {
        url: upload.data.secure_url,
        caption: '🔥 Viral Video'
      }
    )

    getVideos()

  }

  const likeVideo = async (id:number) => {

    await axios.post(
      `http://localhost:5000/like/${id}`
    )

    getVideos()

  }

  const addComment = async (id:number) => {

    await axios.post(
      `http://localhost:5000/comment/${id}`,
      {
        text: comment
      }
    )

    setComment('')

    getVideos()

  }

  return (

    <div className="bg-black min-h-screen text-white">

      <div className="p-4 sticky top-0 bg-black">

        <input
          type="file"
          accept="video/*"
          onChange={(e:any)=>
            setFile(e.target.files[0])
          }
        />

        <button
          onClick={uploadVideo}
          className="bg-blue-600 px-4 py-2 rounded-xl ml-3"
        >
          Upload
        </button>

      </div>

      {videos.map((video,index)=>(

        <div
          key={index}
          className="border-b border-zinc-800 p-4"
        >

          <video
            src={video.url}
            controls
            className="w-full rounded-xl"
          />

          <h2 className="mt-3">
            {video.caption}
          </h2>

          <button
            onClick={()=>likeVideo(index)}
            className="bg-pink-600 px-4 py-2 rounded-xl mt-3"
          >
            ❤️ {video.likes}
          </button>

          <div className="mt-4">

            <input
              value={comment}
              onChange={(e)=>
                setComment(e.target.value)
              }
              placeholder="Comment"
              className="bg-zinc-900 p-2 rounded-xl w-full"
            />

            <button
              onClick={()=>addComment(index)}
              className="bg-green-600 px-4 py-2 rounded-xl mt-2"
            >
              Send
            </button>

          </div>

          <div className="mt-4">

            {video.comments.map(
              (c:any,i:number)=>(

              <p key={i}>
                💬 {c}
              </p>

            ))}

          </div>

        </div>

      ))}

    </div>

  )
}

export default App
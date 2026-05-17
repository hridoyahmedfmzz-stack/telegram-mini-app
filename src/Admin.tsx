import { useEffect, useState } from 'react'
import axios from 'axios'

function Admin() {

  const [videos, setVideos] = useState<any[]>([])

  const [file, setFile] = useState<any>(null)

  const [loading, setLoading] = useState(false)

  const fetchVideos = async () => {

    const res = await axios.get(
      'http://localhost:5000/videos'
    )

    setVideos(res.data)

  }

  useEffect(() => {

    fetchVideos()

  }, [])

  const uploadVideo = async () => {

    if (!file) return

    setLoading(true)

    const data = new FormData()

    data.append('file', file)

    data.append(
      'upload_preset',
      'viralvideo'
    )

    const uploadRes = await axios.post(

      'https://api.cloudinary.com/v1_1/dh9tgwt0z/video/upload',

      data

    )

    const videoData = {

      url: uploadRes.data.secure_url,

      username: 'admin',

      caption: '🔥 Admin Upload'

    }

    await axios.post(
      'http://localhost:5000/upload',
      videoData
    )

    fetchVideos()

    setLoading(false)

  }

  const deleteVideo = async (index:number) => {

    await axios.delete(
      `http://localhost:5000/delete/${index}`
    )

    fetchVideos()

  }

  return (

    <div className="bg-black min-h-screen text-white p-6">

      <h1 className="text-4xl font-bold mb-6">
        Admin Panel
      </h1>

      <div className="mb-8">

        <input
          type="file"
          accept="video/*"
          onChange={(e:any)=>
            setFile(e.target.files[0])
          }
        />

        <button
          onClick={uploadVideo}
          className="bg-blue-600 px-6 py-3 rounded-xl ml-3"
        >

          {loading ? 'Uploading...' : 'Upload Video'}

        </button>

      </div>

      <div className="grid gap-6">

        {videos.map((video,index)=>(

          <div
            key={index}
            className="bg-zinc-900 p-4 rounded-2xl"
          >

            <video
              src={video.url}
              controls
              className="w-full rounded-xl"
            />

            <button
              onClick={()=>deleteVideo(index)}
              className="bg-red-600 px-4 py-2 rounded-xl mt-4"
            >
              Delete Video
            </button>

          </div>

        ))}

      </div>

    </div>

  )
}

export default Admin
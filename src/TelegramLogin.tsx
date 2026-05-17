import { useEffect, useState } from 'react'

declare global {
  interface Window {
    Telegram:any
  }
}

function TelegramLogin() {

  const [user, setUser] = useState<any>(null)

  useEffect(() => {

    const tg = window.Telegram?.WebApp

    if (tg) {

      tg.expand()

      const telegramUser =
        tg.initDataUnsafe?.user

      setUser(telegramUser)

      console.log(telegramUser)

    }

  }, [])

  return (

    <div className="bg-black text-white p-6 rounded-2xl">

      <h1 className="text-3xl font-bold mb-6">
        Telegram Login
      </h1>

      {user ? (

        <div className="space-y-3">

          <h2 className="text-2xl">
            {user.first_name}
          </h2>

          <p>
            ID: {user.id}
          </p>

          <p>
            Username: @{user.username}
          </p>

        </div>

      ) : (

        <p>
          Open inside Telegram
        </p>

      )}

    </div>

  )
}

export default TelegramLogin
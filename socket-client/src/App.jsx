import { useEffect, useState } from "react"
import { io } from "socket.io-client"

const socket = io("http://localhost:3000")
function App() {
  const [room, setRoom] = useState("")
  const [message, setMessage] = useState("")
  const [messageReceived, setMessageReceived] = useState("")

  const joinRoom = () => {
    if (room !== "") {
      socket.emit("join_room", room)
    }
  }
  const sendMessage = () => {
    socket.emit("send_message", { message, room })
  }

  useEffect(() => {
    socket.on("receive_message", (data) => {
      setMessageReceived(data.message)
    })
  }, [socket])
  return (
    <>
      <div className='m-10 flex gap-3'>
        <input
          onChange={e => {
            setRoom(e.target.value)
          }}
          type="text"
          placeholder='Room number: '
          className='border-[1px] px-3 py-2 rounded-xl' />
        <button onClick={joinRoom} className='px-3 py-2 bg-green-500 rounded-xl hover:bg-green-400 cursor-pointer'>join room</button>
        <input
          onChange={e => {
            setMessage(e.target.value)
          }}
          type="text"
          placeholder='type message'
          className='border-[1px] px-3 py-2 rounded-xl' />
           <button onClick={sendMessage} className='px-3 py-2 bg-green-500 rounded-xl hover:bg-green-400 cursor-pointer'>Send</button>
       
      </div>
       <div><h1 className="text-lg">Message: {messageReceived}</h1></div>
    </>
  )
}

export default App

"use client"
import { useSocket } from '@/contexts/SocketProvider';
import { Button } from '@workspace/ui/components/button';
import { Input } from '@workspace/ui/components/input';
import React, { useState } from 'react'

type Props = {}

const Page = (props: Props) => {
  const { sendMessage } = useSocket();
  const [message, setMessage] = useState("");

  return (
    <div className='flex flex-col gap-4 items-center justify-center h-screen w-screen px-16'>
      <div className="h-[60vh] w-full rounded-lg border border-gray-200 p-4">
        <header className='text-lg font-bold'>All Messages will appear here</header>
        <div className="flex flex-col gap-2">

        </div>
      </div>
      <div className="flex items-center justify-center gap-4 w-full">
        <Input 
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Enter message"
        />
        <Button className='w-36' onClick={() => {
          sendMessage(message);
        }}>Send Message</Button>
      </div>
    </div>
  )
}

export default Page
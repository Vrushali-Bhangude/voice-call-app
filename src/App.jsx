import React, { useEffect, useRef } from 'react'
import { ZIM } from "zego-zim-web";
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';

const App = () => {

const zpRef = useRef(null)
const userID = "user_" + Math.floor(Math.random() * 10000); 
const userName = "react_" + userID;
const appID = 877109531;
const serverSecret = "c1592c748915f9ae3160cae1c0d23755";

const TOKEN = ZegoUIKitPrebuilt.generateKitTokenForTest(appID, serverSecret,null, userID, userName);

useEffect(() => {
  const zp = ZegoUIKitPrebuilt.create(TOKEN);
  zpRef.current=zp
zp.addPlugins({ ZIM });
}, [TOKEN]);

function invite(callType) {
  const targetUser = {
    userID: prompt("Enter User ID"),
    userName: prompt("Enter User Name"),
  };

  if (zpRef.current) {
    zpRef.current
      .sendCallInvitation({
        callees: [targetUser],
        callType,
        timeout: 60,
      })
      .then((res) => {
        console.warn(res);
      })
      .catch((err) => {
        console.warn(err);
      });
  } else {
    console.warn("ZegoUIKitPrebuilt instance not ready yet");
  }

}

  return (
   <div className='w-full h-screen bg-gradient-to-b from-[#1a2229] to-black flex items-center justify-center '>
     <div className=' w-[500px] h-[400px] bg-[#0d1014] border-2 border-[#313030] flex flex-col items-center justify-center gap-[20px]'  >

       <h2 className='text-[white] text-[20px]'>
        <span className='text-blue-500'>
           UserName:
          </span>{userName}</h2>

         <h2 className='text-[white] text-[20px]'>
        <span className='text-blue-500'>
           UserID:
          </span>{userID}</h2>

          <button className='w-[200px] h-[50px] rounded-2xl bg-white text-black text-20px ' onClick={()=>invite(ZegoUIKitPrebuilt.InvitationTypeVoiceCall)}>Voice Call</button>
          <button className='w-[200px] h-[50px] rounded-2xl bg-white text-black text-20px ' onClick={()=>invite(ZegoUIKitPrebuilt.InvitationTypeVideoCall)}>Video Call</button>
     </div>

   </div>
  )
}

export default App
"use client"

import { useEffect } from "react";

interface TimerProps{
  timeLeft: number;
  setTimeLeft: React.Dispatch<React.SetStateAction<number>>;
  onTimeUp:() => void;

}

export const Timer = ({
  timeLeft,
  setTimeLeft,
  onTimeUp
}:TimerProps) => {

  useEffect(()=>{
    if (timeLeft <= 0){
      onTimeUp ();
      return;
    }

    const timer = setInterval (()=>{
      setTimeLeft((prev)=> prev -1 );
    }, 1000);

    return () => clearInterval(timer);

  
  },[timeLeft, setTimeLeft, onTimeUp])


  return (
    <div className='flex items-center justify-between'>
      <span className=' text-sx uppercase tracking-widest  text-slate-400'>TIME LEFT </span>
      <div className={`rounded-full border px-4 py-2 text-sm fon-bold ${timeLeft <=5 ? "border-red-400/30 bg-red-400/10 text-red-400 "
        :"border-sky-400/20 bg-sky-400/10 text-sky-400"
      } `} >
        00:{timeLeft.toString().padStart(2,"0")}

      </div>

    </div>
  )
}


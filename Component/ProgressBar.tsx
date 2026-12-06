
interface ProgressBarProps{
  currentQuestion: number;
  totalQuestion: number;

}

export default function ProgressBar ({
  currentQuestion,
  totalQuestion,
}:ProgressBarProps){

  const progress = (currentQuestion / totalQuestion)*100

  return(
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-widest text-slate-500">
          Progress
        </span>
        <span>{currentQuestion}/ {totalQuestion}</span>
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
        <div className="h-full rounded-full bg-sky-400 transition-all duration-500 ease-out" style={{width: `${progress}%`}}/>

        

      </div>
    

    </div>
  );
}
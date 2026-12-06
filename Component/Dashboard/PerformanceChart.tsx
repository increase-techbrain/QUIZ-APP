import { TrendingUp } from "lucide-react";
import { QuizResult } from "./RecentQuize"

interface PerformanceChartProps{
  results: QuizResult [];
}


export default function PerformanceChart ({
  results,

}:PerformanceChartProps){

  const recentResults = [...results].slice(0,7).reverse ();
  return(
   <section id="Performance"  className="rounded-2xl border border-white/10 bg-[#0a1220] p-5 sm:p-6">
     <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-white">
            Performance overview
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Accuracy across your recent quizzes
          </p>
        </div>
         <span className="rounded-xl bg-sky-400/10 p-3 text-sky-300">
          <TrendingUp size={20} />
        </span>
      </div>
      {recentResults.length === 0 ? (
        <div className="flex min-h-48 flex-col items-center justify-center text-center">
          <TrendingUp size={25} className="mb-3 text-slate-500" />
          <p className="font-medium text-slate-200">
            Your progress starts here
          </p>
          <p className="mt-2 text-sm text-slate-500">
            Complete a quiz to see your accuracy chart.
          </p>
        </div>
      ) : (
           <>
          <div className="flex h-56 items-end gap-3 border-b border-l border-white/10 px-2 pt-5 sm:gap-5">
            {recentResults.map((result, index) => {
              const percentage = Math.max(
                0,
                Math.min(100, Number(result.percentage) || 0),
              );

               return (
                <div
                  key={`${result.created_at}-${index}`}
                  className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
                  title={`${percentage}% accuracy`}
                >
                  <span className="text-xs text-slate-300">
                    {percentage}%
                  </span>

                  <div className="flex h-full w-full items-end justify-center">
                    <div
                      className="w-full max-w-12 rounded-t-lg bg-sky-400 transition-all duration-500 hover:bg-sky-300"
                      style={{ height: `${Math.max(percentage, 2)}%` }}
                    />
                  </div>
                     <span className="max-w-full truncate text-[10px] text-slate-500">
                    {index + 1}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-sky-400" />
              Accuracy
            </span>
            <span>Oldest to newest →</span>
          </div>
        </>

     )}

   </section>
  );
}
import { BookOpen, CheckCircle2, XCircle } from "lucide-react";

export interface QuizResult{
  user_id: string;
  player_name: string;
  score: number;
  total_question:number;
  correct_answers:number;
  incorrect_answers:number;
  percentage: number;
  created_at: string;
}

interface RecentQuizeProps{
  results:QuizResult []
}

function formatDate(value:string){
  const date = new Date(value);
  if (Number.isNaN(date.getTime ())){
    return "Date unavailable";
  }

  return new Intl.DateTimeFormat("en",{
    day: "numeric",
    month: "short",
    year:"numeric",
  }).format(date)
}





export default function RecentQuize ({
  results,
}:RecentQuizeProps){

  return(
    <section className="mt-8 rounded-2xl border border-white/10 bg-[#0a1220] p-5 sm:p-6">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-white">
            Recent quizzes
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Review your latest attempts
          </p>
        </div>

        <span className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-400">
          {results.length} attempts
        </span>
      </div>
      {results.length === 0 ? (
        <div className=" flex min-h-40 flex-col items-center justify-center text-center ">
           <BookOpen size={26} className="mb-3 text-slate-500" />
          <h3 className="font-semibold text-white">
            No quizzes yet
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            Complete your first quiz to see your history here.
          </p>
        </div>
      ):(

        <div className="overflow-x-auto ">
          <table className="w-full min-w-[600px] text-left">

            <thead>
              <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-slate-500">
               <th className="px-3 py-4 font-medium">Attempt</th>
                <th className="px-3 py-4 font-medium">Date</th>
                <th className="px-3 py-4 font-medium">Score</th>
                <th className="px-3 py-4 font-medium">Accuracy</th>
                <th className="px-3 py-4 font-medium">Status</th>


              </tr>
            </thead>

            <tbody>
              {results.map((result, index)=>{
                const percentage = Math.max(
                  0, 
                  Math.min (100, Number(result.percentage) || 0),
                );

                const passed = percentage >= 50;

                return(
                  <tr key={`${result.created_at}-${index}`} className="border-b border-white/[0.06] last:border-0 hover:bg-white/[0.02]"
                  >
                    <td className="px-3 py-4">
                         <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-400/10 text-sky-300">
                          <BookOpen size={17} />
                        </span>
                        <div>
                           <p className="font-medium text-slate-200">
                            {result.player_name || `Quiz ${index + 1}`}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {result.total_question} questions
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-3 py-4 text-sm text-slate-400">
                      {formatDate(result.created_at)}
                    </td>

                    <td className="px-3 py-4 text-sm text-white">
                      {result.score}
                    </td>

                    <td className="px-3 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-1.5 w-16 overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full bg-sky-400"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                        <span className="text-sm text-slate-300">
                          {percentage}%
                        </span>
                      </div>
                    </td>

                     <td className="px-3 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs ${
                          passed
                            ? "bg-emerald-400/10 text-emerald-300"
                            : "bg-amber-400/10 text-amber-300"
                        }`}
                      >
                        {passed ? (
                          <CheckCircle2 size={13} />
                        ) : (
                          <XCircle size={13} />
                        )}
                        {passed ? "Good" : "Keep practicing"}
                      </span>
                    </td>
                  </tr>
                );
              })}

            </tbody>

          </table>

        </div>

      )}

    </section>
  )
}

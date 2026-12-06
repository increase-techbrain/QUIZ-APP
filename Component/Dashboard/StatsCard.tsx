import { ReactNode } from "react";

interface StatsCardProps{
  title: string;
  value: string|number;
  subtitle: string;
  icon: ReactNode;

}

export default function  StatsCard ({
  title,
  value,
  subtitle,
  icon
}:StatsCardProps){
  return(
    <article className="rounded-2xl border border-white/10 bg-[#0a1220] p-5 transition hover:border-sky-400/30">
      <div className="mb-5 flex items-center justify-between gap-3">
        <p className="text-sm text-slate-400">{title}</p>
          <span className="rounded-xl bg-sky-400/10 p-2.5 text-sky-300">
          {icon}
        </span>

      </div>

        <p className="text-3xl font-bold tracking-tight text-white">
        {value}
      </p>


      <p className="mt-2 text-xs text-slate-500">{subtitle}</p>
    </article>



    
  )
}
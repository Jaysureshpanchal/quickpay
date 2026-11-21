
import { ArrowUpRight } from "lucide-react";

function StatCard({ title, value, icon: Icon }) {
  return (
    <div
      className="
        group relative overflow-hidden
        bg-white rounded-2xl p-6
        border border-slate-200
        shadow-sm
        hover:shadow-xl
        hover:shadow-slate-200/70
        hover:-translate-y-1
        hover:border-emerald-200
        transition-all duration-300
        motion-reduce:transform-none
      "
    >
      {/* Decorative background glow */}
      <div
        className="
          absolute -right-8 -top-8
          w-32 h-32 rounded-full
          bg-emerald-100/70 blur-2xl
          opacity-0
          group-hover:opacity-100
          transition-opacity duration-300
        "
      />

      <div className="relative z-10">

        {/* Card Header */}
        <div className="flex justify-between items-start">

          {/* Icon */}
          <div
            className="
              bg-emerald-50 p-3 rounded-2xl
              group-hover:bg-emerald-100
              transition-colors duration-300
            "
          >
            <Icon
              size={23}
              className="text-emerald-600"
            />
          </div>

          {/* Decorative arrow */}
          <ArrowUpRight
            size={20}
            className="
              text-slate-300
              group-hover:text-emerald-600
              transition-colors duration-300
            "
          />
        </div>

        {/* Card Title */}
        <p className="text-sm font-medium text-slate-500 mt-6">
          {title}
        </p>

        {/* Card Value */}
        <h3
          className="
            text-3xl font-bold
            tracking-tight text-slate-900
            mt-2 break-words
          "
        >
          {value}
        </h3>

        {/* Animated underline */}
        <div
          className="
            mt-5 h-1 w-12
            bg-emerald-500 rounded-full
            group-hover:w-full
            transition-all duration-500
          "
        />
      </div>
    </div>
  );
}

export default StatCard;

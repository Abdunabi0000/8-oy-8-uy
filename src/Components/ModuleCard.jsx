import React from "react";


const ModuleCard = ({ index = 1, title = "", items = [], onLessonClick }) => {
  const formattedIndex = String(index).padStart(2, "0");

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 flex flex-col min-h-[220px]">
      <div className="flex justify-between items-start mb-4">
        <div className="text-sm font-semibold text-gray-800">{title}</div>
        <div className="text-3xl font-bold text-gray-800 opacity-90 leading-none">{formattedIndex}</div>
      </div>

      <ul className="flex flex-col gap-3 mt-2">
        {items?.map((it, i) => {
          const key = it.id ?? `${index}-${i}`;
          return (
            <li
              key={key}
              onClick={() => onLessonClick && onLessonClick(it)}
              onKeyDown={(e) => {
                if (onLessonClick && (e.key === "Enter" || e.key === " ")) onLessonClick(it);
              }}
              role={onLessonClick ? "button" : undefined}
              tabIndex={onLessonClick ? 0 : -1}
              className="flex justify-between items-center bg-gray-50 rounded-md px-3 py-2 border border-transparent hover:bg-white hover:translate-y-[-2px] transition-all cursor-pointer"
            >
              <div className="min-w-0">
                <div className="text-sm font-semibold text-gray-800 truncate">{it.title}</div>
                {it.subtitle && <div className="text-xs text-gray-500">{it.subtitle}</div>}
              </div>

              {it.duration && (
                <div className="text-xs text-gray-600 bg-white border border-gray-100 px-3 py-1 rounded-full ml-4">
                  {it.duration}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ModuleCard;
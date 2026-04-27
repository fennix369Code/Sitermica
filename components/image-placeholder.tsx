export function ImagePlaceholder({ 
  label, 
  path, 
  className = "" 
}: { 
  label: string; 
  path: string; 
  className?: string;
}) {
  return (
    <div className={`flex flex-col items-center justify-center bg-slate-100 border-2 border-dashed border-slate-300 text-slate-500 p-6 w-full h-full min-h-[300px] transition-all hover:bg-slate-50 ${className}`}>
      <span className="font-bold text-lg md:text-xl mb-2 text-center font-heading">{label}</span>
      <div className="bg-white px-3 py-1 rounded border border-slate-200 mt-2 shadow-sm text-center">
        <span className="text-xs md:text-sm font-mono text-slate-500 break-words">Ruta: {path}</span>
      </div>
    </div>
  );
}

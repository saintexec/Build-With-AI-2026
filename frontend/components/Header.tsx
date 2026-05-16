export default function Header() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-10">
      <div className="flex-1" />
      <div className="flex items-center space-x-4">
        <span className="text-sm font-medium text-gray-700">Sarah (Admin)</span>
        <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center text-sm font-bold text-slate-500 overflow-hidden">
          S
        </div>
      </div>
    </header>
  );
}

export function ChatHeader() {
  return (
    <header className="header-blur border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3 sm:gap-4">
        <div className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all duration-300">
          <img src="/logo.png" alt="Kamera.az" className="w-6 h-6 sm:w-7 sm:h-7 object-contain" />
        </div>
        <div className="flex-1">
          <h1 className="text-lg sm:text-xl font-bold gradient-text">Kamera.az</h1>
          <p className="text-xs sm:text-sm text-gray-400">AI Məsləhətçi</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-300">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse shadow-lg shadow-emerald-400/50"></div>
            <span className="hidden sm:inline">Aktiv</span>
          </div>
        </div>
      </div>
    </header>
  );
}

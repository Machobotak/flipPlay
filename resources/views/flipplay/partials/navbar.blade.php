    <!-- Navbar -->
    <header class="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-neutral-950/90 backdrop-blur-md">
        <nav class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 md:px-8">
            <a href="#" class="text-xl font-bold tracking-tight">FlipPlay</a>

            <ul id="nav-links" class="hidden items-center gap-5 md:flex">
                <li><a href="#media" data-nav="home" class="text-sm text-neutral-400 transition hover:text-white">Beranda</a></li>
                <li><a href="#media" data-nav="anime" class="text-sm text-neutral-400 transition hover:text-white">Anime</a></li>
                <li><a href="#media" data-nav="movie" class="text-sm text-neutral-400 transition hover:text-white">Movie</a></li>
                <li><a href="#media" data-nav="series" class="text-sm text-neutral-400 transition hover:text-white">Series</a></li>
                <li id="nav-studio" class="hidden">
                    <a href="#studio-section" class="text-sm font-medium text-orange-400 transition hover:text-orange-300">Studio</a>
                </li>
            </ul>

            <div class="flex items-center gap-3">
                <div id="auth-area" class="flex items-center gap-3">
                    <div id="auth-guest" class="flex items-center gap-3">
                        <button id="open-login" type="button" class="text-sm text-neutral-300 transition hover:text-white">Masuk</button>
                        <button id="open-register" type="button" class="rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-neutral-200">Daftar</button>
                    </div>
                    <div id="user-info" class="hidden items-center gap-3">
                        <div class="text-right">
                            <p id="user-name" class="max-w-[10rem] truncate text-sm font-medium"></p>
                            <span id="user-role" class="text-[11px] font-semibold uppercase tracking-wide text-orange-400"></span>
                        </div>
                        <button id="logout-btn" type="button" class="rounded-full border border-neutral-700 px-4 py-2 text-sm transition hover:bg-neutral-800">Logout</button>
                    </div>
                </div>

                <button id="menu-btn" type="button" class="p-2 text-neutral-200 transition hover:text-white md:hidden" aria-label="Buka menu" aria-expanded="false">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>
        </nav>

        <div id="mobile-menu" class="hidden border-t border-white/5 bg-neutral-950 px-6 py-5 md:hidden">
            <ul class="space-y-3">
                <li><a href="#media" data-nav="home" class="block text-sm text-neutral-300 hover:text-white">Beranda</a></li>
                <li><a href="#media" data-nav="anime" class="block text-sm text-neutral-300 hover:text-white">Anime</a></li>
                <li><a href="#media" data-nav="movie" class="block text-sm text-neutral-300 hover:text-white">Movie</a></li>
                <li><a href="#media" data-nav="series" class="block text-sm text-neutral-300 hover:text-white">Series</a></li>
                <li id="nav-studio-mobile" class="hidden">
                    <a href="#studio-section" class="block text-sm font-medium text-orange-400 hover:text-orange-300">Studio</a>
                </li>
            </ul>
        </div>
    </header>

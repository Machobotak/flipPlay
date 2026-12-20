    @php
        $navTypes = ['anime' => 'Anime', 'movie' => 'Movie', 'series' => 'Series'];
    @endphp

    <!-- Navbar -->
    <header class="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-neutral-950/95 backdrop-blur-md">
        <nav aria-label="Navigasi utama" class="container-page flex h-16 items-center justify-between gap-4">
            <div class="flex items-center gap-8">
                <a href="{{ route('home') }}" class="rounded-md">@include('flipplay.partials.logo')</a>

                <ul id="nav-links" class="hidden items-center gap-6 md:flex">
                    <li><a href="{{ route('home') }}" data-nav="home" class="nav-link py-2">Beranda</a></li>
                    @foreach ($navTypes as $type => $label)
                        <li><a href="{{ route('home', ['type' => $type]) }}#media" data-nav="{{ $type }}" class="nav-link py-2">{{ $label }}</a></li>
                    @endforeach
                    <li id="nav-studio" class="hidden">
                        <a href="{{ route('studio') }}" @if (request()->routeIs('studio')) aria-current="page" @endif class="nav-link py-2">Studio</a>
                    </li>
                </ul>
            </div>

            <div class="flex items-center gap-1 sm:gap-3">
                <div id="auth-area" class="flex items-center">
                    <div id="auth-guest" class="flex items-center gap-1">
                        <a href="{{ route('login') }}" class="btn px-3 text-neutral-200 hover:text-white sm:px-4">Masuk</a>
                        <a href="{{ route('register') }}" class="btn btn-secondary px-4">Daftar</a>
                    </div>
                    <div id="user-info" class="hidden items-center">
                        <div id="profile-area" class="relative">
                            <button id="user-profile" type="button" aria-label="Menu profil" aria-expanded="false" aria-controls="profile-menu" class="flex min-h-11 items-center gap-2.5 rounded-full py-1 pl-1 pr-2 text-left transition-colors hover:bg-white/10 sm:pr-3">
                                <span id="user-initial" aria-hidden="true" class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-500 text-sm font-bold uppercase text-neutral-950"></span>
                                <span class="hidden leading-tight sm:block">
                                    <span id="user-name" class="block max-w-[10rem] truncate text-sm font-medium"></span>
                                    <span id="user-role" class="block text-xs capitalize text-neutral-400"></span>
                                </span>
                                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4 text-neutral-400"><path d="m5 7.5 5 5 5-5" /></svg>
                            </button>
                            <div id="profile-menu" class="hidden absolute right-0 top-full mt-2 w-52 rounded-xl bg-neutral-900 p-1.5 shadow-xl ring-1 ring-white/10">
                                <a href="{{ route('collection') }}" class="flex min-h-11 items-center rounded-lg px-3 text-sm transition-colors hover:bg-white/10">Koleksi Saya</a>
                                <a id="profile-studio" href="{{ route('studio') }}" class="hidden min-h-11 items-center rounded-lg px-3 text-sm transition-colors hover:bg-white/10">Creator Studio</a>
                                <div class="my-1.5 border-t border-white/10"></div>
                                <button id="logout-btn" type="button" class="flex min-h-11 w-full items-center rounded-lg px-3 text-left text-sm text-red-400 transition-colors hover:bg-white/10">Keluar</button>
                            </div>
                        </div>
                    </div>
                </div>

                <button id="menu-btn" type="button" class="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-neutral-200 transition-colors hover:bg-white/10 md:hidden" aria-label="Menu" aria-expanded="false" aria-controls="mobile-menu">
                    <svg aria-hidden="true" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h16" />
                    </svg>
                </button>
            </div>
        </nav>

        <div id="mobile-menu" class="hidden border-t border-white/10 md:hidden">
            <ul class="container-page py-2">
                <li><a href="{{ route('home') }}" data-nav="home" class="nav-link flex min-h-12 items-center text-base">Beranda</a></li>
                @foreach ($navTypes as $type => $label)
                    <li><a href="{{ route('home', ['type' => $type]) }}#media" data-nav="{{ $type }}" class="nav-link flex min-h-12 items-center text-base">{{ $label }}</a></li>
                @endforeach
                <li id="nav-studio-mobile" class="hidden">
                    <a href="{{ route('studio') }}" @if (request()->routeIs('studio')) aria-current="page" @endif class="nav-link flex min-h-12 items-center text-base">Studio</a>
                </li>
            </ul>
        </div>
    </header>

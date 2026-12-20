    <!-- Footer -->
    <footer class="border-t border-white/10 text-sm text-neutral-400">
        <div class="container-page flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
            <div>
                @include('flipplay.partials.logo')
                <p class="mt-2">&copy; {{ date('Y') }} FlipPlay. Katalog anime, movie, dan series.</p>
            </div>
            <nav aria-label="Navigasi footer">
                <ul class="-mx-2 flex flex-wrap gap-x-2">
                    <li><a href="{{ route('home') }}" data-nav="home" class="inline-flex min-h-11 items-center px-2 transition-colors hover:text-white">Beranda</a></li>
                    <li><a href="{{ route('collection') }}" class="inline-flex min-h-11 items-center px-2 transition-colors hover:text-white">Koleksi Saya</a></li>
                    <li><a href="{{ route('studio') }}" class="inline-flex min-h-11 items-center px-2 transition-colors hover:text-white">Creator Studio</a></li>
                    <li><a href="{{ route('home') }}#contact" class="inline-flex min-h-11 items-center px-2 transition-colors hover:text-white">Kontak</a></li>
                </ul>
            </nav>
        </div>
    </footer>

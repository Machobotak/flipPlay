        <!-- Media -->
        <section id="media" class="scroll-mt-16 pb-20 pt-10">
            <div class="container-page">
                <div class="flex items-baseline gap-3">
                    <h2 class="text-2xl font-bold tracking-tight md:text-3xl">Katalog</h2>
                    <p id="catalog-total" aria-live="polite" class="text-sm text-neutral-400"></p>
                </div>

                <div role="search" class="mt-5 flex flex-wrap items-center gap-3">
                    <div class="relative w-full md:w-72 lg:w-80">
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
                        <input id="search-input" type="search" placeholder="Cari judul" aria-label="Cari judul media" autocomplete="off" class="field pl-10">
                    </div>

                    <div id="type-pills" role="group" aria-label="Jenis media" class="grid w-full grid-cols-4 rounded-lg bg-neutral-800 p-1 sm:w-auto">
                        @foreach (['' => 'Semua', 'anime' => 'Anime', 'movie' => 'Movie', 'series' => 'Series'] as $type => $label)
                            <button type="button" data-type="{{ $type }}" aria-pressed="{{ $type === '' ? 'true' : 'false' }}" class="min-h-9 rounded-md px-3 text-sm font-medium text-neutral-300 transition-colors hover:text-white aria-pressed:bg-neutral-950 aria-pressed:text-white sm:px-4">{{ $label }}</button>
                        @endforeach
                    </div>

                    <select id="genre-filter" aria-label="Genre" class="field w-auto flex-1 sm:flex-none">
                        <option value="">Semua genre</option>
                    </select>

                    <button id="reset-filter" type="button" class="btn hidden px-3 text-orange-400 hover:text-orange-300">Hapus filter</button>
                </div>

                <div id="catalog-error" role="alert" class="alert-error mt-6 hidden">
                    <p id="error-message"></p>
                    <button id="catalog-retry" type="button" class="btn btn-secondary mt-3">Coba lagi</button>
                </div>

                <div id="media-grid" class="mt-6 grid grid-cols-2 gap-x-4 gap-y-7 transition-opacity sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-x-5"></div>

                <div class="mt-10">
                    @include('flipplay.partials.pagination', ['prefix' => 'catalog'])
                </div>
            </div>
        </section>

        <!-- Media -->
        <section id="media" class="scroll-mt-24 bg-neutral-900 px-6 py-16 md:px-8">
            <div class="mx-auto max-w-7xl">
                <h2 class="text-3xl font-bold">Koleksi Media</h2>

                <div class="my-6">
                    <input
                        id="search-input"
                        type="text"
                        placeholder="Cari judul media..."
                        class="w-full rounded-lg border border-neutral-700 bg-neutral-800 px-4 py-3 text-white placeholder-neutral-400 transition focus:border-white focus:outline-none md:max-w-md"
                    >
                </div>

                <div class="mb-6 flex flex-wrap items-center gap-3">
                    <div id="type-pills" class="flex flex-wrap gap-3">
                        <button type="button" data-type="anime" class="rounded-full border border-neutral-600 px-4 py-2 text-sm text-neutral-200 transition hover:bg-neutral-700">Anime</button>
                        <button type="button" data-type="movie" class="rounded-full border border-neutral-600 px-4 py-2 text-sm text-neutral-200 transition hover:bg-neutral-700">Movie</button>
                        <button type="button" data-type="series" class="rounded-full border border-neutral-600 px-4 py-2 text-sm text-neutral-200 transition hover:bg-neutral-700">Series</button>
                    </div>
                    <div id="genre-pills" class="flex flex-wrap gap-3"></div>
                    <button id="reset-filter" type="button" class="rounded-full border border-orange-400 px-4 py-2 text-sm text-orange-400 transition hover:bg-orange-500 hover:text-white">
                        Reset Filter
                    </button>
                </div>

                <p id="loading" class="py-4 text-neutral-400">Memuat media...</p>
                <p id="error-message" class="hidden py-4 text-red-500"></p>

                <div id="media-grid" class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"></div>
            </div>
        </section>

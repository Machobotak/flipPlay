        <!-- Hero: kartu poster diisi dari katalog oleh views/deck.js -->
        <section id="hero" class="relative isolate overflow-hidden pt-16">
            <img id="deck-ambient" alt="" aria-hidden="true" class="pointer-events-none absolute inset-0 -z-10 hidden h-full w-full scale-125 object-cover opacity-35 blur-3xl">
            <div class="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-neutral-950/40 via-neutral-950/50 to-neutral-950"></div>

            <div class="container-page grid items-center gap-10 py-10 md:py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-20">
                <div class="max-w-xl">
                    <h1 class="text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">Balik posternya, temukan tontonan baru.</h1>
                    <p class="mt-5 max-w-[46ch] text-base leading-relaxed text-neutral-200 md:text-lg">
                        Telusuri anime, movie, dan series, lalu simpan favoritmu dalam satu koleksi.
                    </p>
                    <a id="cta-watch" href="#media" class="btn btn-primary mt-7 px-6 text-base">Jelajahi katalog</a>
                </div>

                <div id="deck" class="grid grid-cols-[8rem_1fr] items-center gap-5 sm:grid-cols-[13rem_1fr] sm:gap-8 lg:grid-cols-[16rem_1fr]">
                    <div class="aspect-[2/3] [perspective:1200px]">
                        <div id="deck-card" class="flip-inner relative h-full w-full">
                            <img data-face alt="" class="flip-face shadow-2xl">
                            <img data-face alt="" class="flip-face flip-face-back shadow-2xl">
                        </div>
                    </div>
                    <div class="min-w-0">
                        <div aria-live="polite">
                            <h2 id="deck-title" class="line-clamp-2 text-xl font-bold sm:text-2xl"></h2>
                            <p id="deck-meta" class="mt-1 text-sm text-neutral-300"></p>
                            <p id="deck-synopsis" class="mt-3 line-clamp-3 text-sm leading-relaxed text-neutral-200 max-sm:hidden"></p>
                        </div>
                        <div id="deck-actions" class="invisible mt-4 flex flex-wrap gap-2 sm:mt-5">
                            <button id="deck-next" type="button" class="btn btn-secondary">
                                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4"><path d="M20 11a8 8 0 0 0-14.3-4M4 4v4h4M4 13a8 8 0 0 0 14.3 4M20 20v-4h-4" /></svg>
                                Balik poster
                            </button>
                            <button id="deck-detail" type="button" class="btn px-3 text-neutral-200 underline decoration-white/30 underline-offset-4 hover:text-white">Lihat detail</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>

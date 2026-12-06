        <!-- Creator Studio -->
        <section id="studio-section" class="hidden scroll-mt-24 bg-neutral-950 px-6 py-16 md:px-8">
            <div class="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
                <div>
                    <h2 class="text-3xl font-bold">Creator Studio</h2>
                    <p class="mt-2 text-neutral-400">Kelola katalog media FlipPlay.</p>

                    <form id="studio-form" class="mt-6 space-y-4">
                        <div>
                            <label for="studio-title" class="mb-1 block text-sm font-medium">Judul</label>
                            <input id="studio-title" name="title" type="text" required class="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-2.5 text-white placeholder-neutral-500 transition focus:border-white focus:outline-none">
                        </div>

                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label for="studio-type" class="mb-1 block text-sm font-medium">Jenis</label>
                                <select id="studio-type" name="type" required class="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-2.5 text-white transition focus:border-white focus:outline-none">
                                    <option value="anime">Anime</option>
                                    <option value="movie">Movie</option>
                                    <option value="series">Series</option>
                                </select>
                            </div>
                            <div>
                                <label for="studio-genre" class="mb-1 block text-sm font-medium">Genre</label>
                                <input id="studio-genre" name="genre" type="text" required class="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-2.5 text-white placeholder-neutral-500 transition focus:border-white focus:outline-none">
                            </div>
                        </div>

                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label for="studio-studio" class="mb-1 block text-sm font-medium">Studio</label>
                                <input id="studio-studio" name="studio" type="text" class="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-2.5 text-white placeholder-neutral-500 transition focus:border-white focus:outline-none">
                            </div>
                            <div>
                                <label for="studio-episodes" class="mb-1 block text-sm font-medium">Total Episode</label>
                                <input id="studio-episodes" name="total_episodes" type="number" min="1" max="10000" class="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-2.5 text-white placeholder-neutral-500 transition focus:border-white focus:outline-none">
                            </div>
                        </div>

                        <div>
                            <label for="studio-synopsis" class="mb-1 block text-sm font-medium">Sinopsis</label>
                            <textarea id="studio-synopsis" name="synopsis" rows="3" class="w-full resize-none rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-2.5 text-white placeholder-neutral-500 transition focus:border-white focus:outline-none"></textarea>
                        </div>

                        <div>
                            <label for="studio-thumbnail" class="mb-1 block text-sm font-medium">Thumbnail</label>
                            <input id="studio-thumbnail" name="thumbnail" type="file" accept="image/jpeg,image/png,image/jpg,image/webp" class="block w-full text-sm text-neutral-400 file:mr-4 file:rounded-full file:border-0 file:bg-neutral-800 file:px-4 file:py-2 file:text-sm file:text-white hover:file:bg-neutral-700">
                            <p class="mt-1 text-xs text-neutral-500">Maksimal 2MB (jpeg, png, jpg, webp).</p>
                        </div>

                        <p id="studio-error" class="hidden text-sm text-red-500"></p>

                        <div class="flex gap-3">
                            <button id="studio-submit" type="submit" class="rounded-full bg-orange-500 px-6 py-2.5 font-medium text-white transition hover:bg-orange-600">Simpan Media</button>
                            <button id="studio-cancel" type="button" class="hidden rounded-full border border-neutral-700 px-6 py-2.5 transition hover:bg-neutral-800">Batal</button>
                        </div>
                    </form>
                </div>

                <div>
                    <h3 class="text-lg font-semibold">Daftar Media</h3>
                    <div id="studio-list" class="mt-4 space-y-2"></div>
                </div>
            </div>
        </section>

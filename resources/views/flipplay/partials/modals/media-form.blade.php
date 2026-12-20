    <!-- Form tambah/edit media -->
    <dialog id="studio-modal" aria-labelledby="studio-form-title" class="dialog max-w-2xl">
        <form id="studio-form" novalidate>
            <h2 id="studio-form-title" class="px-5 pt-6 text-xl font-bold sm:px-7">Tambah Media</h2>

            <div class="grid gap-5 px-5 py-5 sm:grid-cols-2 sm:px-7">
                <div class="sm:col-span-2">
                    <label for="studio-title" class="field-label">Judul</label>
                    <input id="studio-title" name="title" type="text" required maxlength="255" class="field">
                    <p data-field-error="title" class="field-error hidden"></p>
                </div>

                <div>
                    <label for="studio-type" class="field-label">Jenis</label>
                    <select id="studio-type" name="type" required class="field">
                        <option value="anime">Anime</option>
                        <option value="movie">Movie</option>
                        <option value="series">Series</option>
                    </select>
                    <p data-field-error="type" class="field-error hidden"></p>
                </div>
                <div>
                    <label for="studio-genre" class="field-label">Genre</label>
                    <input id="studio-genre" name="genre" type="text" required maxlength="100" list="studio-genre-options" autocomplete="off" placeholder="Pilih atau ketik genre" class="field">
                    <datalist id="studio-genre-options"></datalist>
                    <p data-field-error="genre" class="field-error hidden"></p>
                </div>

                <div>
                    <label for="studio-studio" class="field-label">Studio <span class="font-normal text-neutral-400">(opsional)</span></label>
                    <input id="studio-studio" name="studio" type="text" maxlength="255" class="field">
                    <p data-field-error="studio" class="field-error hidden"></p>
                </div>
                <div>
                    <label for="studio-episodes" class="field-label">Total episode <span class="font-normal text-neutral-400">(opsional)</span></label>
                    <input id="studio-episodes" name="total_episodes" type="number" inputmode="numeric" min="1" max="10000" class="field">
                    <p data-field-error="total_episodes" class="field-error hidden"></p>
                </div>

                <div class="sm:col-span-2">
                    <label for="studio-synopsis" class="field-label">Sinopsis <span class="font-normal text-neutral-400">(opsional)</span></label>
                    <textarea id="studio-synopsis" name="synopsis" rows="3" class="field resize-y"></textarea>
                    <p data-field-error="synopsis" class="field-error hidden"></p>
                </div>

                <div class="flex items-center gap-4 sm:col-span-2">
                    <img id="studio-preview" alt="Pratinjau cover" class="hidden aspect-[2/3] w-20 shrink-0 rounded-lg object-cover">
                    <div class="min-w-0 flex-1">
                        <label for="studio-thumbnail" class="field-label">Cover <span class="font-normal text-neutral-400">(opsional)</span></label>
                        <input id="studio-thumbnail" name="thumbnail" type="file" accept="image/jpeg,image/png,image/webp" aria-describedby="studio-thumbnail-hint" class="block w-full cursor-pointer text-sm text-neutral-300 file:mr-3 file:min-h-11 file:cursor-pointer file:rounded-full file:border-0 file:bg-white/10 file:px-4 file:text-sm file:font-semibold file:text-white hover:file:bg-white/20">
                        <p id="studio-thumbnail-hint" class="mt-1.5 text-sm text-neutral-400">JPG, PNG, atau WebP, maksimal 2 MB. Rasio 2:3 paling pas.</p>
                        <p data-field-error="thumbnail" class="field-error hidden"></p>
                    </div>
                </div>
            </div>

            <div class="sticky bottom-0 border-t border-white/10 bg-neutral-900 px-5 py-4 sm:px-7">
                <p id="studio-error" role="alert" class="alert-error mb-4 hidden"></p>
                <div class="flex justify-end gap-3">
                    <button id="studio-cancel" type="button" class="btn btn-secondary">Batal</button>
                    <button id="studio-submit" type="submit" class="btn btn-primary">Simpan Media</button>
                </div>
            </div>
        </form>
    </dialog>

    <!-- Media detail modal -->
    <dialog id="detail-modal" aria-label="Detail media" class="dialog max-w-3xl">
        <div class="relative p-5 sm:p-7">
            <button id="detail-close" type="button" class="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full text-neutral-300 transition-colors hover:bg-white/10 hover:text-white" aria-label="Tutup">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="h-5 w-5"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
            <div id="detail-content"></div>
            <div class="mt-6 flex justify-end border-t border-white/10 pt-5">
                <button id="detail-collection-btn" type="button" class="btn btn-primary w-full px-6 sm:w-auto">Tambah ke koleksi</button>
            </div>
        </div>
    </dialog>

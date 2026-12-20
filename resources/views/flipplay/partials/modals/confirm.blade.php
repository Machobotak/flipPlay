    <!-- Dialog konfirmasi -->
    <dialog id="confirm-dialog" aria-labelledby="confirm-title" aria-describedby="confirm-message" class="dialog max-w-sm p-6">
        <form method="dialog">
            <h2 id="confirm-title" class="text-lg font-bold"></h2>
            <p id="confirm-message" class="mt-2 break-words text-sm leading-relaxed text-neutral-300"></p>
            <div class="mt-6 flex justify-end gap-3">
                <button type="submit" value="cancel" autofocus class="btn btn-secondary">Batal</button>
                <button id="confirm-accept" type="submit" value="confirm" class="btn btn-danger"></button>
            </div>
        </form>
    </dialog>

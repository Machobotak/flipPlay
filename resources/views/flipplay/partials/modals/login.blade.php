    <!-- Login modal -->
    <div id="login-modal" class="hidden fixed inset-0 z-[60] items-center justify-center bg-black/70 p-4">
        <form id="login-form" class="w-full max-w-sm rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
            <h2 class="text-xl font-bold">Masuk</h2>
            <p class="mt-1 text-sm text-neutral-400">Gunakan akun FlipPlay Anda.</p>

            <div class="mt-5 space-y-4">
                <div>
                    <label for="login-email" class="mb-1 block text-sm">Email</label>
                    <input id="login-email" type="email" required class="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-4 py-2.5 text-white placeholder-neutral-500 transition focus:border-white focus:outline-none">
                </div>
                <div>
                    <label for="login-password" class="mb-1 block text-sm">Password</label>
                    <input id="login-password" type="password" required class="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-4 py-2.5 text-white placeholder-neutral-500 transition focus:border-white focus:outline-none">
                </div>
            </div>

            <p id="login-error" class="mt-3 hidden text-sm text-red-500"></p>

            <button type="submit" class="mt-5 w-full rounded-full bg-orange-500 py-2.5 font-medium text-white transition hover:bg-orange-600">Masuk</button>

            <p class="mt-4 text-center text-sm text-neutral-400">
                Belum punya akun?
                <button type="button" data-open="register" class="font-medium text-orange-400 hover:text-orange-300">Daftar</button>
            </p>
            <button type="button" data-close-modal class="mt-2 w-full text-center text-xs text-neutral-500 transition hover:text-neutral-300">Tutup</button>
        </form>
    </div>

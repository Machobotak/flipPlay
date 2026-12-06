        <!-- Contact -->
        <section id="contact" class="bg-neutral-900 px-6 py-16 md:px-8">
            <div class="mx-auto max-w-3xl">
                <div class="mb-10 text-center">
                    <h2 class="text-3xl font-bold">Contact Us</h2>
                    <p class="mt-2 text-neutral-400">Punya pertanyaan atau masukan? Kirimkan pesan kepada kami.</p>
                </div>

                <form id="contact-form" class="space-y-6">
                    <div>
                        <label for="name" class="mb-2 block font-medium">Nama</label>
                        <input id="name" name="name" type="text" placeholder="Masukkan nama Anda" class="w-full rounded border border-neutral-700 bg-neutral-950 px-4 py-3 text-white placeholder-neutral-500 transition focus:border-white focus:outline-none">
                    </div>
                    <div>
                        <label for="email" class="mb-2 block font-medium">Email</label>
                        <input id="email" name="email" type="email" placeholder="nama@email.com" class="w-full rounded border border-neutral-700 bg-neutral-950 px-4 py-3 text-white placeholder-neutral-500 transition focus:border-white focus:outline-none">
                    </div>
                    <div>
                        <label for="message" class="mb-2 block font-medium">Pesan</label>
                        <textarea id="message" name="message" rows="5" placeholder="Tuliskan pesan Anda..." class="w-full resize-none rounded border border-neutral-700 bg-neutral-950 px-4 py-3 text-white placeholder-neutral-500 transition focus:border-white focus:outline-none"></textarea>
                    </div>
                    <button type="submit" class="w-full rounded bg-white py-3 font-medium text-black transition hover:bg-neutral-200">Kirim Pesan</button>
                    <p id="contact-feedback" class="hidden text-center text-sm text-emerald-400"></p>
                </form>
            </div>
        </section>

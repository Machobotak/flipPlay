        <!-- Contact -->
        <section id="contact" class="scroll-mt-16 border-t border-white/10 py-16">
            <div class="container-page grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
                <div>
                    <h2 class="text-2xl font-bold tracking-tight md:text-3xl">Hubungi kami</h2>
                    <p class="mt-3 max-w-[40ch] leading-relaxed text-neutral-300">Punya pertanyaan, masukan, atau judul yang ingin ditambahkan? Tulis di sini.</p>
                </div>

                <form id="contact-form" class="grid gap-5 sm:grid-cols-2">
                    <div>
                        <label for="name" class="field-label">Nama</label>
                        <input id="name" name="name" type="text" required autocomplete="name" class="field">
                    </div>
                    <div>
                        <label for="email" class="field-label">Email</label>
                        <input id="email" name="email" type="email" required autocomplete="email" placeholder="nama@email.com" class="field">
                    </div>
                    <div class="sm:col-span-2">
                        <label for="message" class="field-label">Pesan</label>
                        <textarea id="message" name="message" rows="4" required class="field resize-y"></textarea>
                    </div>
                    <div class="flex flex-wrap items-center gap-4 sm:col-span-2">
                        <button type="submit" class="btn btn-secondary px-6">Kirim pesan</button>
                        <p id="contact-feedback" role="status" class="hidden text-sm text-emerald-400"></p>
                    </div>
                </form>
            </div>
        </section>

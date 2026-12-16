<script setup>
// Ecranul de login: ecranul 1 din docs/mockups/, specificația în docs/specs/login.md.
import { ref } from "vue"
import { useRouter } from "vue-router"
import SocialLoginButton from "../components/SocialLoginButton.vue"

// Login simulat: încă nu există server, deci singurul cont stă aici.
// Tot ce e scris în frontend devine public odată ce aplicația e publicată.
const TEST_USERNAME = "Bogdan"
const TEST_EMAIL = "romanbogdan475@gmail.com"
const TEST_PASSWORD = "parola123"

// Rândurile din „Intră cu:”. Un tablou simplu, nu un ref: nu se schimbă niciodată,
// deci Vue nu are nevoie să-l urmărească.
const providers = [
  { name: "Google", icon: "bi-google", color: "text-red-500" },
  { name: "Facebook", icon: "bi-facebook", color: "text-blue-600" },
  { name: "Gmail", icon: "bi-envelope-fill", color: "text-red-600" },
]

// Router-ul, ca să schimbăm ecranul din cod după un login reușit.
const router = useRouter()

// Date reactive: când un ref se schimbă, Vue redesenează părțile paginii care îl folosesc.
// În script îl citești și îl scrii cu .value; în template, fără .value.
const identifier = ref("")       // utilizatorul sau emailul scris (v-model)
const password = ref("")         // parola scrisă (v-model)
const showPassword = ref(false)  // true: parola se vede ca text
const error = ref("")            // eroarea roșie; "" înseamnă că nu se afișează nicio eroare
const notice = ref("")           // mesajul albastru „în curând”; "" înseamnă niciun mesaj

// Rulează când formularul e trimis: butonul „Login” sau Enter într-un câmp.
const login = function () {
  notice.value = ""
  // trim() scoate spațiile scrise din greșeală înainte sau după nume
  const user = identifier.value.trim()
  const knownUser = user === TEST_USERNAME || user === TEST_EMAIL
  if (knownUser && password.value === TEST_PASSWORD) {
    error.value = ""
    router.push("/home")
  } else {
    // Un singur mesaj pentru orice greșeală, ca să nu dezvăluie care câmp a fost greșit
    error.value = "Email sau parolă greșită"
  }
}

// Apelată de SocialLoginButton prin evenimentul lui "select", cu numele furnizorului.
const showSoon = function (provider) {
  error.value = ""
  notice.value = "Autentificarea cu " + provider + " va fi disponibilă în curând."
}

const forgotPassword = function () {
  error.value = ""
  notice.value = "Resetarea parolei va fi disponibilă în curând."
}
</script>

<template>
  <!-- Pagina pe toată înălțimea, cu formularul centrat. Pe telefon formularul ocupă
       toată lățimea; de la 384 px în sus rămâne un card (max-w-sm). -->
  <main class="flex min-h-screen items-center justify-center bg-slate-50 p-4">
    <!-- @submit.prevent: rulează login() și oprește browserul să reîncarce pagina.
         novalidate: verificările proprii ale browserului ar opri formularul înainte să ruleze login(). -->
    <form
      novalidate
      class="w-full max-w-sm space-y-4 rounded-2xl bg-white p-8 shadow"
      @submit.prevent="login"
    >
      <h1 class="pb-4 text-center text-4xl font-bold">VeriHome</h1>

      <!-- v-model: legătură în ambele sensuri între câmp și ref: ce scrii schimbă
           identifier, iar o schimbare a lui identifier din cod schimbă câmpul -->
      <input
        v-model="identifier"
        type="text"
        placeholder="Utilizator sau email"
        aria-label="Utilizator sau email"
        autocomplete="username"
        class="w-full rounded-lg border border-slate-800 px-3 py-2"
      />

      <!-- relative: butonul cu ochiul se așază peste partea din dreapta a câmpului -->
      <div class="relative">
        <!-- :type (v-bind): atributul își ia valoarea din date,
             "text" sau "password", deci același câmp arată sau ascunde parola -->
        <input
          v-model="password"
          :type="showPassword ? 'text' : 'password'"
          placeholder="Parolă"
          aria-label="Parolă"
          autocomplete="current-password"
          class="w-full rounded-lg border border-slate-800 py-2 pl-3 pr-11"
        />
        <!-- type="button": fără el, butonul acesta ar trimite formularul.
             Fiecare clic schimbă showPassword între true și false. -->
        <button
          type="button"
          class="absolute inset-y-0 right-0 px-3 text-slate-500"
          :aria-label="showPassword ? 'Ascunde parola' : 'Arată parola'"
          @click="showPassword = !showPassword"
        >
          <i class="bi" :class="showPassword ? 'bi-eye-slash' : 'bi-eye'"></i>
        </button>
      </div>

      <div class="text-right">
        <button type="button" class="text-sm text-brand hover:underline" @click="forgotPassword">
          Ai uitat parola?
        </button>
      </div>

      <!-- Fără type: un buton dintr-un formular îl trimite implicit, ceea ce rulează login() -->
      <button class="w-full rounded-lg border border-brand bg-brand-light py-2 text-lg font-semibold">
        Login
      </button>

      <!-- v-if: paragraful există doar cât timp mesajul nu e gol ("" e fals) -->
      <p v-if="error" class="text-sm text-red-600">{{ error }}</p>
      <p v-if="notice" class="text-sm text-brand">{{ notice }}</p>

      <div class="pt-2">
        <p class="mb-2 text-sm">Intră cu:</p>
        <!-- v-for: câte un SocialLoginButton pentru fiecare furnizor. :key dă fiecărui rând
             un id unic, ca Vue să știe care rând e care când lista se schimbă.
             Props-urile coboară (:name, :icon, :color); evenimentul urcă (@select). -->
        <SocialLoginButton
          v-for="provider of providers"
          :key="provider.name"
          :name="provider.name"
          :icon="provider.icon"
          :color="provider.color"
          @select="showSoon"
        />
      </div>
    </form>
  </main>
</template>

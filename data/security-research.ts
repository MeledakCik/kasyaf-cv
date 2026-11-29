// Security research shown on /experience and in /llms.txt.
// Rules for this content: no payloads, no exploit steps, no attacker tool
// names, no CVE claims. Describe the research class, the audit work and the
// remediation that was delivered, nothing that would help reproduce an attack.

export type Lang = "en" | "id";

export interface ResearchSection {
  heading: string;
  body: string;
  points?: string[];
}

export interface SecurityResearchItem {
  acronym: string;
  name: string;
  type: Record<Lang, string>;
  stack: string[];
  /** One-line summary under the title. */
  summary: Record<Lang, string>;
  /** Short version: 4 bullets, fit for a one-page CV. */
  cv: Record<Lang, string[]>;
  /** Long version: portfolio write-up. */
  detail: Record<Lang, ResearchSection[]>;
}

export const securityResearch: SecurityResearchItem[] = [
  {
    acronym: "RECES",
    name: "Reserve Engine Command Execute Server",
    type: {
      en: "Independent research · Approved testing · Isolated lab",
      id: "Riset mandiri · Pengujian disetujui · Lab terisolasi",
    },
    stack: ["Next.js", "Laravel", "Node.js", "Dependency / Supply Chain"],
    summary: {
      en: "How built-in command execution, parsers, routing and dependencies in modern web stacks turn into critical server-side risk when input is not filtered and privileges are not limited.",
      id: "Bagaimana fitur command execution bawaan, parser, routing, dan dependency di stack web modern berubah menjadi risiko kritis di sisi server ketika input tidak difilter dan hak akses tidak dibatasi.",
    },
    cv: {
      en: [
        "Conducted independent security research (RECES) into how built-in command execution, parsers, routing and third-party dependencies in Next.js, Laravel and Node.js applications become critical server-side vulnerabilities when input is unfiltered and process privileges are unrestricted.",
        "Audited application entry points and full dependency trees, including transitive packages, in an isolated lab to map recurring risk patterns from user input to server-side execution.",
        "Presented live, controlled demonstrations to stakeholders, translating technical findings into business impact and a prioritized remediation plan.",
        "Delivered hardening guidance (command allowlisting, input validation and sanitization, dependency updates, least-privilege service accounts, server hardening) through responsible disclosure; no third-party data was accessed, stored or shared.",
      ],
      id: [
        "Melakukan riset keamanan mandiri (RECES) tentang bagaimana fitur command execution bawaan, parser, routing, dan dependency pihak ketiga pada aplikasi Next.js, Laravel, dan Node.js dapat menjadi celah kritis di sisi server bila input tidak difilter dan hak akses proses tidak dibatasi.",
        "Mengaudit titik masuk aplikasi dan seluruh pohon dependency, termasuk paket transitif, di lab terisolasi untuk memetakan pola risiko yang berulang dari input pengguna hingga eksekusi di server.",
        "Melakukan demo langsung yang terkontrol di depan stakeholder, menerjemahkan temuan teknis menjadi dampak bisnis dan rencana perbaikan berdasarkan prioritas.",
        "Menyerahkan rekomendasi hardening (allowlist perintah, validasi dan sanitasi input, update dependency, akun layanan least-privilege, hardening server) melalui responsible disclosure; tidak ada data pihak lain yang diakses, disimpan, atau disebarkan.",
      ],
    },
    detail: {
      en: [
        {
          heading: "Background",
          body: "Modern frameworks ship with powerful features: helpers that run system processes, flexible request parsers, dynamic routing and a large ecosystem of packages. Each is safe on its own. The risk shows up in the gaps: user input that reaches one of these features without being filtered, a process running with more privileges than it needs, or an outdated package deep in the dependency tree. RECES (Reserve Engine Command Execute Server) is my research into where those gaps form and how to close them.",
        },
        {
          heading: "Scope",
          body: "The research focuses on server-side applications built with Next.js, Laravel and Node.js. All testing was approved in advance and ran inside an isolated lab.",
          points: [
            "Built-in command and process execution features used by applications",
            "Request parsers, routing and the data flow from user input to server logic",
            "Direct and transitive dependencies (software supply chain)",
            "Privileges and configuration of the process and server running the application",
          ],
        },
        {
          heading: "Approach",
          body: "The work is an audit, not a hunt for one exploit. I map every entry point, trace where input flows, review which dependencies (and which versions) the application actually ships, and check what an application process is allowed to do on the server. Every pattern found is validated in the lab and documented together with its fix.",
        },
        {
          heading: "What I delivered",
          body: "",
          points: [
            "Live, controlled demonstrations for stakeholders, explaining the risk in terms of business impact, not just technical detail",
            "A prioritized remediation plan: command allowlisting, input validation and sanitization, dependency updates and version pinning, least-privilege service accounts, and server hardening",
            "A reusable review checklist for framework features and dependencies, applied in my own Full Stack projects",
          ],
        },
        {
          heading: "Ethics & responsible disclosure",
          body: "I carried out this research on my own, in my own lab, and only with approved testing. I do not access, store or distribute anyone else's data. Findings are shared directly with the relevant stakeholders with a focus on fixes, and I do not publish payloads or exploit steps.",
        },
      ],
      id: [
        {
          heading: "Latar belakang",
          body: "Framework modern membawa fitur yang kuat: helper untuk menjalankan proses sistem, parser request yang fleksibel, routing dinamis, dan ekosistem paket yang besar. Masing-masing aman jika berdiri sendiri. Risiko muncul di celahnya: input pengguna yang sampai ke salah satu fitur itu tanpa difilter, proses yang berjalan dengan hak akses lebih besar dari yang dibutuhkan, atau paket usang jauh di dalam pohon dependency. RECES (Reserve Engine Command Execute Server) adalah riset saya tentang di mana celah itu terbentuk dan bagaimana menutupnya.",
        },
        {
          heading: "Ruang lingkup",
          body: "Riset ini berfokus pada aplikasi sisi server yang dibangun dengan Next.js, Laravel, dan Node.js. Seluruh pengujian sudah mendapat persetujuan sebelumnya dan dijalankan di dalam lab terisolasi.",
          points: [
            "Fitur command dan process execution bawaan yang dipakai aplikasi",
            "Parser request, routing, dan alur data dari input pengguna ke logika server",
            "Dependency langsung maupun transitif (software supply chain)",
            "Hak akses dan konfigurasi proses serta server yang menjalankan aplikasi",
          ],
        },
        {
          heading: "Pendekatan",
          body: "Pekerjaan ini adalah audit, bukan perburuan satu exploit. Saya memetakan setiap titik masuk, menelusuri ke mana input mengalir, meninjau dependency (beserta versinya) yang benar-benar ikut terpasang, dan memeriksa apa saja yang boleh dilakukan proses aplikasi di server. Setiap pola yang ditemukan divalidasi di lab dan didokumentasikan bersama perbaikannya.",
        },
        {
          heading: "Yang saya hasilkan",
          body: "",
          points: [
            "Demo langsung yang terkontrol untuk stakeholder, menjelaskan risiko dari sisi dampak bisnis, bukan hanya detail teknis",
            "Rencana perbaikan berdasarkan prioritas: allowlist perintah, validasi dan sanitasi input, update dan penguncian versi dependency, akun layanan least-privilege, serta hardening server",
            "Checklist review yang bisa dipakai ulang untuk fitur framework dan dependency, diterapkan di proyek Full Stack saya sendiri",
          ],
        },
        {
          heading: "Etika & responsible disclosure",
          body: "Riset ini saya kerjakan sendiri, di lab sendiri, dan hanya dengan pengujian yang sudah disetujui. Saya tidak mengakses, menyimpan, atau menyebarkan data milik orang lain. Temuan disampaikan langsung ke stakeholder terkait dengan fokus pada perbaikan, dan saya tidak mempublikasikan payload maupun langkah exploit.",
        },
      ],
    },
  },
  {
    acronym: "IRI",
    name: "Indexing Route Injection",
    type: {
      en: "Independent research · Approved testing · Isolated lab",
      id: "Riset mandiri · Pengujian disetujui · Lab terisolasi",
    },
    stack: ["Next.js", "Laravel", "Search Engine Indexing", "Technical SEO"],
    summary: {
      en: "How dynamic routes, reflected parameters and soft-404 pages let outsiders get URLs of their choosing indexed by search engines under a trusted domain, and how to keep the index clean.",
      id: "Bagaimana route dinamis, parameter yang dipantulkan, dan halaman soft-404 bisa membuat pihak luar mengindeks URL pilihan mereka di mesin pencari atas nama domain tepercaya, dan bagaimana menjaga indeks tetap bersih.",
    },
    cv: {
      en: [
        "Conducted independent research (Indexing Route Injection) into how catch-all and dynamic routes, search and filter pages, and URL parameters reflected into page titles, metadata or canonical tags let third parties create indexable pages on a trusted domain.",
        "Audited routing, status codes, canonical and robots signals, and sitemap generation in Next.js and Laravel applications inside an isolated lab to map where unknown URLs return 200 instead of a real 404.",
        "Explained the business impact to stakeholders: index pollution, spam or misleading pages appearing under the brand in search results, wasted crawl budget and damaged domain reputation.",
        "Delivered remediation guidance (real 404/410 for unknown routes, allowlisted canonical URLs, noindex for search and parameter pages, no reflection of user input into metadata, sitemaps generated from trusted data only, index monitoring) through responsible disclosure.",
      ],
      id: [
        "Melakukan riset mandiri (Indexing Route Injection) tentang bagaimana route catch-all dan dinamis, halaman pencarian dan filter, serta parameter URL yang dipantulkan ke judul, metadata, atau tag canonical bisa dipakai pihak ketiga untuk membuat halaman yang terindeks di domain tepercaya.",
        "Mengaudit routing, status code, sinyal canonical dan robots, serta pembuatan sitemap pada aplikasi Next.js dan Laravel di lab terisolasi untuk memetakan di mana URL yang tidak dikenal menjawab 200, bukan 404 yang sebenarnya.",
        "Menjelaskan dampak bisnis ke stakeholder: indeks yang tercemar, halaman spam atau menyesatkan muncul atas nama brand di hasil pencarian, crawl budget terbuang, dan reputasi domain rusak.",
        "Menyerahkan rekomendasi perbaikan (404/410 asli untuk route tak dikenal, URL canonical berbasis allowlist, noindex untuk halaman pencarian dan parameter, tidak memantulkan input pengguna ke metadata, sitemap hanya dari data tepercaya, pemantauan indeks) melalui responsible disclosure.",
      ],
    },
    detail: {
      en: [
        {
          heading: "Background",
          body: "Search engines trust a domain as a whole. If an application answers any URL with a normal page, and that page repeats part of the URL back in its title, heading or canonical tag, then anyone can invent a URL, link to it from elsewhere and have it crawled and indexed as if the site owner had published it. Indexing Route Injection is my research into where applications open that door and how to shut it.",
        },
        {
          heading: "Scope",
          body: "The research covers Next.js and Laravel applications. All testing was approved in advance and ran inside an isolated lab.",
          points: [
            "Catch-all and dynamic routes, and how they respond to slugs that do not exist",
            "Search, filter and pagination pages driven by URL parameters",
            "Titles, meta descriptions, canonical tags and structured data built from request input",
            "Status codes, robots directives and sitemap generation",
          ],
        },
        {
          heading: "Approach",
          body: "I map every route an application exposes, check what each one returns for valid, unknown and unexpected input, and trace whether any part of the request ends up in the indexable parts of the page. I then compare the signals the page sends to crawlers (status code, canonical, robots, sitemap) with what the owner actually meant to publish. Every pattern is validated in the lab and documented together with its fix.",
        },
        {
          heading: "What I delivered",
          body: "",
          points: [
            "Controlled demonstrations for stakeholders showing how the issue looks in search results and what it means for the brand",
            "A remediation plan: real 404/410 for unknown routes, canonical URLs built from an allowlist, noindex on search and parameter pages, escaping and never reflecting raw input into metadata, sitemaps generated only from trusted data",
            "A monitoring routine for the search index (unexpected URLs, sudden growth in indexed pages) that I also apply to my own sites",
          ],
        },
        {
          heading: "Ethics & responsible disclosure",
          body: "I carried out this research on my own, in my own lab, and only with approved testing. I did not publish spam pages on anyone else's domain or submit third-party URLs to search engines. Findings are shared directly with the relevant stakeholders with a focus on fixes, and I do not publish payloads or exploit steps.",
        },
      ],
      id: [
        {
          heading: "Latar belakang",
          body: "Mesin pencari memercayai sebuah domain secara keseluruhan. Jika aplikasi menjawab URL apa pun dengan halaman normal, dan halaman itu mengulang sebagian URL di judul, heading, atau tag canonical, siapa pun bisa mengarang URL, menautkannya dari tempat lain, lalu URL itu di-crawl dan diindeks seolah-olah dipublikasikan pemilik situs. Indexing Route Injection adalah riset saya tentang di mana aplikasi membuka celah itu dan bagaimana menutupnya.",
        },
        {
          heading: "Ruang lingkup",
          body: "Riset ini mencakup aplikasi Next.js dan Laravel. Seluruh pengujian sudah mendapat persetujuan sebelumnya dan dijalankan di dalam lab terisolasi.",
          points: [
            "Route catch-all dan dinamis, serta respons mereka terhadap slug yang tidak ada",
            "Halaman pencarian, filter, dan paginasi yang digerakkan parameter URL",
            "Judul, meta description, tag canonical, dan structured data yang dibentuk dari input request",
            "Status code, direktif robots, dan pembuatan sitemap",
          ],
        },
        {
          heading: "Pendekatan",
          body: "Saya memetakan setiap route yang dibuka aplikasi, memeriksa apa yang dikembalikan untuk input yang valid, tidak dikenal, dan tidak terduga, lalu menelusuri apakah ada bagian request yang masuk ke bagian halaman yang bisa diindeks. Setelah itu saya membandingkan sinyal yang dikirim halaman ke crawler (status code, canonical, robots, sitemap) dengan apa yang sebenarnya ingin dipublikasikan pemilik. Setiap pola divalidasi di lab dan didokumentasikan bersama perbaikannya.",
        },
        {
          heading: "Yang saya hasilkan",
          body: "",
          points: [
            "Demo terkontrol untuk stakeholder yang menunjukkan bagaimana masalah ini terlihat di hasil pencarian dan apa artinya bagi brand",
            "Rencana perbaikan: 404/410 asli untuk route tak dikenal, URL canonical dari allowlist, noindex di halaman pencarian dan parameter, escaping dan tidak pernah memantulkan input mentah ke metadata, sitemap hanya dari data tepercaya",
            "Rutinitas pemantauan indeks pencarian (URL tak terduga, lonjakan jumlah halaman terindeks) yang juga saya terapkan di situs saya sendiri",
          ],
        },
        {
          heading: "Etika & responsible disclosure",
          body: "Riset ini saya kerjakan sendiri, di lab sendiri, dan hanya dengan pengujian yang sudah disetujui. Saya tidak memublikasikan halaman spam di domain milik orang lain dan tidak mengirim URL pihak ketiga ke mesin pencari. Temuan disampaikan langsung ke stakeholder terkait dengan fokus pada perbaikan, dan saya tidak mempublikasikan payload maupun langkah exploit.",
        },
      ],
    },
  },
  {
    acronym: "JSB",
    name: "JWT Signature Bypass via Encryption & CDN Cache Layers",
    type: {
      en: "Independent research · Approved testing · Isolated lab",
      id: "Riset mandiri · Pengujian disetujui · Lab terisolasi",
    },
    stack: ["JWT / JWE", "Encryption", "CDN / Reverse Proxy Cache", "Next.js", "Node.js", "Laravel"],
    summary: {
      en: "How a system protected by two layers, encryption and a reverse proxy or CDN cache, can serve data sessions to requests whose JWT signature was never verified, and how to make the signature check unavoidable.",
      id: "Bagaimana sistem yang dilindungi dua lapis, yaitu enkripsi dan reverse proxy atau cache CDN, bisa menyajikan sesi data ke request yang signature JWT-nya tidak pernah diverifikasi, dan bagaimana membuat pemeriksaan signature tidak bisa dilewati.",
    },
    cv: {
      en: [
        "Conducted independent research into systems that protect data with two layers, encryption and a reverse proxy or CDN cache, and how authenticated data can be served without the JWT signature ever being checked.",
        "Audited Next.js, Node.js and Laravel applications in an isolated lab: encryption used in place of a signature (decrypt-then-trust), JWE tokens without a verified inner signature, and CDN cache keys and headers for authenticated API responses.",
        "Focused on data sessions (API responses carrying user or business data) rather than login sessions, and explained the impact to stakeholders: data exposure to requests that never proved their identity.",
        "Delivered remediation guidance (authenticated encryption or sign-then-encrypt with the signature verified after decryption, pinned algorithms and keys, no shared caching of authenticated data, edge verification with identity in the cache key where caching is required) through responsible disclosure.",
      ],
      id: [
        "Melakukan riset mandiri tentang sistem yang melindungi data dengan dua lapis, yaitu enkripsi dan reverse proxy atau cache CDN, serta bagaimana data yang seharusnya terautentikasi bisa tersaji tanpa signature JWT pernah diperiksa.",
        "Mengaudit aplikasi Next.js, Node.js, dan Laravel di lab terisolasi: enkripsi yang dipakai sebagai pengganti signature (decrypt lalu langsung dipercaya), token JWE tanpa signature di dalamnya yang diverifikasi, serta kunci cache dan header CDN untuk respons API yang terautentikasi.",
        "Berfokus pada sesi data (respons API yang membawa data pengguna atau data bisnis), bukan sesi login, dan menjelaskan dampaknya ke stakeholder: data terbuka untuk request yang tidak pernah membuktikan identitasnya.",
        "Menyerahkan rekomendasi perbaikan (enkripsi terautentikasi atau sign-then-encrypt dengan signature diverifikasi setelah dekripsi, algoritma dan key yang dikunci, tidak menyimpan data terautentikasi di shared cache, verifikasi di edge dengan identitas masuk ke kunci cache bila cache memang dibutuhkan) melalui responsible disclosure.",
      ],
    },
    detail: {
      en: [
        {
          heading: "Background",
          body: "Some systems feel well protected because data passes through two layers: it is encrypted, and it sits behind a reverse proxy or CDN cache. Neither layer proves who sent a request. Encryption hides content but, without authentication, does not show that a token was issued by the server, so decrypting a token and then trusting it is not the same as verifying its signature. A CDN cache answers from what it stored earlier, so if authenticated data is cached under a key that ignores the token, the origin, the only place the signature is checked, never sees the request. This research looks at how these two layers together let data sessions through without a valid signature, and how to design that out.",
        },
        {
          heading: "Scope",
          body: "The research focuses on data sessions, meaning API responses that carry user or business data, not login sessions. It covers Next.js, Node.js and Laravel applications behind a reverse proxy or CDN. All testing was approved in advance and ran inside an isolated lab.",
          points: [
            "Encryption used as if it were integrity: encryption without a MAC, decrypt-then-trust logic, and JWE tokens whose inner signature is not verified",
            "Algorithm and key configuration for signing and encryption that is not pinned",
            "Reverse proxy and CDN cache rules for authenticated API responses: cache key, Vary, Cache-Control and which headers are ignored",
            "Edge checks that only look at whether a token is present or well formed, while the signature is verified only at the origin",
          ],
        },
        {
          heading: "Approach",
          body: "I trace a data request from the CDN edge to the origin handler and record which layer actually makes the trust decision on a cache miss and on a cache hit. For the encryption layer I check whether integrity is verified after decryption or only assumed. For the cache layer I check what the cache key is built from and whether responses that depend on identity can be stored and replayed to another request. Every pattern is validated in the lab with tokens and data I created myself, and documented together with its fix.",
        },
        {
          heading: "What I delivered",
          body: "",
          points: [
            "Controlled demonstrations for stakeholders showing the difference between a request that reaches the origin and one answered by the cache, explained in terms of data exposure and business impact",
            "A remediation plan: authenticated encryption (AEAD) or sign-then-encrypt with the signature verified after decryption, pinned algorithms and keys, Cache-Control private or no-store for authenticated data, and where edge caching is required, JWT verification at the edge with the verified identity in the cache key",
            "Regression tests that send tampered and unsigned tokens against both cold and warm cache paths, applied to my own projects",
          ],
        },
        {
          heading: "Ethics & responsible disclosure",
          body: "I carried out this research on my own, in my own lab, and only with approved testing, using tokens, accounts and data I created. I do not access, store or distribute anyone else's data. Findings are shared directly with the relevant stakeholders with a focus on fixes, and I do not publish payloads, forged tokens or exploit steps.",
        },
      ],
      id: [
        {
          heading: "Latar belakang",
          body: "Sebagian sistem terasa aman karena data melewati dua lapis: data dienkripsi, dan berada di belakang reverse proxy atau cache CDN. Tidak satu pun dari lapisan itu membuktikan siapa pengirim request. Enkripsi menyembunyikan isi, tetapi tanpa autentikasi tidak menunjukkan bahwa token memang diterbitkan server, sehingga men-decrypt token lalu langsung memercayainya tidak sama dengan memverifikasi signature. Cache CDN menjawab dari apa yang sudah disimpan sebelumnya, jadi jika data terautentikasi disimpan di cache dengan kunci yang mengabaikan token, origin, satu-satunya tempat signature diperiksa, tidak pernah melihat request itu. Riset ini membahas bagaimana dua lapisan ini bersama-sama meloloskan sesi data tanpa signature yang valid, dan bagaimana mendesain sistem agar tidak terjadi.",
        },
        {
          heading: "Ruang lingkup",
          body: "Riset ini berfokus pada sesi data, yaitu respons API yang membawa data pengguna atau data bisnis, bukan sesi login. Cakupannya aplikasi Next.js, Node.js, dan Laravel di belakang reverse proxy atau CDN. Seluruh pengujian sudah mendapat persetujuan sebelumnya dan dijalankan di dalam lab terisolasi.",
          points: [
            "Enkripsi yang diperlakukan seolah menjamin integritas: enkripsi tanpa MAC, logika decrypt lalu percaya, dan token JWE yang signature di dalamnya tidak diverifikasi",
            "Konfigurasi algoritma dan key untuk signing maupun enkripsi yang tidak dikunci",
            "Aturan cache reverse proxy dan CDN untuk respons API terautentikasi: kunci cache, Vary, Cache-Control, dan header apa saja yang diabaikan",
            "Pemeriksaan di edge yang hanya melihat ada tidaknya token atau formatnya, sementara signature hanya diverifikasi di origin",
          ],
        },
        {
          heading: "Pendekatan",
          body: "Saya menelusuri request data dari edge CDN sampai handler di origin dan mencatat lapisan mana yang sebenarnya mengambil keputusan percaya saat cache miss dan saat cache hit. Untuk lapisan enkripsi saya memeriksa apakah integritas diverifikasi setelah dekripsi atau hanya diasumsikan. Untuk lapisan cache saya memeriksa dari apa kunci cache dibentuk dan apakah respons yang bergantung pada identitas bisa tersimpan lalu disajikan ke request lain. Setiap pola divalidasi di lab dengan token dan data yang saya buat sendiri, lalu didokumentasikan bersama perbaikannya.",
        },
        {
          heading: "Yang saya hasilkan",
          body: "",
          points: [
            "Demo terkontrol untuk stakeholder yang menunjukkan perbedaan request yang sampai ke origin dan yang dijawab cache, dijelaskan dari sisi keterbukaan data dan dampak bisnis",
            "Rencana perbaikan: enkripsi terautentikasi (AEAD) atau sign-then-encrypt dengan signature diverifikasi setelah dekripsi, algoritma dan key yang dikunci, Cache-Control private atau no-store untuk data terautentikasi, dan bila cache di edge memang dibutuhkan, verifikasi JWT di edge dengan identitas terverifikasi masuk ke kunci cache",
            "Regression test yang mengirim token yang diubah dan token tanpa signature di jalur cache dingin maupun hangat, diterapkan di proyek saya sendiri",
          ],
        },
        {
          heading: "Etika & responsible disclosure",
          body: "Riset ini saya kerjakan sendiri, di lab sendiri, dan hanya dengan pengujian yang sudah disetujui, memakai token, akun, dan data yang saya buat sendiri. Saya tidak mengakses, menyimpan, atau menyebarkan data milik orang lain. Temuan disampaikan langsung ke stakeholder terkait dengan fokus pada perbaikan, dan saya tidak mempublikasikan payload, token palsu, maupun langkah exploit.",
        },
      ],
    },
  },
  {
    acronym: "RSI",
    name: "Remote Server Inject via IP Remote",
    type: {
      en: "Independent research · Approved testing · Isolated lab",
      id: "Riset mandiri · Pengujian disetujui · Lab terisolasi",
    },
    stack: ["Next.js", "Node.js", "Laravel", "SSRF / Outbound Request Security", "Cloud Metadata", "DNS"],
    summary: {
      en: "How a server that fetches a URL or IP supplied through input can be steered toward internal addresses and metadata services when outbound destinations are never validated, and how to make server-side egress safe by design.",
      id: "Bagaimana server yang mengambil URL atau IP dari input bisa diarahkan ke alamat internal dan layanan metadata ketika tujuan keluar tidak pernah divalidasi, dan bagaimana membuat egress sisi server aman sejak desain.",
    },
    cv: {
      en: [
        "Conducted independent research (Remote Server Inject via IP Remote) into server-side features that make outbound requests from user-supplied URLs or IP addresses — URL previews, image fetchers, webhooks, import-from-URL and health checks — and how they become a path to internal systems when destinations are unrestricted.",
        "Audited outbound destination validation, DNS resolution behaviour and network egress policy across Next.js, Node.js and Laravel applications inside an isolated lab, mapping where raw input reaches an HTTP client.",
        "Explained the business impact to stakeholders: a public endpoint reaching internal-only services, cloud metadata and the shape of a private network, with no data of real users involved.",
        "Delivered hardening guidance (destination allowlists, blocking private and link-local ranges, pinned and re-checked DNS, no raw input passed to HTTP clients, egress firewalling and metadata-endpoint protection) through responsible disclosure.",
      ],
      id: [
        "Melakukan riset mandiri (Remote Server Inject via IP Remote) tentang fitur sisi server yang membuat request keluar dari URL atau alamat IP yang diberikan pengguna — preview URL, pengambil gambar, webhook, import-from-URL, dan health check — serta bagaimana fitur itu menjadi jalan menuju sistem internal ketika tujuannya tidak dibatasi.",
        "Mengaudit validasi tujuan keluar, perilaku resolusi DNS, dan kebijakan egress jaringan pada aplikasi Next.js, Node.js, dan Laravel di lab terisolasi, memetakan di mana input mentah sampai ke HTTP client.",
        "Menjelaskan dampak bisnis ke stakeholder: endpoint publik yang bisa menjangkau layanan internal, metadata cloud, dan bentuk jaringan privat, tanpa melibatkan data pengguna nyata.",
        "Menyerahkan rekomendasi hardening (allowlist tujuan, memblokir range privat dan link-local, DNS yang di-pin dan dicek ulang, tidak meneruskan input mentah ke HTTP client, egress firewall, dan proteksi endpoint metadata) melalui responsible disclosure.",
      ],
    },
    detail: {
      en: [
        {
          heading: "Background",
          body: "A lot of ordinary server features exist to fetch something on behalf of a user: render a link preview, pull an avatar from a URL, deliver a webhook, import data from an address, run a health check. Each one asks the server to open a connection to a destination that often starts life as user input. Remote Server Inject via IP Remote is my research into what happens to that destination between the input box and the HTTP client, and why a feature meant to reach the public internet can end up reaching the machine it runs on.",
        },
        {
          heading: "Problem Statement",
          body: "In theory the danger is simple: the server, not the user, makes the request, so the request inherits the server's position on the network. If the destination is never validated, an address that looks like a normal URL can resolve to a private range, a link-local address or a cloud metadata endpoint — places a browser could never reach but the server can. The server turns into a proxy into its own trusted network, and because the traffic originates internally it often skips the controls that guard the edge.",
        },
        {
          heading: "Literature Review",
          body: "The research leans on defensive references and standards rather than offensive tooling.",
          points: [
            "OWASP ASVS and the SSRF prevention guidance as the baseline for egress controls",
            "WHATWG URL and RFC 3986 parsing, and the gap between how a parser and an HTTP client read the same string",
            "DNS resolution and rebinding as a time-of-check / time-of-use problem",
            "Reserved and special-use IP ranges (RFC 1918, RFC 3927, RFC 6598) as the set to refuse",
            "Cloud instance-metadata service design and least-exposure identity mechanisms",
            "The HTTP-client configuration surface in Node.js and PHP stacks: redirect handling and custom agents",
          ],
        },
        {
          heading: "Impact / Implication",
          body: "If this reached production rather than a lab, the consequences follow the network, not just the application.",
          points: [
            "Internal-only services that assume network isolation is enough become reachable from a public endpoint",
            "Cloud metadata, and the credentials some environments expose there, come into reach",
            "The shape of a private network can be inferred from timing and responses",
            "For a company, a single unguarded fetch feature can undermine an entire network-trust boundary",
            "For users, downstream data exposure if internal data stores become reachable",
          ],
        },
        {
          heading: "Scope (lab only)",
          body: "All work ran in an isolated lab against services, tokens and data I created myself. No third-party system was targeted and no real user data was involved. The lab held a sample application with typical fetch features, a mock internal service, and a stand-in metadata endpoint, all on a segmented local network.",
        },
        {
          heading: "Lab Testing Methodology",
          body: "The method is an audit of the request path, not a search for a single trick. Everything below is observation and measurement inside the lab.",
          points: [
            "Enumerate every feature that makes an outbound request and trace where its destination comes from",
            "Compare how the URL parser and the HTTP client each interpret the same destination string",
            "Observe DNS resolution and whether the resolved address is re-checked before the socket opens",
            "Record whether private, link-local and metadata ranges are refused or quietly allowed",
            "Measure how a validation layer behaves across redirects",
          ],
        },
        {
          heading: "Mitigation / How to Close The Gap",
          body: "",
          points: [
            "Resolve the destination first, then validate the resolved IP against a denylist of private, link-local and metadata ranges plus an allowlist of permitted hosts",
            "Pin DNS between the check and the connection to defeat rebinding",
            "Never hand raw user input to an HTTP client — route it through one vetted fetch wrapper",
            "Disable or tightly control redirects",
            "Put outbound traffic behind an egress firewall and run fetchers with least privilege on a segmented network",
            "Protect or disable the metadata endpoint and prefer identity mechanisms that do not expose credentials over HTTP",
          ],
        },
        {
          heading: "Conclusion",
          body: "The feature is not the bug; the missing check between input and socket is. Treating every outbound destination as untrusted until the resolved address is validated turns a dangerous convenience back into a safe one. The same wrapper that closes the gap also makes the behaviour testable, which is what keeps it closed over time.",
        },
        {
          heading: "Status: Responsible Disclosure",
          body: "Full technical details withheld for responsible disclosure. This write-up describes the research class, the audit and the remediation only — no payloads, no exploit steps and no attacker tooling. All testing stayed inside my own isolated lab.",
        },
      ],
      id: [
        {
          heading: "Latar belakang",
          body: "Banyak fitur server biasa yang ada untuk mengambil sesuatu atas nama pengguna: menampilkan preview tautan, menarik avatar dari URL, mengirim webhook, mengimpor data dari sebuah alamat, menjalankan health check. Masing-masing meminta server membuka koneksi ke tujuan yang sering kali berawal dari input pengguna. Remote Server Inject via IP Remote adalah riset saya tentang apa yang terjadi pada tujuan itu di antara kotak input dan HTTP client, dan kenapa fitur yang dimaksudkan menjangkau internet publik bisa berakhir menjangkau mesin tempat ia berjalan.",
        },
        {
          heading: "Rumusan masalah",
          body: "Secara teori bahayanya sederhana: server, bukan pengguna, yang membuat request, sehingga request itu mewarisi posisi server di jaringan. Jika tujuan tidak pernah divalidasi, alamat yang terlihat seperti URL biasa bisa resolve ke range privat, alamat link-local, atau endpoint metadata cloud — tempat yang tak akan pernah dijangkau browser tapi bisa dijangkau server. Server berubah jadi proxy ke jaringan tepercayanya sendiri, dan karena trafiknya berasal dari dalam, ia sering melewati kontrol yang menjaga edge.",
        },
        {
          heading: "Tinjauan pustaka",
          body: "Riset ini bersandar pada referensi dan standar defensif, bukan perkakas ofensif.",
          points: [
            "OWASP ASVS dan panduan pencegahan SSRF sebagai dasar kontrol egress",
            "Parsing WHATWG URL dan RFC 3986, serta celah antara cara parser dan HTTP client membaca string yang sama",
            "Resolusi DNS dan rebinding sebagai persoalan time-of-check / time-of-use",
            "Range IP khusus dan cadangan (RFC 1918, RFC 3927, RFC 6598) sebagai himpunan yang harus ditolak",
            "Desain layanan instance-metadata cloud dan mekanisme identitas dengan paparan minimum",
            "Permukaan konfigurasi HTTP client di stack Node.js dan PHP: penanganan redirect dan custom agent",
          ],
        },
        {
          heading: "Dampak / Implikasi",
          body: "Jika ini sampai ke produksi dan bukan lab, konsekuensinya mengikuti jaringan, bukan sekadar aplikasi.",
          points: [
            "Layanan internal yang menganggap isolasi jaringan sudah cukup menjadi terjangkau dari endpoint publik",
            "Metadata cloud, dan kredensial yang diekspos sebagian lingkungan di sana, menjadi terjangkau",
            "Bentuk jaringan privat bisa disimpulkan dari timing dan respons",
            "Bagi perusahaan, satu fitur fetch yang tak dijaga bisa meruntuhkan seluruh batas kepercayaan jaringan",
            "Bagi pengguna, paparan data lanjutan jika penyimpanan data internal menjadi terjangkau",
          ],
        },
        {
          heading: "Ruang lingkup (lab saja)",
          body: "Seluruh pekerjaan dijalankan di lab terisolasi terhadap layanan, token, dan data yang saya buat sendiri. Tidak ada sistem pihak ketiga yang dijadikan sasaran dan tidak ada data pengguna nyata yang terlibat. Lab berisi aplikasi contoh dengan fitur fetch yang umum, layanan internal tiruan, dan endpoint metadata pengganti, semuanya di jaringan lokal tersegmentasi.",
        },
        {
          heading: "Metodologi pengujian lab",
          body: "Metodenya adalah audit terhadap jalur request, bukan perburuan satu trik. Semua di bawah ini adalah observasi dan pengukuran di dalam lab.",
          points: [
            "Mendata setiap fitur yang membuat request keluar dan menelusuri dari mana tujuannya berasal",
            "Membandingkan cara URL parser dan HTTP client menafsirkan string tujuan yang sama",
            "Mengamati resolusi DNS dan apakah alamat hasil resolve dicek ulang sebelum socket terbuka",
            "Mencatat apakah range privat, link-local, dan metadata ditolak atau diam-diam diizinkan",
            "Mengukur perilaku lapisan validasi saat menghadapi redirect",
          ],
        },
        {
          heading: "Mitigasi / Cara menutup celah",
          body: "",
          points: [
            "Resolve tujuan lebih dulu, lalu validasi IP hasil resolve terhadap denylist range privat, link-local, dan metadata ditambah allowlist host yang diizinkan",
            "Pin DNS di antara pemeriksaan dan koneksi untuk menggagalkan rebinding",
            "Jangan pernah menyerahkan input mentah ke HTTP client — lewatkan lewat satu fetch wrapper yang sudah ditinjau",
            "Nonaktifkan atau kendalikan redirect dengan ketat",
            "Tempatkan trafik keluar di belakang egress firewall dan jalankan fetcher dengan least privilege di jaringan tersegmentasi",
            "Lindungi atau nonaktifkan endpoint metadata dan utamakan mekanisme identitas yang tidak mengekspos kredensial lewat HTTP",
          ],
        },
        {
          heading: "Kesimpulan",
          body: "Fiturnya bukan bug-nya; yang jadi masalah adalah hilangnya pemeriksaan antara input dan socket. Memperlakukan setiap tujuan keluar sebagai tidak tepercaya sampai alamat hasil resolve divalidasi mengembalikan kemudahan yang berbahaya menjadi aman. Wrapper yang sama yang menutup celah itu juga membuat perilakunya bisa diuji, dan itulah yang menjaganya tetap tertutup seiring waktu.",
        },
        {
          heading: "Status: Responsible Disclosure",
          body: "Detail teknis lengkap ditahan untuk responsible disclosure. Tulisan ini hanya menjelaskan kelas riset, auditnya, dan perbaikannya — tanpa payload, tanpa langkah exploit, dan tanpa perkakas penyerang. Seluruh pengujian tetap di dalam lab terisolasi milik saya.",
        },
      ],
    },
  },
  {
    acronym: "IBE",
    name: "Image Bypass Execution Inject",
    type: {
      en: "Independent research · Approved testing · Isolated lab",
      id: "Riset mandiri · Pengujian disetujui · Lab terisolasi",
    },
    stack: ["Next.js", "Node.js", "Laravel", "File Upload Security", "Content-Type / MIME", "Image Processing"],
    summary: {
      en: "How a file can satisfy an upload check as an image yet be stored, served or parsed as something else when validation and interpretation look at different things, and how to make the two agree.",
      id: "Bagaimana sebuah berkas bisa lolos pemeriksaan unggah sebagai gambar namun disimpan, disajikan, atau diparsing sebagai hal lain ketika validasi dan interpretasi melihat hal yang berbeda, dan bagaimana membuat keduanya sepakat.",
    },
    cv: {
      en: [
        "Conducted independent research (Image Bypass Execution Inject) into the gap between an upload being accepted as an image and the same file later being stored, served or parsed as something executable.",
        "Audited the full file lifecycle — validate, store, transform, serve — across Next.js, Node.js and Laravel applications in an isolated lab, using only files I created myself.",
        "Explained the business impact to stakeholders: content served under the site's own origin, parsers pushed beyond images, and trust damage from user-contributed files.",
        "Delivered hardening guidance (magic-byte validation, image re-encoding, metadata stripping, storage outside the web root with execution disabled, correct Content-Type with nosniff, and CSP) through responsible disclosure.",
      ],
      id: [
        "Melakukan riset mandiri (Image Bypass Execution Inject) tentang celah antara sebuah unggahan diterima sebagai gambar dan berkas yang sama kemudian disimpan, disajikan, atau diparsing sebagai sesuatu yang dapat dieksekusi.",
        "Mengaudit seluruh siklus hidup berkas — validasi, simpan, transformasi, sajikan — pada aplikasi Next.js, Node.js, dan Laravel di lab terisolasi, hanya memakai berkas yang saya buat sendiri.",
        "Menjelaskan dampak bisnis ke stakeholder: konten yang disajikan atas nama origin situs, parser yang terdorong melampaui gambar, dan rusaknya kepercayaan akibat berkas dari pengguna.",
        "Menyerahkan rekomendasi hardening (validasi magic-byte, re-encode gambar, penghapusan metadata, penyimpanan di luar web root dengan eksekusi dimatikan, Content-Type yang benar dengan nosniff, dan CSP) melalui responsible disclosure.",
      ],
    },
    detail: {
      en: [
        {
          heading: "Background",
          body: "Uploading an image feels harmless. A user picks a picture, the server stores it, and later it is shown back. Image Bypass Execution Inject is my research into the distance between 'the server accepted this as an image' and 'the server, or a browser, treated this as something it can execute' — and how a file can satisfy the first statement while quietly setting up the second.",
        },
        {
          heading: "Problem Statement",
          body: "The theory is that validation and interpretation look at different things. An upload check might trust a file extension or a declared content-type, while the component that later stores, serves or parses the file makes its own decision from the bytes, the path or the response headers. When those two disagree, a file that passed as an image can be served with the wrong type, land in a location that executes it, or feed a parser more than a picture — without ever having to stop being a valid image.",
        },
        {
          heading: "Literature Review",
          body: "The research leans on defensive references and standards rather than offensive tooling.",
          points: [
            "OWASP ASVS file-handling and upload guidance",
            "MIME sniffing behaviour and the difference between declared and detected content-type",
            "Magic bytes versus file extension as the basis for type decisions",
            "EXIF and container metadata as a place arbitrary bytes can ride along",
            "The concept of polyglot files, at the level of why type confusion happens",
            "Secure storage architecture, and Content-Security-Policy and X-Content-Type-Options as serving-time defenses",
          ],
        },
        {
          heading: "Impact / Implication",
          body: "If this reached production rather than a lab, the damage spreads through trust in user-contributed content.",
          points: [
            "A trusted upload feature turning into server-side execution or content served under the site's origin",
            "Content that runs in other users' browsers under the brand's domain",
            "An image parser pushed beyond pictures into resource exhaustion",
            "For a company, reputational and trust damage when user content misbehaves",
            "For users, exposure if malicious content is served to them from a domain they trust",
          ],
        },
        {
          heading: "Scope (lab only)",
          body: "All work ran in an isolated lab against an application and files I created myself. No third-party system was targeted and no real user data was involved. The lab held a sample upload feature, an image-processing step and a static-serving path, so the whole lifecycle could be observed in one place.",
        },
        {
          heading: "Lab Testing Methodology",
          body: "The method follows a file through its whole lifecycle and records where decisions are made. Everything below is observation inside the lab.",
          points: [
            "Inventory every path a file takes: validate, store, transform, serve",
            "Record what the validation layer actually inspects — extension, declared type or bytes",
            "Check whether a stored file can ever be reached at a path that executes",
            "Compare the Content-Type the server declares on download with what the file really is",
            "Observe whether re-encoding or stripping metadata changes the outcome",
          ],
        },
        {
          heading: "Mitigation / How to Close The Gap",
          body: "",
          points: [
            "Validate by detected type from magic bytes, never by extension or client-declared type",
            "Re-encode images through a trusted pipeline so only a freshly rendered image survives, and strip metadata",
            "Store uploads outside the web root, with execution disabled and random server-assigned names",
            "Serve with a correct, fixed Content-Type plus X-Content-Type-Options: nosniff",
            "Add a Content-Security-Policy to constrain what served content can do",
            "Keep image-processing dependencies patched and run them with least privilege and resource limits",
          ],
        },
        {
          heading: "Conclusion",
          body: "Safety comes from making validation and interpretation agree. If the only thing the server will ever store and serve is an image it re-created itself, delivered with a fixed type and from a place that cannot execute, then 'accepted as an image' and 'treated as an image' become the same statement.",
        },
        {
          heading: "Status: Responsible Disclosure",
          body: "Full technical details withheld for responsible disclosure. This write-up describes the research class, the audit and the remediation only — no payloads, no exploit steps and no attacker tooling. All testing stayed inside my own isolated lab.",
        },
      ],
      id: [
        {
          heading: "Latar belakang",
          body: "Mengunggah gambar terasa tidak berbahaya. Pengguna memilih sebuah foto, server menyimpannya, lalu kemudian ditampilkan kembali. Image Bypass Execution Inject adalah riset saya tentang jarak antara 'server menerima ini sebagai gambar' dan 'server, atau browser, memperlakukan ini sebagai sesuatu yang bisa dieksekusi' — dan bagaimana sebuah berkas bisa memenuhi pernyataan pertama sembari diam-diam menyiapkan yang kedua.",
        },
        {
          heading: "Rumusan masalah",
          body: "Teorinya, validasi dan interpretasi melihat hal yang berbeda. Pemeriksaan unggah mungkin memercayai ekstensi berkas atau content-type yang dideklarasikan, sementara komponen yang kemudian menyimpan, menyajikan, atau memparsing berkas itu mengambil keputusannya sendiri dari byte, path, atau header respons. Ketika keduanya tidak sepakat, berkas yang lolos sebagai gambar bisa disajikan dengan tipe yang salah, mendarat di lokasi yang mengeksekusinya, atau memberi parser lebih dari sekadar gambar — tanpa pernah harus berhenti menjadi gambar yang valid.",
        },
        {
          heading: "Tinjauan pustaka",
          body: "Riset ini bersandar pada referensi dan standar defensif, bukan perkakas ofensif.",
          points: [
            "Panduan penanganan berkas dan unggahan OWASP ASVS",
            "Perilaku MIME sniffing dan perbedaan antara content-type yang dideklarasikan dan yang terdeteksi",
            "Magic byte versus ekstensi berkas sebagai dasar keputusan tipe",
            "Metadata EXIF dan kontainer sebagai tempat byte sembarang bisa menumpang",
            "Konsep berkas polyglot, pada tingkat mengapa kebingungan tipe terjadi",
            "Arsitektur penyimpanan yang aman, serta Content-Security-Policy dan X-Content-Type-Options sebagai pertahanan saat penyajian",
          ],
        },
        {
          heading: "Dampak / Implikasi",
          body: "Jika ini sampai ke produksi dan bukan lab, kerusakannya menyebar lewat kepercayaan terhadap konten dari pengguna.",
          points: [
            "Fitur unggah tepercaya berubah menjadi eksekusi sisi server atau konten yang disajikan atas nama origin situs",
            "Konten yang berjalan di browser pengguna lain atas nama domain brand",
            "Parser gambar yang terdorong melampaui gambar hingga kehabisan sumber daya",
            "Bagi perusahaan, rusaknya reputasi dan kepercayaan ketika konten pengguna berulah",
            "Bagi pengguna, paparan bila konten berbahaya disajikan kepada mereka dari domain yang mereka percayai",
          ],
        },
        {
          heading: "Ruang lingkup (lab saja)",
          body: "Seluruh pekerjaan dijalankan di lab terisolasi terhadap aplikasi dan berkas yang saya buat sendiri. Tidak ada sistem pihak ketiga yang dijadikan sasaran dan tidak ada data pengguna nyata yang terlibat. Lab berisi fitur unggah contoh, langkah pemrosesan gambar, dan jalur penyajian statis, sehingga seluruh siklus hidup bisa diamati di satu tempat.",
        },
        {
          heading: "Metodologi pengujian lab",
          body: "Metodenya mengikuti sebuah berkas sepanjang siklus hidupnya dan mencatat di mana keputusan dibuat. Semua di bawah ini adalah observasi di dalam lab.",
          points: [
            "Mendata setiap jalur yang dilalui berkas: validasi, simpan, transformasi, sajikan",
            "Mencatat apa yang sebenarnya diperiksa lapisan validasi — ekstensi, tipe yang dideklarasikan, atau byte",
            "Memeriksa apakah berkas tersimpan bisa dijangkau di path yang mengeksekusi",
            "Membandingkan Content-Type yang dideklarasikan server saat diunduh dengan tipe berkas sebenarnya",
            "Mengamati apakah re-encode atau penghapusan metadata mengubah hasilnya",
          ],
        },
        {
          heading: "Mitigasi / Cara menutup celah",
          body: "",
          points: [
            "Validasi berdasarkan tipe terdeteksi dari magic byte, bukan dari ekstensi atau tipe yang dideklarasikan klien",
            "Re-encode gambar lewat pipeline tepercaya sehingga hanya gambar yang baru dirender yang bertahan, dan hapus metadata",
            "Simpan unggahan di luar web root, dengan eksekusi dimatikan dan nama acak yang ditetapkan server",
            "Sajikan dengan Content-Type yang benar dan tetap ditambah X-Content-Type-Options: nosniff",
            "Tambahkan Content-Security-Policy untuk membatasi apa yang bisa dilakukan konten yang disajikan",
            "Jaga dependency pemrosesan gambar tetap ter-patch dan jalankan dengan least privilege serta batas sumber daya",
          ],
        },
        {
          heading: "Kesimpulan",
          body: "Keamanan datang dari membuat validasi dan interpretasi sepakat. Jika satu-satunya hal yang akan pernah disimpan dan disajikan server adalah gambar yang ia buat ulang sendiri, dikirim dengan tipe yang tetap dan dari tempat yang tidak bisa mengeksekusi, maka 'diterima sebagai gambar' dan 'diperlakukan sebagai gambar' menjadi pernyataan yang sama.",
        },
        {
          heading: "Status: Responsible Disclosure",
          body: "Detail teknis lengkap ditahan untuk responsible disclosure. Tulisan ini hanya menjelaskan kelas riset, auditnya, dan perbaikannya — tanpa payload, tanpa langkah exploit, dan tanpa perkakas penyerang. Seluruh pengujian tetap di dalam lab terisolasi milik saya.",
        },
      ],
    },
  },
  {
    acronym: "SDC",
    name: "Slug Directory Cache Bypass Under Attack",
    type: {
      en: "Independent research · Approved testing · Isolated lab",
      id: "Riset mandiri · Pengujian disetujui · Lab terisolasi",
    },
    stack: ["Next.js", "Node.js", "Laravel", "CDN / Reverse Proxy Cache", "HTTP Caching", "Cache Key Design"],
    summary: {
      en: "How a cache and the application behind it can disagree about what a URL means — so a slug, segment or extension makes private content look cacheable — and how to make the cache key tell the truth.",
      id: "Bagaimana cache dan aplikasi di belakangnya bisa berbeda memahami arti sebuah URL — sehingga slug, segmen, atau ekstensi membuat konten privat tampak bisa di-cache — dan bagaimana membuat kunci cache mengatakan yang sebenarnya.",
    },
    cv: {
      en: [
        "Conducted independent research (Slug Directory Cache Bypass Under Attack) into what happens when a caching layer and the origin disagree about what a URL means, so a slug or extension makes private content look cacheable.",
        "Audited path normalization, cache-key construction and caching headers across Next.js, Node.js and Laravel applications behind a reverse proxy or CDN, in an isolated lab.",
        "Explained the business impact to stakeholders: personalized or private content served from a shared cache to the wrong requester, framed as data exposure rather than a caching glitch.",
        "Delivered remediation guidance (identity in the cache key, matched edge/origin normalization, private or no-store for personalized responses, no cacheability from extension alone, and regression tests across cold and warm cache) through responsible disclosure.",
      ],
      id: [
        "Melakukan riset mandiri (Slug Directory Cache Bypass Under Attack) tentang apa yang terjadi ketika lapisan cache dan origin berbeda memahami arti sebuah URL, sehingga slug atau ekstensi membuat konten privat tampak bisa di-cache.",
        "Mengaudit normalisasi path, penyusunan kunci cache, dan header caching pada aplikasi Next.js, Node.js, dan Laravel di belakang reverse proxy atau CDN, di lab terisolasi.",
        "Menjelaskan dampak bisnis ke stakeholder: konten personal atau privat yang disajikan dari shared cache ke peminta yang salah, dibingkai sebagai keterbukaan data, bukan sekadar gangguan cache.",
        "Menyerahkan rekomendasi perbaikan (identitas masuk ke kunci cache, normalisasi edge/origin yang sama, private atau no-store untuk respons personal, tidak menentukan cacheability dari ekstensi semata, serta regression test di cache dingin dan hangat) melalui responsible disclosure.",
      ],
    },
    detail: {
      en: [
        {
          heading: "Background",
          body: "A cache exists to answer quickly by remembering an earlier response. Slug Directory Cache Bypass Under Attack is my research into what happens when the cache and the application behind it disagree about what a URL means — when a slug, a trailing segment or an extension makes the caching layer and the origin read the same address in two different ways.",
        },
        {
          heading: "Problem Statement",
          body: "In theory a cache is safe as long as its key captures everything that changes a response — above all, who is asking. The danger appears when the cache keys on a normalized or truncated version of the path while the origin serves personalized or private content for the full path. The cache can then store a response meant for one context and replay it in another, or treat a dynamic page as a static file because of how its slug or extension looks. The content was never public; the cache just could not tell.",
        },
        {
          heading: "Literature Review",
          body: "The research leans on defensive references and standards rather than offensive tooling.",
          points: [
            "OWASP guidance on web cache deception and cache poisoning",
            "RFC 9111 HTTP caching semantics",
            "Cache-Control and Vary header behaviour",
            "Path normalization differences between an edge/CDN and an origin framework",
            "Cache-key design and how identity should enter it",
            "The router and static-file conventions of Next.js and reverse proxies",
          ],
        },
        {
          heading: "Impact / Implication",
          body: "If this reached production rather than a lab, the exposure looks like a caching quirk but behaves like a breach.",
          points: [
            "Private or personalized content served from a shared cache to the wrong requester",
            "A dynamic, authenticated page mistaken for a cacheable static asset",
            "Cache entries that outlive the context they belonged to",
            "For a company, data exposure that is easy to misread as a harmless caching bug",
            "For users, their own content shown to someone else",
          ],
        },
        {
          heading: "Scope (lab only)",
          body: "All work ran in an isolated lab against an application, accounts and data I created myself, behind a cache I configured. No third-party system was targeted and no real user data was involved. The lab paired a reverse-proxy cache with a sample application serving both static and personalized routes.",
        },
        {
          heading: "Lab Testing Methodology",
          body: "The method compares how two layers read the same URL and what the cache remembers. Everything below is observation inside the lab.",
          points: [
            "Map how both the edge and the origin normalize the same path",
            "Record what the cache key is built from and whether identity is part of it",
            "Compare responses on a cold versus warm cache for the same URL in different contexts",
            "Check which extensions or slug shapes flip a response from private to cacheable",
            "Measure whether Cache-Control and Vary on authenticated responses are honored end to end",
          ],
        },
        {
          heading: "Mitigation / How to Close The Gap",
          body: "",
          points: [
            "Build the cache key from the full, normalized path plus the identity that affects the response — or do not share-cache authenticated content at all",
            "Make the edge and the origin normalize paths identically",
            "Set Cache-Control: private or no-store on anything personalized",
            "Never decide cacheability from extension or slug shape alone",
            "Keep static and dynamic routes clearly separated",
            "Add regression tests that request the same URL as different users across cold and warm cache paths",
          ],
        },
        {
          heading: "Conclusion",
          body: "The cache is only as safe as its agreement with the origin. When both sides read a URL the same way and identity is part of the key, the cache goes back to doing its job — fast answers — without ever answering for the wrong person.",
        },
        {
          heading: "Status: Responsible Disclosure",
          body: "Full technical details withheld for responsible disclosure. This write-up describes the research class, the audit and the remediation only — no payloads, no exploit steps and no attacker tooling. All testing stayed inside my own isolated lab.",
        },
      ],
      id: [
        {
          heading: "Latar belakang",
          body: "Cache ada untuk menjawab cepat dengan mengingat respons sebelumnya. Slug Directory Cache Bypass Under Attack adalah riset saya tentang apa yang terjadi ketika cache dan aplikasi di belakangnya berbeda memahami arti sebuah URL — ketika slug, segmen di ujung, atau ekstensi membuat lapisan cache dan origin membaca alamat yang sama dengan dua cara berbeda.",
        },
        {
          heading: "Rumusan masalah",
          body: "Secara teori cache aman selama kuncinya menangkap segala sesuatu yang mengubah respons — terutama siapa yang meminta. Bahaya muncul ketika cache memakai kunci dari versi path yang dinormalisasi atau dipangkas, sementara origin menyajikan konten personal atau privat untuk path yang utuh. Cache lalu bisa menyimpan respons yang dimaksudkan untuk satu konteks dan menyajikannya ulang di konteks lain, atau memperlakukan halaman dinamis sebagai berkas statis karena bentuk slug atau ekstensinya. Kontennya tidak pernah publik; cache hanya tidak bisa membedakannya.",
        },
        {
          heading: "Tinjauan pustaka",
          body: "Riset ini bersandar pada referensi dan standar defensif, bukan perkakas ofensif.",
          points: [
            "Panduan OWASP tentang web cache deception dan cache poisoning",
            "Semantik caching HTTP RFC 9111",
            "Perilaku header Cache-Control dan Vary",
            "Perbedaan normalisasi path antara edge/CDN dan framework origin",
            "Desain kunci cache dan bagaimana identitas semestinya masuk ke dalamnya",
            "Konvensi router dan berkas statis Next.js serta reverse proxy",
          ],
        },
        {
          heading: "Dampak / Implikasi",
          body: "Jika ini sampai ke produksi dan bukan lab, paparannya terlihat seperti keanehan cache tapi berperilaku seperti kebocoran.",
          points: [
            "Konten privat atau personal yang disajikan dari shared cache ke peminta yang salah",
            "Halaman dinamis yang terautentikasi disangka aset statis yang bisa di-cache",
            "Entri cache yang bertahan melewati konteks tempatnya berasal",
            "Bagi perusahaan, keterbukaan data yang mudah disalahartikan sebagai bug cache yang tak berbahaya",
            "Bagi pengguna, konten milik mereka sendiri ditampilkan ke orang lain",
          ],
        },
        {
          heading: "Ruang lingkup (lab saja)",
          body: "Seluruh pekerjaan dijalankan di lab terisolasi terhadap aplikasi, akun, dan data yang saya buat sendiri, di belakang cache yang saya konfigurasi. Tidak ada sistem pihak ketiga yang dijadikan sasaran dan tidak ada data pengguna nyata yang terlibat. Lab memasangkan cache reverse-proxy dengan aplikasi contoh yang menyajikan route statis maupun personal.",
        },
        {
          heading: "Metodologi pengujian lab",
          body: "Metodenya membandingkan cara dua lapisan membaca URL yang sama dan apa yang diingat cache. Semua di bawah ini adalah observasi di dalam lab.",
          points: [
            "Memetakan cara edge dan origin menormalisasi path yang sama",
            "Mencatat dari apa kunci cache dibentuk dan apakah identitas menjadi bagiannya",
            "Membandingkan respons di cache dingin versus hangat untuk URL yang sama di konteks berbeda",
            "Memeriksa ekstensi atau bentuk slug mana yang membalik respons dari privat menjadi bisa di-cache",
            "Mengukur apakah Cache-Control dan Vary pada respons terautentikasi dihormati dari ujung ke ujung",
          ],
        },
        {
          heading: "Mitigasi / Cara menutup celah",
          body: "",
          points: [
            "Bentuk kunci cache dari path utuh yang dinormalisasi ditambah identitas yang memengaruhi respons — atau jangan share-cache konten terautentikasi sama sekali",
            "Buat edge dan origin menormalisasi path dengan cara yang sama persis",
            "Setel Cache-Control: private atau no-store pada apa pun yang bersifat personal",
            "Jangan pernah menentukan cacheability dari ekstensi atau bentuk slug semata",
            "Jaga route statis dan dinamis tetap terpisah dengan jelas",
            "Tambahkan regression test yang meminta URL yang sama sebagai pengguna berbeda di jalur cache dingin maupun hangat",
          ],
        },
        {
          heading: "Kesimpulan",
          body: "Cache hanya seaman kesepakatannya dengan origin. Ketika kedua sisi membaca URL dengan cara yang sama dan identitas menjadi bagian dari kunci, cache kembali menjalankan tugasnya — jawaban cepat — tanpa pernah menjawab untuk orang yang salah.",
        },
        {
          heading: "Status: Responsible Disclosure",
          body: "Detail teknis lengkap ditahan untuk responsible disclosure. Tulisan ini hanya menjelaskan kelas riset, auditnya, dan perbaikannya — tanpa payload, tanpa langkah exploit, dan tanpa perkakas penyerang. Seluruh pengujian tetap di dalam lab terisolasi milik saya.",
        },
      ],
    },
  },
];

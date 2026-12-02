import type { Lang } from "@/lib/lang"

/**
 * Product-level changelog for aoox (panel api + web, CLI, and this site) —
 * the single source of the "current release" shown on the homepage badge and
 * of the /changelog pages. Newest release first; `RELEASES[0]` IS the current
 * release. Add an entry here BEFORE `npm version` on release day, then run
 * `npm run check-release` (see RELEASING.md). `[Unreleased]` items in the
 * per-repo CHANGELOG.md files belong to the *next* release — never list them.
 */

export type ChangeKind = "added" | "changed" | "fixed"

export interface Highlight {
  id: string
  en: string
}

export interface Release {
  /** Same string as package.json's `version`, without a leading "v". */
  version: string
  /** ISO date (from the CHANGELOG.md header). */
  date: string
  channel: "alpha" | "beta" | "rc" | "stable"
  groups: { kind: ChangeKind; items: Highlight[] }[]
}

export const GITHUB_ORG = "https://github.com/hideandseeklab"
export const CHANGELOG_REPOS = ["aoox-api", "aoox-web", "aoox-cli", "aoox-landing"] as const

export const RELEASES: Release[] = [
  {
    version: "0.1.4",
    date: "2026-12-02",
    channel: "stable",
    groups: [
      {
        kind: "changed",
        items: [
          {
            id: "**Batas waktu baca proxy kini diatur dari panel**, bukan lewat variabel environment. Kartu \"Batas waktu baca\" di halaman Reverse proxy (dengan pilihan cepat Bawaan, 10 menit, 1 jam, atau nilai sendiri seperti `300`, `5m`, `1h30m`) berlaku untuk proxy host aoox dan untuk setiap server remote lewat \"Proxy di\". Menyimpan pada proxy yang berjalan meminta konfirmasi karena proxy dibuat ulang dan aplikasi yang dirutekan tidak dapat diakses beberapa detik. Instalasi lama tetap memakai `PROXY_READ_TIMEOUT` sebagai nilai cadangan, dan kolom di bawah Environment kini hanya menunjuk ke halaman Proxy.",
            en: "**The proxy read timeout is now set from the panel** instead of an environment variable. A \"Read timeout\" card on the Reverse proxy page (quick choices Default, 10 minutes, 1 hour, or a custom value such as `300`, `5m`, `1h30m`) applies to the aoox host proxy and to each remote server through \"Proxy on\". Saving on a running proxy asks for confirmation because the proxy is recreated and routed apps are unreachable for a few seconds. Existing installs keep using `PROXY_READ_TIMEOUT` as a fallback, and the field under Environment now just points to the Proxy page.",
          },
        ],
      },
      {
        kind: "fixed",
        items: [
          {
            id: "**Halaman Registry memperingatkan saat push layer besar bisa terputus**: jika registry memakai domain dan proxy berjalan dengan batas waktu baca 60 detik atau kurang, muncul peringatan tentang error `Client Closed Request` saat push, disertai tautan ke pengaturan proxy. Menaikkan batas ini berlaku untuk semua lalu lintas di port 80 dan 443, bukan hanya registry.",
            en: "**The Registry page warns when large layer pushes may be cut off**: when the registry has a domain and the proxy runs with a read timeout of 60 seconds or less, a notice explains the `Client Closed Request` push error and links to the proxy setting. Raising it affects all traffic on ports 80 and 443, not only the registry.",
          },
          {
            id: "**Dokumentasi**: halaman konfigurasi proxy menjelaskan kartu Batas waktu baca, dan troubleshooting baru untuk `unknown: Client Closed Request` atau `invalid content range` saat push layer besar ke domain registry.",
            en: "**Docs**: the proxy configuration page describes the Read timeout card, and a new troubleshooting entry covers `unknown: Client Closed Request` or `invalid content range` when pushing a large layer to the registry domain.",
          },
        ],
      },
    ],
  },
  {
    version: "0.1.3",
    date: "2026-12-01",
    channel: "stable",
    groups: [
      {
        kind: "added",
        items: [
          {
            id: "**`aoox config list|get|set`** untuk pengaturan CLI. Satu-satunya pengaturan saat ini adalah `public-dns-check` (`on`/`off`, default `on`); menjalankan `aoox login` tidak menghapusnya.",
            en: "**`aoox config list|get|set`** for CLI settings. The only setting for now is `public-dns-check` (`on`/`off`, default `on`); logging in keeps it.",
          },
        ],
      },
      {
        kind: "fixed",
        items: [
          {
            id: "**Domain registry tidak lagi berakhir dengan sertifikat bawaan Traefik** (`docker push` gagal dengan `x509: certificate is valid for ….traefik.default`): proxy yang berjalan tanpa resolver Let's Encrypt dibuat ulang sekali sebelum host https diberi label (domain registry, domain aplikasi, deploy, stack, admin database) dan saat API start, sehingga cukup memperbarui aoox. Aplikasi yang dirutekan mati beberapa detik saat itu.",
            en: "**A registry domain no longer ends up with Traefik's built-in certificate** (`docker push` failing with `x509: certificate is valid for ….traefik.default`): a proxy running without the Let's Encrypt resolver is recreated once before https hosts are labelled (registry domain, application domains, deploys, stacks, database admin hosts) and at API start, so updating aoox is enough. Routed apps are down for a few seconds when that happens.",
          },
          {
            id: "**Registry yang sedang restart menjawab 503 dengan pesan jelas, bukan 500 polos**, dan halaman Registry mencoba ulang otomatis lalu menampilkan alasannya dengan tombol Coba lagi. Dashboard juga memberi tahu lewat toast saat menyimpan domain membuat ulang proxy.",
            en: "**A registry that is restarting answers 503 with a clear message instead of a bare 500**, and the Registry page retries automatically and then shows the reason with a Retry button. The dashboard also tells you with a toast when saving a domain recreated the proxy.",
          },
          {
            id: "**`aoox registry build` dan `aoox registry push` menjelaskan error sertifikat bawaan Traefik** (apa yang perlu dicek: email ACME proxy, DNS only di Cloudflare, port 80) dan mendeteksi cache DNS lokal yang basi lewat resolver publik 1.1.1.1, lengkap dengan perintah flush untuk OS Anda. Pengecekan itu bisa dimatikan dengan `aoox config set public-dns-check off`.",
            en: "**`aoox registry build` and `aoox registry push` explain the Traefik default certificate error** (what to check: the proxy ACME email, DNS only in Cloudflare, port 80) and detect a stale local DNS cache through the public resolver 1.1.1.1, with the flush command for your OS. The check can be turned off with `aoox config set public-dns-check off`.",
          },
          {
            id: "**Dokumentasi**: troubleshooting untuk error `traefik.default`, catatan agar domain registry tetap **DNS only** di Cloudflare (mode proxied membatasi body request, 100 MB di paket Free, sehingga push layer besar gagal dengan 413), dan halaman `aoox config`.",
            en: "**Docs**: troubleshooting for the `traefik.default` error, a note to keep the registry domain **DNS only** in Cloudflare (proxied mode caps request bodies, 100 MB on the Free plan, so large layer pushes fail with 413), and the `aoox config` page.",
          },
        ],
      },
    ],
  },
  {
    version: "0.1.2",
    date: "2026-11-24",
    channel: "stable",
    groups: [
      {
        kind: "changed",
        items: [
          {
            id: "**Tombol cek update image dan pemberitahuan versi baru lebih menonjol** di tab Deploy aplikasi berbasis image: tombol cek berupa tombol sekunder dengan spinner dan waktu pengecekan terakhir, dan pemberitahuan versi baru menampilkan tag lama ke tag baru dengan \"Switch and deploy\" sebagai tombol utama.",
            en: "**The image update check button and the newer-version notice stand out** on the Deploy tab of an image application: the check is a filled secondary button with a spinner and the time of the last check, and the notice shows the current to new tag with \"Switch and deploy\" as the primary button.",
          },
          {
            id: "**Update panel dan `aoox reinstall` hanya menyentuh `api` dan `web`**: PostgreSQL milik panel tidak lagi di-pull atau dibuat ulang saat update panel, apply domain, atau apply environment instance. `aoox reinstall` melakukan pull lebih dulu dari salinan sementara, sehingga pull yang gagal tidak mengubah apa pun di disk, dan hanya membuat ulang postgres jika definisinya berubah.",
            en: "**Panel updates and `aoox reinstall` only touch `api` and `web`**: the panel's own PostgreSQL is no longer pulled or recreated by a panel update, a domain apply or an instance environment apply. `aoox reinstall` pulls first from a staged copy, so a failed pull changes nothing on disk, and recreates postgres only when its definition changed.",
          },
        ],
      },
      {
        kind: "fixed",
        items: [
          {
            id: "**Setiap job terjadwal kini berjalan sekali per tick**: sebelumnya penjadwal terdaftar belasan kali sehingga setiap cron berjalan berulang, dan pembersihan disk malam hari mencatat \"Cleanup is already running\".",
            en: "**Every scheduled job now runs once per tick**: the scheduler used to be registered a dozen times, so every cron fired repeatedly and the nightly disk cleanup logged \"Cleanup is already running\".",
          },
          {
            id: "**Destinasi S3 yang tidak terjangkau tidak lagi menggantung**: menghapus project dengan purge, menghapus backup, dan menguji destinasi kini dibatasi waktu; purge berhenti mencoba destinasi yang sudah mati alih-alih menunggu lebih dari 16 menit.",
            en: "**An unreachable S3 destination no longer hangs things**: deleting a project with purge, deleting backups and testing a destination are now time-bounded, and purge stops trying a dead destination instead of waiting 16 minutes or more.",
          },
          {
            id: "**Log aplikasi di Docker Swarm (mode service) gagal tertutup**: jika service tidak bisa dibaca, log tidak dibuka (error di socket, 502 di HTTP) karena keluarannya tidak bisa disamarkan.",
            en: "**Application logs in Docker Swarm service mode fail closed**: when the service cannot be read, no log stream is opened (an error on the socket, 502 over HTTP), because the output cannot be masked.",
          },
        ],
      },
    ],
  },
  {
    version: "0.1.1",
    date: "2026-11-23",
    channel: "stable",
    groups: [
      {
        kind: "added",
        items: [
          {
            id: "**Alamat internal antar aplikasi**: `${{app.<appName>.url|host|port}}` di env membiarkan satu aplikasi project memanggil aplikasi lain di project yang sama lewat nama container, tanpa domain dan tanpa host port. Kartu **Internal address** di tab Domains menampilkan alamat dan referensinya.",
            en: "**Internal address between applications**: `${{app.<appName>.url|host|port}}` in env lets an application call another application of the same project by container name, with no domain and no host port. The **Internal address** card on the Domains tab shows the address and the reference.",
          },
          {
            id: "**Restore backup ke database baru**: tombol di setiap backup database yang berhasil membuat database baru (engine, varian, dan tag yang sama) dan memulihkan backup ke dalamnya; database sumber tidak disentuh.",
            en: "**Restore a backup into a new database**: a button on every successful database backup creates a new database (same engine, variant and tag) and restores the backup into it; the source database is never touched.",
          },
          {
            id: "**`aoox logs` dan `aoox exec`** di CLI: ikuti log container aplikasi, database, atau service compose stack (atau log build deployment), dan buka shell interaktif di dalamnya.",
            en: "**`aoox logs` and `aoox exec`** in the CLI: follow the container logs of an application, a database or a compose stack service (or a deployment build log), and open an interactive shell in it.",
          },
          {
            id: "**Pemakaian disk per resource**: kartu Storage di aplikasi, database, dan compose stack menampilkan volume, layer container, image, dan file backup.",
            en: "**Disk use per resource**: a Storage card on applications, databases and compose stacks shows volumes, container layers, the image and backup files.",
          },
          {
            id: "**Notifikasi job run**: setiap job punya setelan Notify (hanya gagal, saat selesai, atau mulai dan selesai); job yang berhasil setelah gagal selalu mengirim satu pesan \"pulih\".",
            en: "**Job run notifications**: each job has a Notify setting (failures only, when finished, or start and finish); a job that succeeds after a failure always sends one \"recovered\" message.",
          },
          {
            id: "**Urutan variabel bisa diubah** di editor env: seret baris, atau pakai keyboard atau menu Move; urutan tersimpan di teks `KEY=VALUE`. Dashboard juga memperingatkan sebelum Anda meninggalkan perubahan variabel yang belum disimpan.",
            en: "**Variables can be reordered** in the env editor: drag a row, or use the keyboard or the Move menu; the order is saved in the `KEY=VALUE` text. The dashboard also warns before you leave unsaved variable changes.",
          },
        ],
      },
      {
        kind: "fixed",
        items: [
          {
            id: "**Log container aplikasi kini disamarkan**: nilai env yang dicetak aplikasi tidak lagi terbaca oleh viewer project; nilai bawaan image (mis. `NGINX_VERSION`) tidak ikut disamarkan.",
            en: "**Application container logs are masked**: env values an application prints can no longer be read by a project viewer; values baked into the image (for example `NGINX_VERSION`) are not masked.",
          },
          {
            id: "**Halaman tetap terbuka saat Docker mati**: dashboard, daftar project, halaman aplikasi, database, stack, dan proxy, serta daftar backup, menampilkan pemberitahuan alih-alih error 500.",
            en: "**Pages open while Docker is down**: the dashboard, the project list, the application, database, stack and proxy pages and the backup lists show a notice instead of a 500 error.",
          },
          {
            id: "**Restore backup TimescaleDB** kini berjalan di antara `timescaledb_pre_restore()` dan `timescaledb_post_restore()`.",
            en: "**Restoring a TimescaleDB backup** now runs between `timescaledb_pre_restore()` and `timescaledb_post_restore()`.",
          },
          {
            id: "**Log deployment dan log container tanpa socket realtime**: tab Deploy dan Logs membaca lewat HTTP saat socket tidak tersedia, alih-alih menggantung di \"Loading…\". Menghapus backup, destinasi backup, domain, atau node swarm kini meminta konfirmasi.",
            en: "**Deployment and container logs without the realtime socket**: the Deploy and Logs tabs read over HTTP when the socket is unavailable instead of hanging on \"Loading…\". Deleting a backup, a backup destination, a domain or a swarm node now asks for confirmation.",
          },
        ],
      },
    ],
  },
  {
    version: "0.1.0",
    date: "2026-11-17",
    channel: "stable",
    groups: [
      {
        kind: "added",
        items: [
          {
            id: "**Ini rilis stabil pertama aoox.** Fiturnya sama dengan 0.1.0-rc.1; rilis ini menambah logo baru, formulir laporan bug, dan perbaikan dokumentasi. Selama masih di bawah 1.0.0, rilis minor tetap bisa membawa perubahan yang tidak kompatibel, jadi baca changelog sebelum upgrade.",
            en: "**This is the first stable aoox release.** The features are those of 0.1.0-rc.1; this release adds the new logo, bug report forms and documentation fixes. While aoox is below 1.0.0, a minor release may still include breaking changes, so read the changelog before upgrading.",
          },
          {
            id: "**Formulir isu GitHub** (laporan bug dan permintaan fitur) untuk semua komponen aoox: repositori aoox-api menjadi satu-satunya tempat laporan bug untuk API, dashboard, CLI, dan dokumentasi.",
            en: "**GitHub issue forms** (bug report and feature request) for every aoox component: the aoox-api repository is the single place to report bugs for the API, dashboard, CLI and docs.",
          },
        ],
      },
      {
        kind: "changed",
        items: [
          {
            id: "**Logo aoox baru**: chevron hijau limau pada ubin gelap persegi menggantikan tanda `$` di dalam lingkaran, di favicon, ikon sidebar dashboard, header dan footer situs, serta gambar pratinjau sosial.",
            en: "**New aoox logo**: a lime chevron on a square dark tile replaces the `$` mark in a circle, in the favicons, the dashboard sidebar icon, the site header and footer, and the social preview image.",
          },
          {
            id: "**npm `latest` hanya untuk versi stabil**: dengan adanya versi stabil, pre-release CLI berikutnya terbit di tag channel sendiri (`rc`, `beta`) dan tidak lagi dipasang oleh `npm i -g @hideandseeklab/aoox` biasa.",
            en: "**npm `latest` is for stable versions only**: now that a stable version exists, later CLI pre-releases are published under their own channel tag (`rc`, `beta`) and a plain `npm i -g @hideandseeklab/aoox` no longer installs them.",
          },
          {
            id: "**Docker `latest` dan installer CLI hanya mengikuti versi stabil**: tag `latest` image `aoox-api`/`aoox-web` dan `install-cli.sh` tanpa `AOOX_VERSION` kini hanya memilih rilis stabil; pre-release (mis. `0.2.0-rc.1`) harus dipin secara eksplisit.",
            en: "**Docker `latest` and the CLI install script now only follow stable releases**: the `latest` tag of the `aoox-api`/`aoox-web` images and `install-cli.sh` without `AOOX_VERSION` pick stable releases only; pre-releases (for example `0.2.0-rc.1`) must be pinned explicitly.",
          },
          {
            id: "**Dokumentasi dan beranda**: contoh versi memakai 0.1.0; FAQ tidak lagi menyebut dashboard dan dokumentasi hanya berbahasa Indonesia; label \"GitLab\" yang menunjuk ke GitHub diperbaiki; daftar fitur menyebut MongoDB, Valkey, variabel set, DNS Cloudflare, sertifikat SSL kustom, editor konfigurasi Traefik, mode maintenance, monitor HTTP, dan sumber secret Infisical.",
            en: "**Docs and home page**: version examples use 0.1.0; the FAQ no longer says the dashboard and docs are Indonesian only; \"GitLab\" labels that pointed to GitHub are fixed; the feature list mentions MongoDB, Valkey, variable sets, Cloudflare DNS, custom SSL certificates, the Traefik configuration editor, maintenance mode, the HTTP monitor and the Infisical secret source.",
          },
        ],
      },
      {
        kind: "fixed",
        items: [
          {
            id: "Satu tes runner deployment tidak lagi gagal di runner CI yang sibuk (ia menunggu batas waktu, bukan jumlah putaran event loop yang tetap).",
            en: "A deployment-runner test no longer fails on a busy CI runner (it waits on a time limit instead of a fixed number of event-loop turns).",
          },
        ],
      },
    ],
  },
  {
    version: "0.1.0-rc.1",
    date: "2026-11-09",
    channel: "rc",
    groups: [
      {
        kind: "changed",
        items: [
          {
            id: "**Log migrasi saat startup**: di produksi, API kini mencatat migrasi database mana yang berjalan (dan kegagalan migrasi), jadi `docker logs` menunjukkan apa yang diterapkan sebuah upgrade. Query tetap tidak dicatat. Rilis ini tidak punya migrasi baru.",
            en: "**Migration log at startup**: in production the API now logs which database migrations ran (and any migration failure), so `docker logs` shows what an upgrade applied. Queries are still not logged. This release has no new migration.",
          },
          {
            id: "**Hasil tes koneksi yang seragam**: tombol \"Test\" dan hasilnya sama di kartu DNS provider, secret manager, tujuan S3, server remote, kanal notifikasi, dan registry eksternal (centang hijau, segitiga kuning untuk peringatan, silang merah dengan pesan penyedia).",
            en: "**One look for connection test results**: the \"Test\" button and its result are the same on the DNS provider, secret manager, S3 destination, remote server, notification channel and external registry cards (green check, amber triangle for a caveat, red cross with the provider's message).",
          },
        ],
      },
      {
        kind: "fixed",
        items: [
          {
            id: "**Tidak ada lagi container helper yang tertinggal**: menerapkan domain panel, update instance, atau perubahan environment instance tidak lagi menyisakan container `docker:29-cli` yang berhenti di setiap penerapan. Sisa dari versi lama bisa dihapus dengan `docker rm`.",
            en: "**No more leftover helper containers**: applying a panel domain, an instance update or instance environment changes no longer leaves a stopped `docker:29-cli` container behind on every apply. Leftovers from older versions can be removed with `docker rm`.",
          },
          {
            id: "**Companion database hanya-domain**: companion yang dipasang dengan domain saja (tanpa host port) kini melaporkan `hostPortBind: null`, bukan `loopback` yang bertentangan dengan `loopbackOnly: false`.",
            en: "**Domain-only database companion**: a companion installed with a domain only (no host port) now reports `hostPortBind: null` instead of a `loopback` that contradicted `loopbackOnly: false`.",
          },
        ],
      },
    ],
  },
  {
    version: "0.1.0-beta.2",
    date: "2026-11-07",
    channel: "beta",
    groups: [
      {
        kind: "changed",
        items: [
          {
            id: "**Instalasi yang dipin ke tag versi diberi tahu dengan jujur**: \"Apply update\" di kartu Update aoox dinonaktifkan dan `aoox update panel --apply` menolak (keluar dengan kode non-nol), karena `pull` hanya mengambil tag yang sama. Dashboard dan CLI menjelaskan langkah mengganti pin (atur `API_IMAGE` / `WEB_IMAGE` di `.env.dist` atau hapus, lalu `sudo aoox reinstall`).",
            en: "**A version-pinned install is told honestly what to do**: \"Apply update\" on the Update aoox card is disabled and `aoox update panel --apply` refuses (exits non-zero), because `pull` would only fetch the same tag. The dashboard and the CLI explain how to change the pin (set `API_IMAGE` / `WEB_IMAGE` in `.env.dist` or remove them, then `sudo aoox reinstall`).",
          },
          {
            id: "**`aoox reinstall` selalu membuat backup**: `.env.dist` dan file compose disalin ke `<dir>/backups/<waktu>/` sebelum ada yang diubah, juga saat tidak ada yang perlu ditulis ulang.",
            en: "**`aoox reinstall` always writes a backup**: `.env.dist` and the compose files are copied to `<dir>/backups/<time>/` before anything changes, even when nothing needs rewriting.",
          },
          {
            id: "**Dokumentasi**: 2 GB dengan swap adalah minimum yang sudah diuji, cara meng-upgrade instalasi yang dipin, dan persyaratan CLI untuk `aoox install`.",
            en: "**Docs**: 2 GB with swap is the tested minimum, how to upgrade a pinned install, and the CLI requirements for `aoox install`.",
          },
          {
            id: "**Satu migrasi database**: rilis ini punya satu migrasi yang berjalan otomatis saat startup dan hanya menambah dua kolom.",
            en: "**One database migration**: this release has one migration that runs automatically at startup and only adds two columns.",
          },
        ],
      },
      {
        kind: "fixed",
        items: [
          {
            id: "**Tidak ada lagi \"update tersedia\" palsu setelah mengubah pin**: pengecekan update kini menyimpan baseline digest terpisah untuk setiap referensi image, jadi memin atau melepas pin tidak lagi menampilkan update yang tidak bisa diambil `pull`. Pengecekan pertama setelah upgrade hanya membuat baseline baru.",
            en: "**No more false \"update available\" after pinning or unpinning**: the update check now keeps a separate digest baseline per image reference, so pinning or unpinning no longer shows an update that `pull` could never deliver. The first check after upgrading only sets a fresh baseline.",
          },
        ],
      },
    ],
  },
  {
    version: "0.1.0-beta.1",
    date: "2026-11-07",
    channel: "beta",
    groups: [
      {
        kind: "added",
        items: [
          {
            id: "**`PROXY_READ_TIMEOUT` untuk upload besar atau lambat**: Traefik memutus request yang butuh lebih dari 60 detik untuk tiba, sehingga upload besar lewat koneksi lambat gagal. Atur lewat env atau kolom \"Proxy read timeout\" di Infrastructure > Environment; kartu Reverse proxy menampilkan nilai yang berjalan, memperingatkan bila berbeda, dan menawarkan \"Reinstall proxy\".",
            en: "**`PROXY_READ_TIMEOUT` for large or slow uploads**: Traefik cut requests that took longer than 60 seconds to arrive, so a large upload over a slow connection failed. Set it through the env or the \"Proxy read timeout\" field in Infrastructure > Environment; the Reverse proxy card shows the running value, warns when it differs and offers \"Reinstall proxy\".",
          },
          {
            id: "**Swarm lewat VPN**: `swarm init` menerima alamat listen dan MTU overlay (misalnya 1420 untuk WireGuard), dan port kontrol swarm tidak lagi terbuka di semua interface secara bawaan saat ada alamat advertise.",
            en: "**Swarm over a VPN**: `swarm init` accepts a listen address and an overlay MTU (for example 1420 for WireGuard), and the swarm control port is no longer open on every interface by default when an advertise address is given.",
          },
          {
            id: "**Task yang crash di node lain dilaporkan**: notifikasi container down (dan inbox) kini menyebut node untuk task service yang gagal di node selain manager.",
            en: "**Crashed tasks on other swarm nodes are reported**: the container-down notification (and the inbox) now names the node for service tasks that fail on a node other than the manager.",
          },
        ],
      },
      {
        kind: "changed",
        items: [
          {
            id: "**Template MinIO diganti RustFS**: `minio/minio` tidak bisa lagi diunduh dari Docker Hub. Server MinIO yang sudah ada tetap berfungsi sebagai tujuan backup; deskripsi template menjelaskan cara menjadikan RustFS tujuan backup (beri stack sebuah domain, lalu pakai nama container dengan port 9000).",
            en: "**The MinIO template is replaced by RustFS**: `minio/minio` can no longer be pulled from Docker Hub. Existing MinIO servers keep working as backup destinations; the template description explains how to use RustFS as one (give the stack a domain, then use the container name with port 9000).",
          },
          {
            id: "**Alert dengan tombol aksi memakai satu tata letak**: ikon, judul, dan deskripsi di kiri, tombol di kanan dan rata tengah secara vertikal; di ponsel ditumpuk dengan tombol selebar layar.",
            en: "**Alerts with an action share one layout**: icon, title and description on the left, the buttons on the right and vertically centred; on a phone they stack with full-width buttons.",
          },
          {
            id: "**Keluar dari swarm memperingatkan bug Docker**: dialog konfirmasi dan alert setelahnya meminta `sudo systemctl restart docker` di server, karena DNS Docker berhenti me-resolve nama container (moby/moby#45144).",
            en: "**Leaving the swarm warns about a Docker bug**: the confirmation dialog and the alert afterwards ask for `sudo systemctl restart docker` on the server, because Docker's DNS stops resolving container names (moby/moby#45144).",
          },
        ],
      },
      {
        kind: "fixed",
        items: [
          {
            id: "**Aplikasi mode service (Swarm) kembali ter-route**: router-nya merujuk middleware dengan namespace yang salah sehingga dibuang Traefik dan domain menjawab 404 (regresi beta.0). Perbaikan berlaku pada deploy berikutnya.",
            en: "**Applications in service (Swarm) mode are routed again**: their routers referenced middlewares in the wrong namespace, so Traefik dropped them and the domain answered 404 (a beta.0 regression). The fix applies from each application's next deploy.",
          },
          {
            id: "**Menyimpan domain panel kini mengaktifkan HTTPS pada proxy yang sudah berjalan tanpa Let's Encrypt**: proxy dibuat ulang sekali dengan email ACME yang disimpan (sertifikat yang sudah terbit tetap ada), dan aplikasi ter-route tidak terjangkau beberapa detik.",
            en: "**Saving a panel domain now enables HTTPS on a proxy that was already running without Let's Encrypt**: the proxy is recreated once with the saved ACME email (issued certificates survive), and routed apps are unreachable for a few seconds.",
          },
          {
            id: "**Init dan leave swarm tidak lagi kehilangan responsnya saat panel dibuka lewat domainnya**, dan alert \"restart Docker\" setelah leave tampil dengan benar.",
            en: "**Swarm init and leave no longer lose their response when the panel is opened through its domain**, and the \"restart Docker\" alert after leaving now shows reliably.",
          },
          {
            id: "**Dokumentasi**: catatan cache Nixpacks diluruskan (build ulang tetap memakai layer Docker yang tidak berubah), serta halaman baru tentang timeout baca proxy, node Swarm lewat VPN, dan RustFS.",
            en: "**Docs**: the Nixpacks cache wording is corrected (rebuilds still reuse unchanged Docker layers), plus new pages and sections on the proxy read timeout, Swarm nodes over a VPN and RustFS.",
          },
        ],
      },
    ],
  },
  {
    version: "0.1.0-beta.0",
    date: "2026-11-03",
    channel: "beta",
    groups: [
      {
        kind: "changed",
        items: [
          {
            id: "**Ini rilis beta pertama aoox.** Fitur utama sudah lengkap; perilaku masih bisa berubah antar rilis, jadi laporkan bug yang kamu temui.",
            en: "**This is the first aoox beta.** The main features are in place; behavior may still change between releases, so please report the bugs you find.",
          },
          {
            id: "**Badge \"update tersedia\" muncul lebih cepat**: versi terbit dicek tiap jam (bukan tiap 6 jam), dan owner yang membuka dashboard memicu pengecekan di latar belakang bila pengecekan terakhir lebih dari 30 menit lalu.",
            en: "**The \"update available\" badge shows up sooner**: the published-version check now runs hourly instead of every 6 hours, and an owner loading the dashboard triggers a background check when the last one is older than 30 minutes.",
          },
          {
            id: "`aoox update` **mempertimbangkan semua dist-tag npm**: instalasi pre-release ditawari versi terbaru apa pun labelnya (alpha ke beta ke rc), sedangkan instalasi stabil hanya melihat versi stabil. Selama belum ada versi stabil, semua pre-release terbit di tag `latest`.",
            en: "`aoox update` **considers every npm dist-tag**: a pre-release install is offered the newest version whatever its label (alpha to beta to rc), while a stable install only sees stable versions. Until a stable version exists, every pre-release is published under `latest`.",
          },
          {
            id: "**Langkah update panel lebih rapi**: tiga langkah (mengunduh, memulai ulang, kembali) kini baris terpisah dengan ikon status, keterangan satu baris, dan label Done / Running…, juga rapi di 375 px.",
            en: "**Panel update steps are tidier**: the three steps (downloading, restarting, back) are now separate rows with a status circle, a one-line detail and a Done / Running… label, and wrap cleanly at 375 px.",
          },
          {
            id: "**Dokumentasi**: catatan bahwa build Railpack pertama paling boros memori dan bisa dihentikan dengan kode 137 di server 2 GB, serta kebutuhan RAM yang kini konsisten di semua halaman (minimum 2 GB plus swap, disarankan 4 GB atau lebih).",
            en: "**Docs**: a note that the first Railpack build is the most memory-hungry and can be killed with exit code 137 on a 2 GB server, and RAM requirements that now agree on every page (2 GB plus swap minimum, 4 GB or more recommended).",
          },
        ],
      },
      {
        kind: "fixed",
        items: [
          {
            id: "**Redeploy blue/green tidak lagi menjatuhkan request**: container lama dihentikan dengan rapi begitu yang baru sehat, router aplikasi punya middleware `retry`, dan proxy memakai dial timeout 1 detik. Terukur di VPS asli: 0 request gagal pada 8 kali redeploy di bawah probe 0,3 detik.",
            en: "**Blue/green redeploys no longer drop requests**: the old container is stopped gracefully right after the new one is healthy, application routers carry a `retry` middleware, and the proxy uses a 1 s dial timeout. Measured on a real VPS: 0 failed requests over 8 redeploys under a 0.3 s probe loop.",
          },
          {
            id: "**Stack compose baru** `running` **setelah container-nya sehat**, jadi tidak ada lagi 404 sekitar 20 detik setelah deploy; stack yang dihapus kini ikut menghapus volume mount-nya.",
            en: "**A compose stack is** `running` **only once its containers are healthy**, so there is no more 404 for about 20 seconds after a deploy; deleting a stack now also removes its mount volumes.",
          },
          {
            id: "**Mengubah middleware domain tidak lagi menghapus sertifikat yang diunggah**, dan memindahkan aplikasi ke server lain tidak lagi meninggalkan container lama yang masih melayani atau memutus HTTPS-nya.",
            en: "**Changing a domain's middlewares no longer removes its uploaded certificate**, and moving an application to another server no longer leaves its old container serving or breaks its HTTPS.",
          },
          {
            id: "**Restore instance tidak lagi gagal dengan error foreign key.**",
            en: "**Instance restore no longer fails with a foreign key error.**",
          },
          {
            id: "**Password registry tidak lagi dikembalikan saat provisioning atau reset**; dashboard dan `aoox registry password --reset` membacanya lewat rute reveal yang tercatat di audit log.",
            en: "**Registry passwords are no longer returned by provisioning or reset**; the dashboard and `aoox registry password --reset` read it through the audited reveal route.",
          },
        ],
      },
    ],
  },
  {
    version: "0.1.0-alpha.13",
    date: "2026-10-20",
    channel: "alpha",
    groups: [
      {
        kind: "added",
        items: [
          {
            id: "**Cek update image menyebut tag-nya dan mencari versi lebih baru**, dengan opsi **ikuti tag versi** otomatis (tidak pernah melewati versi mayor, dan untuk `0.x` tidak melewati minor). Deploy otomatis yang gagal mengembalikan tag sebelumnya.",
            en: "**The image update check names the tag and finds newer versions**, with an optional **auto-follow of version tags** (never across a major version, and for `0.x` never a minor). A failed automatic deploy puts the previous tag back.",
          },
          {
            id: "**Tab Logs untuk log container langsung**, tab **Open ports** di halaman Docker, dan pilihan **\"Listens on\"** (publik atau hanya `127.0.0.1`) di setiap port host. Database dan aplikasi admin database kini bawaannya hanya di server ini.",
            en: "**A Logs tab for live container logs**, an **Open ports** tab on the Docker page, and a **\"Listens on\"** choice (public or `127.0.0.1` only) next to every host port. Databases and database admin apps now default to this server only.",
          },
          {
            id: "**Tampilkan dan reset password registry lokal** (dashboard dan `aoox registry password --show` / `--reset`), plus **image arm64** untuk panel sehingga VPS ARM (Ampere, Graviton) bisa menjalankannya, dan `TZ` agar jadwal berjalan di zona waktu pilihanmu.",
            en: "**Show and reset the local registry password** (dashboard and `aoox registry password --show` / `--reset`), plus **arm64 images** for the panel so ARM VPSes (Ampere, Graviton) can run it, and `TZ` so schedules run in the time zone you choose.",
          },
        ],
      },
      {
        kind: "changed",
        items: [
          {
            id: "**Port registry lokal kini hanya di 127.0.0.1** secara default (sebelumnya terbuka di semua antarmuka), dan API menjangkaunya lewat jaringan `aoox`. Kartu registry menampilkan alamat dan keterjangkauannya.",
            en: "**The local registry port is now bound to 127.0.0.1** by default (it used to listen on every interface), and the API reaches it over the `aoox` network. The registry card shows the address and who can reach it.",
          },
          {
            id: "**aoox install --force tidak lagi merusak instalasi yang ada**: file lama dicadangkan lebih dulu dan rahasia dipertahankan. Instalasi benar-benar baru memerlukan `--force --new-secrets --wipe-data` dan konfirmasi ketik, serta menolak jika volume database sisa masih ada.",
            en: "**aoox install --force no longer breaks an existing installation**: the previous files are backed up first and the secrets are kept. A truly fresh install needs `--force --new-secrets --wipe-data` and a typed confirmation, and refuses when a leftover database volume exists.",
          },
          {
            id: "**Panduan baru \"VPS baru\"** di dokumentasi, dari VPS kosong sampai panel di domain, dengan arsitektur, firewall, dan pemulihan.",
            en: "**A new \"Fresh VPS\" guide** in the docs, from an empty VPS to the panel on a domain, covering architecture, firewall and recovery.",
          },
        ],
      },
      {
        kind: "fixed",
        items: [
          {
            id: "**Viewer proyek tidak lagi membaca data sensitif**: password dan baris database, nilai env dan build arg, token webhook, isi file mount, serta ekspor dan unduhan backup kini ditolak. Menghapus dengan `purge` juga menghapus file backup, volume mount, dan image hasil build.",
            en: "**Project viewers no longer read sensitive data**: database passwords and rows, env values and build args, webhook tokens, file mount contents, and backup exports and downloads are now refused. Deleting with `purge` also removes backup files, mount volumes and built images.",
          },
          {
            id: "**Database lebih tangguh**: database baru `running` hanya setelah engine menjawab, PostgreSQL 18 bisa start, ada tombol **Retry provisioning** untuk database yang gagal, dan kegagalan tidak lagi bocor sebagai error 500 mentah.",
            en: "**More robust databases**: a new database is `running` only once its engine answers, PostgreSQL 18 starts, a **Retry provisioning** button recovers a failed database, and failures no longer surface as a bare 500.",
          },
          {
            id: "**Deploy yang gagal lebih jujur**: pesan health check menjelaskan penyebab sebenarnya, versi lama dipulihkan setelah penggantian yang gagal, dan aplikasi yang masih melayani tidak lagi ditandai `error`. Rahasia di log dan keluaran job disamarkan lebih menyeluruh.",
            en: "**Failed deploys are more honest**: health check messages explain the real cause, the previous version is restored after a failed replace, and a still-serving app is no longer marked `error`. Secrets in logs and job output are masked more thoroughly.",
          },
        ],
      },
    ],
  },
  {
    version: "0.1.0-alpha.12",
    date: "2026-10-17",
    channel: "alpha",
    groups: [
      {
        kind: "added",
        items: [
          {
            id: "**Hapus domain panel dan akses hanya lewat domain**: tombol **Remove domain** (atau `aoox domain clear`) mengembalikan dashboard ke `IP:3000`, dan sakelar opsional \"Only allow access through the domain\" (`aoox domain set --domain-only`) menutup port 3000/3001 dari luar. Ada peringatan terkunci dan langkah pemulihan lewat SSH.",
            en: "**Remove the panel domain and domain-only access**: **Remove domain** (or `aoox domain clear`) takes the dashboard back to `IP:3000`, and the optional \"Only allow access through the domain\" switch (`aoox domain set --domain-only`) closes ports 3000/3001 to the outside. A lock-out warning and SSH recovery steps are included.",
          },
          {
            id: "**`aoox registry build` dan `push` tanpa mengetik `name:version`**: nama dan versi diambil dari `package.json`, `pyproject.toml`, `Cargo.toml`, file `VERSION`, tag git, dan seterusnya, lalu ditanyakan `(Y/n/e)` sebelum dijalankan kecuali memakai `--yes`.",
            en: "**`aoox registry build` and `push` without typing `name:version`**: the name and version are read from `package.json`, `pyproject.toml`, `Cargo.toml`, a `VERSION` file, the git tag and so on, and confirmed with `(Y/n/e)` before running unless `--yes` is passed.",
          },
        ],
      },
      {
        kind: "changed",
        items: [
          {
            id: "**Batas laju kini per pengguna, dan API melihat IP klien asli** di belakang Traefik (`TRUST_PROXY`, bawaannya hanya mempercayai hop jaringan privat). Orang di balik NAT yang sama tidak lagi berbagi satu kuota, dan satu penyerang tidak bisa mengunci semua orang saat sign-in.",
            en: "**Rate limits are now per user, and the API sees the real client IP** behind Traefik (`TRUST_PROXY`, which by default trusts private-network hops only). People behind the same NAT no longer share one quota, and one attacker can no longer lock everyone out of sign-in.",
          },
          {
            id: "**Tampilan nilai variabel disusun ulang**: tiap baris punya tombol mata dan salin, **Reveal all**, **Edit**, dan nilai tersembunyi lagi otomatis setelah 60 detik. Halaman Integrations, Registry, dan Reverse proxy juga memakai keadaan kosong bergambar dan tata letak yang lebih rapi.",
            en: "**Variable values are laid out anew**: each row has an eye and a copy button, plus **Reveal all**, **Edit**, and values hide again automatically after 60 seconds. The Integrations, Registry and Reverse proxy pages also get illustrated empty states and a tidier layout.",
          },
          {
            id: "**Output CLI berwarna** di terminal; peringatan kini tampil sebagai `warn  teks`, dan Ctrl+C di prompt keluar dengan kode 130.",
            en: "**Coloured CLI output** in a terminal; warnings now print as `warn  text`, and Ctrl+C at a prompt exits with code 130.",
          },
        ],
      },
      {
        kind: "fixed",
        items: [
          {
            id: "**Registry lokal tidak lagi tampak aktif** hanya karena ada container sisa `aoox-registry`; halaman menjelaskannya dan menawarkan **Replace it**. Mengaktifkan registry di atas container yang ada kini dijawab 409.",
            en: "**The local registry no longer looks enabled** just because a leftover `aoox-registry` container exists; the page explains it and offers **Replace it**. Enabling the registry over an existing container now answers 409.",
          },
          {
            id: "**CLI bekerja di balik pemindai HTTPS antivirus dan proxy perusahaan** dengan memercayai penyimpanan sertifikat sistem operasi (Node 22.19+ / 24.5+); verifikasi sertifikat tidak pernah dimatikan. `aoox reinstall` berhenti jika Docker Compose terlalu lama untuk override akses-hanya-lewat-domain.",
            en: "**The CLI works behind antivirus HTTPS scanning and corporate proxies** by trusting the operating system certificate store (Node 22.19+ / 24.5+); certificate verification is never disabled. `aoox reinstall` stops when Docker Compose is too old for the domain-only override.",
          },
        ],
      },
    ],
  },
  {
    version: "0.1.0-alpha.11",
    date: "2026-10-15",
    channel: "alpha",
    groups: [
      {
        kind: "added",
        items: [
          {
            id: "**Catatan per variabel**: baris `#` tepat di atas sebuah variabel menjadi catatannya. Panel menampilkan ikon catatan di daftar yang masih tersamar tanpa membuka nilainya, dan catatan ikut riwayat, promosi, `aoox env pull`/`push`, dan ekspor. Jangan simpan rahasia di catatan: semua orang yang bisa melihat set ini bisa membacanya.",
            en: "**Notes on variables**: the `#` lines directly above a variable become its note. The dashboard shows a note icon in the masked list without revealing values, and notes travel with history, promote, `aoox env pull`/`push` and export. Do not put secrets in notes: everyone who can see the set can read them.",
          },
          {
            id: "**Daftar container sisa di halaman Docker**: container dari project atau aplikasi yang dihapus di versi lama (dan masih menjawab di domainnya) kini terlihat di Details disk dan bisa dihapus satu per satu atau sekaligus. Volume tidak disentuh.",
            en: "**Leftover containers on the Docker page**: containers left over from projects or applications deleted on older versions (and still answering on their domains) now show in the disk Details and can be removed one by one or together. Volumes are not touched.",
          },
          {
            id: "**Peringatan saat domain masih dipakai container lain**: tab Domain menyebut container yang juga mengarah ke host itu, supaya permintaan yang terbagi dua tidak membingungkan.",
            en: "**A warning when another container already serves a domain**: the Domain tab names the container that also routes the host, so requests split between two containers are no longer a mystery.",
          },
        ],
      },
      {
        kind: "changed",
        items: [
          {
            id: "**Halaman database baru memilih engine dari kartu** (PostgreSQL, MySQL, MariaDB, Redis, Valkey, MongoDB), dengan varian PostgreSQL berupa chip dan tag image yang dipakai terlihat di bawah kolom Version. Ringkasan database juga disusun ulang: metrik, koneksi, Admin UI, batas dan alert, lalu zona berbahaya.",
            en: "**The New database page picks the engine from cards** (PostgreSQL, MySQL, MariaDB, Redis, Valkey, MongoDB), with the PostgreSQL variant as chips and the image tag in use shown under the Version field. The database overview is reordered too: metrics, connection, Admin UI, limits and alerts, then the danger zone.",
          },
          {
            id: "**Header aplikasi dan database lebih jelas**: setiap fakta berlabel (`Image`, `Container`, `Port`), nama container bisa disalin, dan image tanpa tag ditampilkan sebagai `:latest`.",
            en: "**Clearer application and database headers**: every fact is labelled (`Image`, `Container`, `Port`), the container name can be copied, and an image without a tag is shown as `:latest`.",
          },
          {
            id: "**Favicon bulat aoox.dev** kini dipakai juga oleh dashboard dan API.",
            en: "**The round aoox.dev favicon** is now used by the dashboard and the API too.",
          },
        ],
      },
      {
        kind: "fixed",
        items: [
          {
            id: "**Menghapus project kini menghentikan isinya**: sebelumnya hanya catatannya yang dihapus sehingga container tetap berjalan dan domain masih menjawab. Sekarang aplikasi, database, dan stack dihapus lebih dulu; opsi **Also delete data** juga menghapus volume (bawaannya volume disimpan dan muncul sebagai yatim di Docker). Menghapus aplikasi juga membersihkan container blue/green-nya.",
            en: "**Deleting a project now takes down what runs in it**: before, only the records were deleted, so containers kept running and domains still answered. Applications, databases and stacks are now removed first; the **Also delete data** option deletes volumes too (by default volumes are kept and show up as orphaned on the Docker page). Deleting an application also cleans up its blue/green container.",
          },
          {
            id: "**Editor variabel tidak lagi menghapus komentar** saat disimpan dari tampilan Rows: catatan, komentar judul bagian, dan pengelompokan baris kosong tetap utuh.",
            en: "**The variable editor no longer deletes comments** when saving from Rows view: notes, section-header comments and blank-line grouping are kept.",
          },
        ],
      },
    ],
  },
  {
    version: "0.1.0-alpha.10",
    date: "2026-10-13",
    channel: "alpha",
    groups: [
      {
        kind: "added",
        items: [
          {
            id: "**Variables (variable set)**: kumpulan variabel tingkat platform dengan environment sendiri (`development`, `staging`, `production`), dibagikan ke semua project atau ke project tertentu. Setiap set punya riwayat, restore, bandingkan, promosi, dan tanda Rahasia per variabel, plus halaman **Variables** baru di panel.",
            en: "**Variables (variable sets)**: platform-level sets of variables with their own environments (`development`, `staging`, `production`), shared with all projects or selected ones. Every set keeps history, restore, compare, promote and per-variable secret flags, and has a new **Variables** page in the dashboard.",
          },
          {
            id: "**Tautkan beberapa set ke satu aplikasi atau stack, berurutan**: set yang lebih akhir menimpa yang lebih awal, env milik aplikasi selalu menang, dan panel menandai nama variabel yang tertimpa. Berlaku pada deploy berikutnya.",
            en: "**Link several sets to one application or stack, in order**: a later set overrides an earlier one, the application's own env always wins, and the dashboard marks the variable names that are overridden. Takes effect on the next deploy.",
          },
          {
            id: "**`${{vars.KEY}}`** mengambil nilai gabungan dari set yang ditautkan (menggantikan `${{project.KEY}}`).",
            en: "**`${{vars.KEY}}`** resolves from the merged linked sets (it replaces `${{project.KEY}}`).",
          },
          {
            id: "**Scope token API per environment set**: `set/env`, `set/*` atau `*/env`, misalnya token CI yang hanya boleh membaca `staging`.",
            en: "**API token scopes per set environment**: `set/env`, `set/*` or `*/env`, for example a CI token that may only read `staging`.",
          },
          {
            id: "**`aoox env links`, `env link` dan `env unlink`** mengatur daftar set yang dipakai sebuah aplikasi atau stack dari terminal.",
            en: "**`aoox env links`, `env link` and `env unlink`** manage the sets an application or stack uses from the terminal.",
          },
          {
            id: "**Dialog Create token** untuk token API, dengan satu baris petunjuk per bidang dan konfirmasi saat mencabut token.",
            en: "**A Create token dialog** for API tokens, with a one-line hint per field and a confirmation when revoking.",
          },
        ],
      },
      {
        kind: "changed",
        items: [
          {
            id: "**Perubahan yang merusak: environment project digantikan variable set.** Upgrade mengubah environment yang berisi variabel menjadi satu set per project dan menjaga tautan, riwayat, dan flag rahasia; `${{project.KEY}}` ditulis ulang menjadi `${{vars.KEY}}`; scope token `environments` menjadi `variableScopes`. Backup dulu, perbarui API, dashboard, dan CLI bersamaan, lalu periksa tautan.",
            en: "**Breaking: project environments are replaced by variable sets.** The upgrade turns environments that have variables into one set per project and keeps links, history and secret flags; `${{project.KEY}}` is rewritten to `${{vars.KEY}}`; the token `environments` scope becomes `variableScopes`. Back up first, update the API, dashboard and CLI together, then review the links.",
          },
          {
            id: "**Environment terlindungi hanya untuk owner dan admin instance** (sebelumnya admin project juga bisa).",
            en: "**Protected environments are for instance owners and admins only** (a project admin could before).",
          },
          {
            id: "**`aoox env` dan `aoox run` bekerja pada set**: pilih dengan `--set` dan `--env`; `aoox run` memakai set yang ditautkan berurutan lalu env aplikasi, seperti saat deploy. Perbarui CLI bersama panel.",
            en: "**`aoox env` and `aoox run` work on sets**: choose with `--set` and `--env`; `aoox run` uses the linked sets in order and then the application's own env, as at deploy time. Update the CLI together with the panel.",
          },
          {
            id: "**Disk Docker pindah ke halaman Docker** sebagai strip ringkas dengan Details dan Clean now; halaman Infrastructure terpisah dihapus.",
            en: "**Docker disk moved into the Docker page** as a compact strip with Details and Clean now; the separate Infrastructure page is gone.",
          },
          {
            id: "**Halaman backup instance, kartu update, dan kartu panel domain** dirapikan, dan ikon stepper deploy kini sejajar.",
            en: "**The instance backup page, update card and panel domain card** were tidied up, and the deploy stepper icons now line up.",
          },
        ],
      },
    ],
  },
  {
    version: "0.1.0-alpha.9",
    date: "2026-10-13",
    channel: "alpha",
    groups: [
      {
        kind: "added",
        items: [
          {
            id: "**Environment project (development, staging, production)**: setiap project punya environment dengan variabel terenkripsi; aplikasi dan stack ditautkan ke satu environment dan `${{project.KEY}}` diambil darinya. `production` dilindungi: hanya admin project yang bisa menampilkan, mengubah, atau menautkan ke sana.",
            en: "**Project environments (development, staging, production)**: every project has environments with encrypted variables; applications and stacks are linked to one and `${{project.KEY}}` resolves from it. `production` is protected: only project admins can reveal, edit or link to it.",
          },
          {
            id: "**Riwayat, restore, bandingkan, dan promosikan variabel**: tiap perubahan environment tersimpan sebagai versi (siapa, kapan, nama variabel yang berubah) dan bisa dipulihkan; dua environment bisa dibandingkan per variabel dan variabel bisa disalin dari satu ke yang lain.",
            en: "**History, restore, compare and promote for variables**: every change to an environment is stored as a version (who, when, which names changed) and can be restored; two environments can be compared variable by variable and variables copied from one into another.",
          },
          {
            id: "**Tanda Rahasia per variabel**: variabel rahasia selalu disamarkan di log deployment, output job, dan notifikasi; nama seperti password, token, atau key otomatis ditandai.",
            en: "**A Secret switch per variable**: secret variables are always masked in deployment logs, job output and notifications; names such as password, token or key are marked automatically.",
          },
          {
            id: "**`aoox env` dan `aoox run`**: `list`, `pull`, `push`, `set`, `unset`, `history`, `diff`, dan `promote` dari terminal, plus `aoox run -- <perintah>` yang menjalankan perintah dengan variabel sebuah environment tanpa menulisnya ke disk.",
            en: "**`aoox env` and `aoox run`**: `list`, `pull`, `push`, `set`, `unset`, `history`, `diff` and `promote` from the terminal, plus `aoox run -- <command>` to start a command with an environment's variables without writing them to disk.",
          },
          {
            id: "**API token bisa dibatasi ke environment tertentu**: misalnya token CI yang hanya boleh membaca `development`.",
            en: "**API tokens can be limited to certain environments**: for example a CI token that may only read `development`.",
          },
          {
            id: "**Peringatan port container**: bila image mendeklarasikan port `EXPOSE` tetapi Container port bukan salah satunya, log deployment dan tab Pengaturan serta Domain memperingatkan (sumber umum \"Bad Gateway\"), dengan tombol sekali klik untuk memakai port yang benar.",
            en: "**Container port warning**: when an image declares `EXPOSE` ports and the Container port is none of them, the deployment log and the Settings and Domains tabs warn about it (a common cause of \"Bad Gateway\"), with a one-click button to use the right port.",
          },
          {
            id: "**`aoox registry build --push`**: build dan push image dalam satu langkah.",
            en: "**`aoox registry build --push`**: build and push an image in one step.",
          },
        ],
      },
      {
        kind: "changed",
        items: [
          {
            id: "**Env bersama project pindah ke `production`**: upgrade menyalin env bersama lama ke environment `production` dan menautkan semua aplikasi dan stack ke sana, jadi deploy berjalan seperti sebelumnya. Aplikasi atau stack baru yang dibuat non-admin dimulai di `development`.",
            en: "**The project's shared env moved into `production`**: the upgrade copies the old shared env into the `production` environment and links every application and stack to it, so deploys behave as before. A new application or stack created by a non-admin starts in `development`.",
          },
          {
            id: "**Ekspor project tidak lagi selalu menyertakan env bersama**: variabel environment hanya ikut diekspor dengan database passwords (khusus owner).",
            en: "**Project export no longer always includes the shared env**: environment variables are only exported together with database passwords (owner only).",
          },
          {
            id: "**Layar update lebih jelas**: overlay penuh layar dengan langkah dan timer saat panel diperbarui, dan tidak lagi macet setelah \"Apply update\".",
            en: "**A clearer update screen**: a full-screen overlay with steps and a timer while the panel updates, and it no longer hangs after \"Apply update\".",
          },
          {
            id: "Halaman 404 situs ini kini memakai ilustrasi yang sama dengan panel.",
            en: "The site's 404 page now uses the same illustration as the panel.",
          },
        ],
      },
      {
        kind: "fixed",
        items: [
          {
            id: "**Mengubah Container port aplikasi yang berjalan kini langsung berlaku**: sebelumnya hanya tersimpan sehingga proxy tetap ke port lama (\"Bad Gateway\") sampai deploy berikutnya; aplikasi yang dihentikan memakai port baru saat dinyalakan.",
            en: "**Changing the Container port of a running application now takes effect**: it used to be saved only, so the proxy kept the old port (\"Bad Gateway\") until the next deploy; a stopped application uses the new port when started.",
          },
          {
            id: "**Impor project berisi stack compose tidak lagi gagal dengan 500**, dan pesan error CLI memakai tanda ❌ yang tampil benar di Windows Terminal.",
            en: "**Importing a project that contains a compose stack no longer fails with a 500**, and CLI error lines use a ❌ that renders correctly in Windows Terminal.",
          },
        ],
      },
    ],
  },
  {
    version: "0.1.0-alpha.8",
    date: "2026-10-12",
    channel: "alpha",
    groups: [
      {
        kind: "added",
        items: [
          {
            id: "**Ganti nama dan email akun**: di Pengaturan, Akun, tombol Edit profil mengubah nama dan email Anda; password saat ini hanya diminta saat email berubah. Owner juga bisa mengubah nama dan email anggota lain dari tab Tim.",
            en: "**Change your name and email**: in Settings, Account, Edit profile changes your name and email; your current password is only asked for when the email changes. Owners can also edit other members' names and emails from the Team tab.",
          },
          {
            id: "**`aoox registry build` dan `aoox registry push`**: bangun image dari `./Dockerfile` dengan nama dan versi, lalu kirim ke registry lokal aoox dengan satu perintah. Versi yang sudah ada di registry ditolak dengan pesan yang jelas.",
            en: "**`aoox registry build` and `aoox registry push`**: build an image from `./Dockerfile` with a name and version, then send it to aoox's local registry with one command. A version that already exists in the registry is refused with a clear message.",
          },
          {
            id: "**`aoox` tanpa argumen menunjukkan koneksi**: alamat dashboard, API, dan registry yang sedang dipakai CLI, plus peringatan satu baris saat versi CLI lebih lama dari panel.",
            en: "**Plain `aoox` shows the connection**: the dashboard, API and registry the CLI is using, plus a one-line warning when the CLI is older than the panel.",
          },
        ],
      },
      {
        kind: "changed",
        items: [
          {
            id: "**Perubahan besar di CLI: `aoox update` kini memperbarui CLI itu sendiri.** Pembaruan panel (aoox-api dan aoox-web) pindah ke `aoox update panel`.",
            en: "**Breaking CLI change: `aoox update` now updates the CLI itself.** The panel update (aoox-api and aoox-web) moved to `aoox update panel`.",
          },
          {
            id: "**`aoox login` cukup dengan alamat dashboard**: CLI menemukan alamat API sendiri, dan pesan error koneksi kini menjelaskan apa yang salah. Dialog token API baru menampilkan perintah login yang siap disalin.",
            en: "**`aoox login` only needs the dashboard address**: the CLI finds the API address itself, and connection errors now say what is wrong. The new API token dialog shows a copy-ready login command.",
          },
          {
            id: "**Halaman aplikasi, database, compose, dan proyek ditata ulang**: kartu header dengan status dan tombol utama, judul bagian di tiap tab, daftar berupa tabel dengan tombol \"+ Tambah\" yang membuka dialog, dan tombol hapus pindah ke kartu Zona berbahaya.",
            en: "**Redesigned application, database, compose and project pages**: a header card with the status and main actions, section headings on each tab, lists shown as tables with a \"+ Add\" button that opens a dialog, and delete moved to a Danger zone card.",
          },
          {
            id: "**Integrasi punya grup sendiri di sidebar**: kredensial Git, Notifikasi, Tujuan backup, Secret manager, Penyedia DNS, dan Sertifikat SSL kini satu halaman masing-masing.",
            en: "**Integrations have their own sidebar group**: Git credentials, Notifications, Backup destinations, Secret manager, DNS providers and SSL certificates now have a page each.",
          },
          {
            id: "**Tampilan lebih seragam**: semua tab memakai ikon dan garis bawah, menu pilihan terbuka di bawah kolomnya, teks terminal lebih proporsional, dan menu SSH terminal di Infrastruktur kini bernama Akses terminal.",
            en: "**A more consistent look**: every tab strip uses icons and an underline, select menus open below their field, terminal text is in proportion, and the terminal SSH menu under Infrastructure is now called Terminal access.",
          },
          {
            id: "**Membuka alamat API langsung** kini menampilkan JSON berisi nama dan versi API yang berjalan, bukan teks \"Hello World!\".",
            en: "**Opening the API address directly** now shows JSON with the API name and running version instead of \"Hello World!\".",
          },
        ],
      },
      {
        kind: "fixed",
        items: [
          {
            id: "Logo template berwarna tidak lagi terbalik warnanya di mode gelap; hanya logo hitam yang dibalik.",
            en: "Coloured template logos are no longer inverted in dark mode; only black logos are.",
          },
        ],
      },
    ],
  },
  {
    version: "0.1.0-alpha.7",
    date: "2026-10-12",
    channel: "alpha",
    groups: [
      {
        kind: "added",
        items: [
          {
            id: "**Dashboard dua bahasa**: seluruh panel kini berbahasa Inggris dengan terjemahan Bahasa Indonesia. Ganti bahasa dari menu pengguna di sidebar; pilihan diingat di browser, dan notifikasi di kotak masuk ikut bahasa yang aktif. Dokumentasi dan situs ini juga English-first, dengan terjemahan Indonesia di `/id`.",
            en: "**A two-language dashboard**: the whole panel is now in English with an Indonesian translation. Switch language from the user menu in the sidebar; the choice is remembered in the browser, and inbox notifications follow the active language. This site and the documentation are English-first too, with the Indonesian translation under `/id`.",
          },
          {
            id: "**Integrasi Cloudflare DNS**: hubungkan token API Cloudflare di Pengaturan, Integrasi, lalu aoox membuatkan record A/AAAA untuk domain aplikasi, dengan opsi proxied (awan oranye). Proxy juga bisa memakai ACME DNS-01 untuk **sertifikat wildcard**, termasuk satu wildcard untuk preview pull request. Token disimpan terenkripsi dan tidak pernah ditampilkan lagi.",
            en: "**Cloudflare DNS integration**: connect a Cloudflare API token in Settings, Integrations, and aoox creates the A/AAAA record for an application domain, with a proxied (orange cloud) option. The proxy can also use ACME DNS-01 for **wildcard certificates**, including one wildcard for pull request previews. The token is stored encrypted and never shown again.",
          },
          {
            id: "**Peringatan ambang sumber daya**: aturan CPU dan memori opsional per aplikasi dan per database, dengan ambang dan durasi sendiri. Notifikasi dikirim saat terlampaui, diingatkan berkala, dan dikirim lagi saat kembali normal.",
            en: "**Resource threshold alerts**: optional CPU and memory rules per application and per database, each with its own threshold and duration. A notification is sent when it is exceeded, repeated as a reminder, and sent again when it is back to normal.",
          },
          {
            id: "**Mode perawatan per aplikasi**: satu saklar menampilkan halaman \"sedang dalam perawatan\" (HTTP 503) di semua domain aplikasi, dengan pesan yang bisa Anda tulis, sementara container tetap berjalan.",
            en: "**Per-application maintenance mode**: one switch shows an \"under maintenance\" page (HTTP 503) on every domain of the application, with a message you can write, while the container keeps running.",
          },
          {
            id: "**Halaman Docker** di sidebar: lihat container, image, volume, dan jaringan di host atau server remote, lihat log, serta start/stop/restart/hapus container yang bukan milik aoox. Resource milik aoox dilindungi dari tindakan di sini.",
            en: "**A Docker page** in the sidebar: browse containers, images, volumes and networks of the host or a remote server, read logs, and start/stop/restart/remove containers aoox does not own. aoox's own resources are protected from actions here.",
          },
          {
            id: "**Editor konfigurasi Traefik dinamis** (Infrastruktur, Reverse proxy) dengan preset (basic auth, header keamanan, rate limit, IP allowlist, redirect www) dan **middleware per domain**. Berkas yang ditolak Traefik dikembalikan otomatis ke versi sebelumnya.",
            en: "**A dynamic Traefik configuration editor** (Infrastructure, Reverse proxy) with presets (basic auth, security headers, rate limit, IP allowlist, www redirect) and **per-domain middlewares**. A file Traefik rejects is automatically restored to the previous version.",
          },
          {
            id: "**Terminal lebih mudah disiapkan**: tombol \"Authorize automatically\" memasang kunci SSH terminal di host dalam satu klik, dan `aoox install` kini menyiapkan kunci itu sendiri serta memakai pengguna `sudo` sebagai user SSH default.",
            en: "**An easier terminal setup**: an \"Authorize automatically\" button installs the terminal's SSH key on the host in one click, and `aoox install` now prepares that key itself and defaults the SSH user to the `sudo` user.",
          },
          {
            id: "**Progres deploy, kotak masuk notifikasi, dan daftar langkah awal**: stepper deploy dengan durasi tiap langkah, lonceng notifikasi dengan penanda belum dibaca, dan checklist untuk owner baru. **Command palette** (Ctrl+K) melompat ke halaman, project, dan resource.",
            en: "**Deploy progress, a notification inbox and a getting-started checklist**: a deploy stepper with per-step durations, a notification bell with an unread badge, and a checklist for a new owner. A **command palette** (Ctrl+K) jumps to pages, projects and resources.",
          },
          {
            id: "Dokumentasi baru untuk Cloudflare DNS, konfigurasi proxy, halaman Docker, peringatan sumber daya, dan mode perawatan, dalam bahasa Inggris dan Indonesia.",
            en: "New documentation for Cloudflare DNS, proxy configuration, the Docker page, resource alerts and maintenance mode, in English and Indonesian.",
          },
        ],
      },
      {
        kind: "changed",
        items: [
          {
            id: "**Viewer project hanya melihat**: halaman project (domain, deploy, mount, backup volume, job, webhook, stack) tidak lagi menampilkan tombol yang pasti ditolak API dengan 403.",
            en: "**Project viewers get read-only pages**: project pages (domains, deploy, mounts, volume backups, jobs, webhooks, stacks) no longer show controls that the API would refuse with 403.",
          },
          {
            id: "**Tampilan lebih rapi**: viewer log bersama dengan warna ANSI dan pencarian, grafik metrik halus dengan tooltip, status berupa titik berwarna, status dan tombol di bawah tab pada halaman aplikasi dan database, serta menu pengguna di dasar sidebar.",
            en: "**A tidier look**: a shared log viewer with ANSI colours and search, smooth metric charts with tooltips, status shown as a coloured dot, a status line under the tabs on application and database pages, and the user menu at the foot of the sidebar.",
          },
          {
            id: "Memindahkan aplikasi ke server lain kini ikut membawa sertifikat SSL kustomnya dan membersihkan middleware yang tidak ada di proxy tujuan. Pesan error autentikasi SSH terminal menyebut akun yang harus dipakai.",
            en: "Moving an application to another server now carries its custom SSL certificates along and drops middlewares that do not exist on the destination proxy. The terminal's SSH authentication error now names the account to use.",
          },
        ],
      },
      {
        kind: "fixed",
        items: [
          {
            id: "Menyimpan pengaturan di Infrastruktur, Environment tidak lagi menampilkan \"Cannot reach the server\" padahal perubahan berhasil diterapkan.",
            en: "Saving settings in Infrastructure, Environment no longer shows \"Cannot reach the server\" when the change was applied.",
          },
          {
            id: "Petunjuk environment stack compose kembali menampilkan daftar referensi database, dan error koneksi log menampilkan kalimat, bukan kunci mentah.",
            en: "The compose stack environment hint shows its database reference list again, and the log connection error shows a sentence instead of a raw key.",
          },
        ],
      },
    ],
  },
  {
    version: "0.1.0-alpha.6",
    date: "2026-10-05",
    channel: "alpha",
    groups: [
      {
        kind: "added",
        items: [
          {
            id: "**Sertifikat SSL kustom** untuk domain aplikasi: unggah sertifikat sendiri (CA perusahaan, wildcard beli, Cloudflare Origin CA) beserta kunci privatnya di Pengaturan, Integrasi, lalu pilih per domain di tab Domain sebagai ganti Let's Encrypt. Kunci disimpan terenkripsi dan tidak pernah ditampilkan lagi, pembaruan tidak perlu restart, dan sertifikat yang hampir atau sudah kedaluwarsa memicu notifikasi.",
            en: "**Custom SSL certificates** for application domains: upload your own certificate (company CA, purchased wildcard, Cloudflare Origin CA) with its private key in Settings, Integrations, then pick it per domain on the Domain tab instead of Let's Encrypt. The key is stored encrypted and never shown again, renewing needs no restart, and a certificate that is close to or past its expiry triggers a notification.",
          },
          {
            id: "**Admin UI database** sekali klik: pasang Adminer, phpMyAdmin, pgAdmin, Mongo Express, Redis Commander, atau DbGate di samping database terkelola, dalam container sendiri dengan akses lewat domain dan/atau IP & port.",
            en: "**Database Admin UI** in one click: install Adminer, phpMyAdmin, pgAdmin, Mongo Express, Redis Commander or DbGate next to a managed database, in its own container reachable through a domain and/or an IP and port.",
          },
          {
            id: "Kartu **Aktivitas terakhir** di dashboard (owner/admin) menampilkan 10 entri audit log terbaru dengan teks aksi yang mudah dibaca, dan setiap rute yang dicatat API kini punya teks tersendiri.",
            en: "A **Recent activity** card on the dashboard (owner/admin) shows the 10 latest audit-log entries with readable action texts, and every route the API records now has its own text.",
          },
          {
            id: "**Template Excalidraw** (template satu-klik ke-15): papan tulis open source sebagai klien statis tanpa database, dengan image yang dikunci pada digest.",
            en: "**Excalidraw template** (the 15th one-click template): the open source whiteboard as a static client without a database, with the image pinned by digest.",
          },
          {
            id: "Dokumentasi baru untuk sertifikat SSL kustom dan Admin UI database, serta pembaruan halaman template, dashboard, dan mount, dalam bahasa Indonesia dan Inggris.",
            en: "New documentation for custom SSL certificates and the database Admin UI, plus updates to the template, dashboard and mount pages, in Indonesian and English.",
          },
        ],
      },
      {
        kind: "changed",
        items: [
          {
            id: "**Ukuran teks seragam** di seluruh panel: teks biasa 12 px, judul kartu 13 px, dan field tetap 16 px di layar sentuh agar iOS tidak memperbesar halaman. Logo sidebar kini memenuhi kotaknya.",
            en: "**One text scale** across the panel: normal text is 12 px, card titles 13 px, and fields stay 16 px on touch screens so iOS does not zoom the page. The sidebar logo now fills its square.",
          },
          {
            id: "Semua konfirmasi hapus memakai **satu dialog** yang sama (bukan lagi pop-up browser), dan melepas mount menawarkan dua pilihan jelas: lepas saja, atau lepas dan hapus volume.",
            en: "Every delete confirmation uses **one shared dialog** (no more browser pop-ups), and detaching a mount offers two clear choices: detach only, or detach and delete the volume.",
          },
          {
            id: "Tab Pengaturan, Domain, Webhook, dan Environment kini selebar konten; form Pengaturan menjadi dua kolom di layar lebar. Tambah dan hapus database tambahan pindah ke tab Ringkasan.",
            en: "The Settings, Domain, Webhook and Environment tabs are now full width, and the settings form uses two columns on wide screens. Adding and dropping extra databases moved to the Overview tab.",
          },
        ],
      },
      {
        kind: "fixed",
        items: [
          {
            id: "Mengubah pengaturan aplikasi saat deployment berjalan tidak lagi dibatalkan diam-diam ketika deployment selesai, dan menghapus aplikasi kini ikut menghapus container preview pull request-nya.",
            en: "Changing application settings while a deployment runs is no longer silently reverted when it finishes, and deleting an application now also removes its pull request preview containers.",
          },
          {
            id: "Membuat database dengan port host yang sudah dipakai kini ditolak di awal dengan pesan jelas, bukan berakhir `error`.",
            en: "Creating a database with a host port that is already in use is now rejected up front with a clear message instead of ending in `error`.",
          },
          {
            id: "Mengganti sertifikat kustom tidak lagi memunculkan galat sementara \"private key does not match\" di proxy.",
            en: "Replacing a custom certificate no longer causes a transient \"private key does not match\" error in the proxy.",
          },
        ],
      },
    ],
  },
  {
    version: "0.1.0-alpha.5",
    date: "2026-10-02",
    channel: "alpha",
    groups: [
      {
        kind: "added",
        items: [
          {
            id: "**Root directory untuk monorepo**: aplikasi bisa membangun satu subfolder repo (mis. `apps/web`) untuk Dockerfile, Nixpacks, Railpack, dan situs statis, termasuk preview pull request. Path Dockerfile dan folder output dihitung dari folder itu, dan folder yang salah menggagalkan deployment dengan pesan jelas tanpa menyentuh container yang berjalan.",
            en: "**Root directory for monorepos**: an application can build one subfolder of its repo (e.g. `apps/web`) for Dockerfile, Nixpacks, Railpack and static sites, pull request previews included. The Dockerfile path and output folder are relative to that folder, and a wrong folder fails the deployment with a clear message without touching the running container.",
          },
          {
            id: "Opsi webhook **deploy hanya bila folder berubah**: push yang hanya menyentuh folder lain dijawab `ignored`. Bila aoox tidak bisa memastikan (tanpa daftar file, merge commit, 20 commit atau lebih, force push), deploy tetap berjalan.",
            en: "A webhook option to **deploy only when the folder changed**: a push that only touches other folders is answered `ignored`. When aoox cannot tell (no file lists, merge commits, 20 or more commits, force pushes), it deploys anyway.",
          },
          {
            id: "**Monitor HTTP per aplikasi** (tab Monitor): pemeriksaan path dengan interval dan batas kegagalan, uptime 24 jam/7 hari, latensi rata-rata dan p95, grafik 24 jam, riwayat insiden, dan notifikasi saat down dan pulih. Host selalu diturunkan dari aplikasi, bukan dari input pengguna.",
            en: "**Per-application HTTP monitor** (Monitor tab): a path check with an interval and failure threshold, 24 h/7 d uptime, average and p95 latency, a 24 h chart, incident history, and notifications when it goes down and recovers. The host is always derived from the application, never from user input.",
          },
          {
            id: "**Pemantauan server remote**: metrik CPU, memori, dan jaringan aplikasi di server remote (live dan riwayat), notifikasi saat container mati, status terjangkau/tidak terjangkau di daftar server, dan notifikasi saat server tidak terjangkau serta saat pulih.",
            en: "**Remote server monitoring**: CPU, memory and network metrics for applications on remote servers (live and history), a notification when a container dies, a reachable/unreachable status in the server list, and notifications when a server becomes unreachable and when it recovers.",
          },
          {
            id: "**Template satu-klik bertambah dari 6 menjadi 14**: Vaultwarden, Umami, Grafana, Metabase, Directus, Mattermost, Nextcloud, dan Odoo Community (edisi Community, LGPLv3). Semua memakai tag image yang dikunci, health check, dan password yang dibuat otomatis.",
            en: "**One-click templates grow from 6 to 14**: Vaultwarden, Umami, Grafana, Metabase, Directus, Mattermost, Nextcloud, and Odoo Community (Community edition, LGPLv3). All use pinned image tags, health checks and generated passwords.",
          },
          {
            id: "Kartu aplikasi, stack, dan database di halaman project menampilkan **alamat untuk membukanya** (domain atau `host:port`), dan aplikasi menampilkan root directory-nya di header.",
            en: "Application, stack and database cards on the project page show **where to open them** (domain or `host:port`), and applications show their root directory in the header.",
          },
          {
            id: "**Sumber secret eksternal (Infisical)** untuk env aplikasi: daftarkan koneksi sekali di Pengaturan, Integrasi, lalu pilih project, environment, dan path di aplikasi. Secret disuntikkan saat container dibuat, semuanya (sync) atau lewat referensi `${{secret.KEY}}`. Tidak disimpan di aoox, nilainya disensor dari log, dan preview pull request tidak ikut memakainya.",
            en: "**External secret source (Infisical)** for application env: register a connection once in Settings, Integrations, then pick the project, environment and path on the application. Secrets are injected when the container is created, either all of them (sync) or through `${{secret.KEY}}` references. Nothing is stored in aoox, values are masked in logs, and pull request previews do not use it.",
          },
          {
            id: "Halaman aplikasi punya **tab Environment** tersendiri, berisi editor env dan sumber secret.",
            en: "The application page has its own **Environment tab** with the env editor and the secret source.",
          },
        ],
      },
      {
        kind: "changed",
        items: [
          {
            id: "**Radius sedang** di seluruh panel dan situs, ikon menggantikan panah `→` di teks, kartu katalog template satu tinggi, dan dialog Buat tabel kini rata dengan kolomnya. Field dan tombol dalam satu baris memiliki tinggi yang sama.",
            en: "**Medium border radius** across the panel and the site, icons replace the `→` arrows in text, template catalog cards share one height, and the Create table dialog now lines up with its columns. Fields and buttons on one row have the same height.",
          },
          {
            id: "Header halaman aplikasi, database, compose, dan project tidak lagi meluap di layar ponsel, dan deretan tab bisa digeser bila lebih lebar dari layar.",
            en: "The headers of the application, database, compose and project pages no longer overflow on a phone, and tab strips scroll when wider than the screen.",
          },
          {
            id: "Metadata proyek dan tautan antar situs (aoox.dev, GitHub, npm, Docker Hub) dirapikan agar mudah ditemukan; tidak ada perubahan perilaku.",
            en: "Project metadata and links between the site, GitHub, npm and Docker Hub were tidied up for discoverability; no behavior change.",
          },
          {
            id: "Form **Aplikasi baru** dan Pengaturan kini berbentuk kartu per topik (Sumber, Build, Jaringan, dan seterusnya), jadi lebih mudah dipindai.",
            en: "The **New application** form and Settings are now split into cards per topic (Source, Build, Network and so on), so they are easier to scan.",
          },
        ],
      },
      {
        kind: "fixed",
        items: [
          {
            id: "`docker-compose.dist.yml` kini meneruskan `API_IMAGE`, `WEB_IMAGE`, `WEBHOOK_VERIFY_GITHUB_IP`, dan `PREVIEW_DOMAIN` ke container api. Instalasi lama menerimanya lewat `aoox reinstall`, bukan `aoox update`.",
            en: "`docker-compose.dist.yml` now forwards `API_IMAGE`, `WEB_IMAGE`, `WEBHOOK_VERIFY_GITHUB_IP` and `PREVIEW_DOMAIN` to the api container. Existing installs get them through `aoox reinstall`, not `aoox update`.",
          },
          {
            id: "`/favicon.ico` tidak lagi 404 di panel dan situs, dan favicon kini memenuhi seluruh kanvas agar tampil benar saat dipotong bulat oleh mesin pencari.",
            en: "`/favicon.ico` no longer returns 404 on the panel and the site, and the favicon fills the whole canvas so it looks right when search engines crop it to a circle.",
          },
        ],
      },
    ],
  },
  {
    version: "0.1.0-alpha.4",
    date: "2026-09-29",
    channel: "alpha",
    groups: [
      {
        kind: "added",
        items: [
          {
            id: "Tombol **Update tersedia** di bagian bawah sidebar (khusus owner): server memeriksa versi aoox terbaru di Docker Hub secara berkala dan tombolnya membuka halaman Update aoox. Tidak muncul untuk instalasi dengan tag yang dikunci, dan diam saja tanpa akses internet.",
            en: "An **Update available** button at the bottom of the sidebar (owner only): the server periodically checks Docker Hub for the newest aoox version and the button opens the Update aoox page. It stays hidden for installs pinned to a tag, and stays silent without internet access.",
          },
          {
            id: "**`aoox reinstall`** untuk memperbaiki atau menyegarkan instalasi yang sudah ada tanpa kehilangan data, dan **installer CLI tanpa Node.js** (`curl -fsSL https://aoox.dev/install-cli.sh | sh`) untuk Linux dan macOS.",
            en: "**`aoox reinstall`** to repair or refresh an existing install without losing data, and a **Node.js-free CLI installer** (`curl -fsSL https://aoox.dev/install-cli.sh | sh`) for Linux and macOS.",
          },
          {
            id: "**Bar progres navigasi** di bagian atas layar dan kerangka (skeleton) halaman saat berpindah halaman, jadi sidebar dan navbar tidak ikut berkedip.",
            en: "A **navigation progress bar** at the top of the screen and page skeletons while switching pages, so the sidebar and navbar stay put.",
          },
          {
            id: "Situs ini punya halaman **Changelog** (ID dan EN) dan SEO yang lengkap: sitemap, canonical, hreflang, Open Graph, dan `<html lang>` yang benar per bahasa.",
            en: "This site now has a **Changelog** page (ID and EN) and complete SEO: sitemap, canonical, hreflang, Open Graph, and the correct `<html lang>` per language.",
          },
        ],
      },
      {
        kind: "changed",
        items: [
          {
            id: "Header sidebar memakai logo aoox yang sama dengan favicon dan menampilkan **versi aoox yang sedang berjalan** (mis. `v0.1.0-alpha.4`) sebagai pengganti teks statis.",
            en: "The sidebar header uses the same aoox logo as the favicon and shows the **running aoox version** (e.g. `v0.1.0-alpha.4`) instead of static text.",
          },
          {
            id: "Situs statis: form pembuatan mengisi Port container 80, dan nginx menampilkan `404.html` milik repo untuk path yang tidak ada.",
            en: "Static sites: the create form pre-fills Container port 80, and nginx serves the repo's own `404.html` for missing paths.",
          },
        ],
      },
      {
        kind: "fixed",
        items: [
          {
            id: "Mengubah **Port host** pada aplikasi yang sedang berjalan sebelumnya tidak berpengaruh sampai deploy berikutnya; kini langsung diterapkan (container dibuat ulang tanpa build), dan bila gagal port lama dipulihkan.",
            en: "Changing an application's **host port** while it runs used to do nothing until the next deploy; it is now applied right away (container recreated without a build), and the previous port is restored if that fails.",
          },
          {
            id: "Terminal gagal dengan `TERMINAL_SSH_USER is not set` pada instalasi lama — kini memakai `root` sebagai default, dan kegagalan koneksi menampilkan tautan ke pengaturan yang relevan.",
            en: "The Terminal failed with `TERMINAL_SSH_USER is not set` on older installs — it now defaults to `root`, and connection failures link to the relevant settings.",
          },
          {
            id: "Tombol **Terapkan update** kini meminta konfirmasi, menampilkan progres selama panel restart, dan memuat ulang halaman sendiri — tanpa error merah yang menyesatkan.",
            en: "The **Apply update** button now asks for confirmation, shows progress while the panel restarts, and reloads the page by itself — without the misleading red error.",
          },
        ],
      },
    ],
  },
  {
    version: "0.1.0-alpha.3",
    date: "2026-09-28",
    channel: "alpha",
    groups: [
      {
        kind: "added",
        items: [
          {
            id: "**Console** interaktif untuk aplikasi: shell `docker exec -it` ke container aplikasi langsung dari dashboard (juga untuk task Swarm dan server remote).",
            en: "Interactive **Console** for applications: a `docker exec -it` shell into the app's container straight from the dashboard (also for Swarm tasks and remote servers).",
          },
          {
            id: "Engine database baru **Valkey** dan **MongoDB**, plus varian PostgreSQL (pgvector, PostGIS, TimescaleDB) — lengkap dengan backup, restore, dan data browser.",
            en: "New database engines **Valkey** and **MongoDB**, plus PostgreSQL variants (pgvector, PostGIS, TimescaleDB) — with backup, restore, and the data browser.",
          },
          {
            id: "Notifikasi **error aplikasi** yang dideteksi dari log (opt-in), dengan switch \"Abaikan error di log\" per aplikasi.",
            en: "**Application error** notifications detected from logs (opt-in), with a per-app \"ignore error logs\" switch.",
          },
          {
            id: "**Pemakaian resource per project** (CPU, RAM, jaringan) tampil di kartu project.",
            en: "**Resource usage per project** (CPU, RAM, network) on the project cards.",
          },
          {
            id: "**Hapus image** dari registry lokal sampai tuntas, dengan peringatan bila image masih dipakai aplikasi.",
            en: "**Delete image** from the local registry completely, with a warning when an application still uses it.",
          },
          {
            id: "Membuat aplikasi, database, dan stack compose kini di halaman sendiri, bukan dialog.",
            en: "Creating an application, database, or compose stack now happens on its own page instead of a dialog.",
          },
        ],
      },
      {
        kind: "changed",
        items: [
          {
            id: "Tampilan: font **Inter** dan judul dengan letter-spacing rapat di dashboard dan situs ini.",
            en: "Look and feel: the **Inter** font and tightly tracked headings across the dashboard and this site.",
          },
        ],
      },
      {
        kind: "fixed",
        items: [
          {
            id: "Membuat aplikasi dengan build type selain Dockerfile (Nixpacks, Railpack, situs statis) atau sumber image gagal 400 — sudah diperbaiki.",
            en: "Creating an application with a build type other than Dockerfile (Nixpacks, Railpack, static site) or an image source failed with a 400 — fixed.",
          },
          {
            id: "Toggle notifikasi \"DNS domain bermasalah\" akhirnya benar-benar tersimpan.",
            en: "The \"DNS domain issue\" notification toggle now actually saves.",
          },
          {
            id: "Registry lokal gagal (`Invalid URL`) bila `REGISTRY_INTERNAL_URL` di `.env` dikosongkan.",
            en: "The local registry failed (`Invalid URL`) when `REGISTRY_INTERNAL_URL` was left blank in `.env`.",
          },
        ],
      },
    ],
  },
  {
    version: "0.1.0-alpha.2",
    date: "2026-09-27",
    channel: "alpha",
    groups: [
      {
        kind: "added",
        items: [
          {
            id: "Halaman **Environment** (owner): ubah sebagian `.env.dist` panel dari dashboard tanpa SSH.",
            en: "**Environment** page (owner): edit part of the panel's `.env.dist` from the dashboard, no SSH needed.",
          },
          {
            id: "Domain panel dan domain aplikasi kini memasang reverse proxy otomatis bila belum ada, dan menampilkan langkah troubleshooting (DNS, firewall, ACME).",
            en: "Panel and application domains now auto-provision the reverse proxy when it is missing, and show troubleshooting steps (DNS, firewall, ACME).",
          },
          {
            id: "Cek bentrok **port host** saat membuat/mengubah aplikasi — bentrok terdeteksi di awal, bukan gagal diam-diam saat deploy.",
            en: "**Host port** collision check when creating/updating an application — caught up front instead of failing silently at deploy time.",
          },
          {
            id: "Riwayat deployment mencatat pemicunya (manual, webhook, auto-update) beserta commit, dan daftar deploy diperbarui realtime.",
            en: "Deployment history records what triggered it (manual, webhook, auto-update) with the commit, and the list updates in real time.",
          },
          {
            id: "Notifikasi **deploy dimulai** (opt-in) dan badge \"deploy…\" di kartu project.",
            en: "**Deploy started** notification (opt-in) and a \"deploy…\" badge on project cards.",
          },
          {
            id: "Langkah **Akses** (IP & port / Domain / Nanti saja) saat membuat aplikasi, plus pemilih image dari registry.",
            en: "An **Access** step (IP & port / Domain / Later) when creating an application, plus an image picker from the registry.",
          },
          {
            id: "CLI: `aoox install` mengisi `TERMINAL_SSH_USER=root`; `aoox domain set` mencetak langkah troubleshooting.",
            en: "CLI: `aoox install` writes `TERMINAL_SSH_USER=root`; `aoox domain set` prints troubleshooting steps.",
          },
        ],
      },
      {
        kind: "fixed",
        items: [
          {
            id: "Menyimpan Pengaturan aplikasi ditolak (`imageRef must be an…`) untuk aplikasi non-image — diperbaiki.",
            en: "Saving an application's settings was rejected (`imageRef must be an…`) for non-image apps — fixed.",
          },
          {
            id: "URL webhook di dashboard menampilkan `localhost` walau domain API sudah diatur.",
            en: "Webhook URLs in the dashboard showed `localhost` even after the API domain was set.",
          },
          {
            id: "Update panel dan domain panel tidak lagi menghilangkan file compose override yang dibuat dashboard.",
            en: "Panel update and panel domain no longer drop the compose override file the dashboard creates.",
          },
        ],
      },
    ],
  },
  {
    version: "0.1.0-alpha.1",
    date: "2026-09-26",
    channel: "alpha",
    groups: [
      {
        kind: "added",
        items: [
          {
            id: "**Domain panel**: pasang domain kustom (HTTPS otomatis) untuk dashboard dan API dari Settings atau `aoox domain set`.",
            en: "**Panel domain**: put the dashboard and API on a custom domain (automatic HTTPS) from Settings or `aoox domain set`.",
          },
          {
            id: "**Update aoox** dari dashboard atau `aoox update [--apply]`: cek dan terapkan versi baru panel.",
            en: "**Update aoox** from the dashboard or `aoox update [--apply]`: check for and apply a new panel version.",
          },
          {
            id: "Domain kustom untuk registry lokal (`aoox registry domain`) dan opsi penyimpanan S3 untuk isi registry.",
            en: "Custom domain for the local registry (`aoox registry domain`) and an S3 storage option for registry contents.",
          },
          {
            id: "Installer satu baris: `curl -fsSL https://aoox.dev/install.sh | sh`.",
            en: "One-line installer: `curl -fsSL https://aoox.dev/install.sh | sh`.",
          },
          {
            id: "Dokumentasi lengkap dalam bahasa Inggris (`/en/docs/*`) di samping Bahasa Indonesia.",
            en: "The full documentation in English (`/en/docs/*`) next to Indonesian.",
          },
          {
            id: "CI (lint, build, test) di setiap repo pada pull request dan push ke `main`.",
            en: "CI (lint, build, test) in every repo on pull requests and pushes to `main`.",
          },
        ],
      },
      {
        kind: "fixed",
        items: [
          {
            id: "Prefix API token tersimpan 11 karakter, bukan 10 sesuai dokumentasi.",
            en: "API token prefix was stored as 11 characters instead of the documented 10.",
          },
          {
            id: "Salinan compose yang dibundel di CLI tertinggal dari `aoox-api`, sehingga `aoox install` bisa memasang konfigurasi basi.",
            en: "The compose copy bundled in the CLI lagged behind `aoox-api`, so `aoox install` could set up a stale configuration.",
          },
        ],
      },
    ],
  },
  {
    version: "0.1.0-alpha.0",
    date: "2026-09-25",
    channel: "alpha",
    groups: [
      {
        kind: "added",
        items: [
          {
            id: "Rilis publik alpha pertama: PaaS self-hosted (API NestJS + dashboard Next.js + CLI) yang berjalan di atas Docker.",
            en: "First public alpha: a self-hosted PaaS (NestJS API + Next.js dashboard + CLI) running on top of Docker.",
          },
          {
            id: "Deploy dari Git (Dockerfile, Nixpacks, Railpack, situs statis) atau dari image, dengan log realtime, rollback, webhook, dan preview pull request.",
            en: "Deploy from Git (Dockerfile, Nixpacks, Railpack, static site) or from an image, with realtime logs, rollback, webhooks, and pull request previews.",
          },
          {
            id: "Managed database (PostgreSQL, MySQL, MariaDB, Redis) dengan data browser, backup terjadwal, dan tujuan S3.",
            en: "Managed databases (PostgreSQL, MySQL, MariaDB, Redis) with a data browser, scheduled backups, and S3 destinations.",
          },
          {
            id: "Stack Docker Compose, template satu klik (WordPress, Ghost, n8n, Uptime Kuma, MinIO, Gitea), dan jobs terjadwal.",
            en: "Docker Compose stacks, one-click templates (WordPress, Ghost, n8n, Uptime Kuma, MinIO, Gitea), and scheduled jobs.",
          },
          {
            id: "Reverse proxy Traefik dengan HTTPS otomatis, registry Docker sendiri, server remote lewat SSH, dan Docker Swarm.",
            en: "Traefik reverse proxy with automatic HTTPS, a self-hosted Docker registry, remote servers over SSH, and Docker Swarm.",
          },
          {
            id: "Autentikasi JWT, 2FA TOTP, anggota project berperan, API token ber-scope, dan audit log.",
            en: "JWT auth, TOTP two-factor, role-based project members, scoped API tokens, and an audit log.",
          },
          {
            id: "Monitoring dengan riwayat metrik, notifikasi (Telegram, Slack, Discord, email, webhook), pembersihan disk, dan ekspor/impor project.",
            en: "Monitoring with metric history, notifications (Telegram, Slack, Discord, email, webhook), disk cleanup, and project export/import.",
          },
          {
            id: "CLI `aoox` (`login`, `link`, `deploy`, `install`, `whoami`) dan situs dokumentasi ini.",
            en: "The `aoox` CLI (`login`, `link`, `deploy`, `install`, `whoami`) and this documentation site.",
          },
        ],
      },
    ],
  },
]

export const LATEST_RELEASE = RELEASES[0]

export function releaseTagUrl(version: string): string {
  return `${GITHUB_ORG}/aoox-api/releases/tag/v${version}`
}

export function changelogFileUrl(repo: string, version: string): string {
  return `${GITHUB_ORG}/${repo}/blob/v${version}/CHANGELOG.md`
}

export const KIND_LABEL: Record<Lang, Record<ChangeKind, string>> = {
  id: { added: "Baru", changed: "Berubah", fixed: "Diperbaiki" },
  en: { added: "Added", changed: "Changed", fixed: "Fixed" },
}

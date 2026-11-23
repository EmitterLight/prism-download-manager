<p align="center">
  <a href="README.md"><b>English</b></a> · <b>Русский</b>
</p>

<p align="center">
  <img src="assets/brand/png/app-icon-256.png" width="120" alt="Prism">
</p>

<h1 align="center">Prism</h1>

<p align="center">
  <b>Один луч. Много лучей.</b><br>
  Быстрый, красивый менеджер загрузок с открытым исходным кодом для Windows, macOS и Linux.
</p>

<p align="center">
  <a href="https://github.com/FortoGraphy/prism-download-manager/releases/latest"><img alt="Последний релиз" src="https://img.shields.io/endpoint?url=https%3A%2F%2Fprismdl.site%2Frelease.json&style=flat-square&cacheSeconds=300"></a>
  <a href="https://github.com/FortoGraphy/prism-download-manager/releases"><img alt="Число загрузок" src="https://img.shields.io/endpoint?url=https%3A%2F%2Fprismdl.site%2Fdownloads.json&style=flat-square&cacheSeconds=300"></a>
  <a href="https://github.com/FortoGraphy/prism-download-manager/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/endpoint?url=https%3A%2F%2Fprismdl.site%2Ftests.json&style=flat-square&cacheSeconds=300"></a>
  <a href="https://chromewebstore.google.com/detail/prism-download-manager/mmcdeiglkbfbicdjboocmhehodogilfl"><img alt="Chrome Web Store" src="https://img.shields.io/chrome-web-store/v/mmcdeiglkbfbicdjboocmhehodogilfl?style=flat-square&label=Chrome%20Web%20Store&color=4285f4"></a>
  <a href="LICENSE"><img alt="Лицензия MIT" src="https://img.shields.io/badge/license-MIT-2ecc71?style=flat-square"></a>
  <img alt="Платформы" src="https://img.shields.io/badge/Windows%20·%20macOS%20·%20Linux-555?style=flat-square">
</p>

<p align="center">
  <a href="https://github.com/FortoGraphy/prism-download-manager/releases/latest"><b>⬇ Скачать</b></a> ·
  <a href="https://prismdl.site/"><b>Сайт</b></a> ·
  <a href="https://youtu.be/IkZu0XN2lLQ"><b>▶ Смотреть ролик</b></a> ·
  <a href="docs/guide/installation.md">Руководство по установке</a> ·
  <a href="docs/guide/browser-extension.md">Расширение для браузера</a> ·
  <a href="https://ko-fi.com/prismdownloadmanager"><b>☕ Купить мне луч</b></a>
</p>

<p align="center">
  <a href="https://youtu.be/IkZu0XN2lLQ">
    <img src="docs/media/teaser.gif" width="860" alt="Prism в действии: один луч разделяется на множество соединений">
  </a>
</p>

---

Prism разбивает каждую загрузку на **до 32 параллельных соединений**, держит каждое из них занятым
до последнего байта и переживает сбои, спящий режим и случайно вынутый кабель. Нажмите на ссылку
в браузере — и Prism берёт загрузку на себя; наведите курсор на видео и скачайте его как
**MP4 в нужном качестве — или только MP3**.
Всё это — в спокойном интерфейсе «жидкого стекла» с тёмной и светлой темами.

Бесплатно, открытый исходный код, без рекламы, без аккаунтов, без телеметрии.

## ✨ Почему Prism

| | |
|---|---|
| ⚡ **До 15× быстрее** | На серверах, которые ограничивают скорость каждого соединения, движок Prism с множеством соединений быстрее обычной загрузки из браузера до 15 раз ([замеры](#-замеры)). |
| 🔁 **Никогда не начинается заново** | Пауза, закрытая крышка ноутбука, отключение питания — Prism продолжает ровно с того места, где остановился, и проверяет, что файл на сервере не изменился. |
| 🌐 **Живёт в вашем браузере** | Chrome, Edge, Brave, Opera, Vivaldi и Firefox. Загрузки попадают в Prism примерно за четверть секунды. |
| 🎬 **Видео и музыка** | YouTube и [более 1800 сайтов](https://github.com/yt-dlp/yt-dlp/blob/master/supportedsites.md): MP4 вплоть до 8K/HDR или только MP3, с субтитрами, главами и SponsorBlock. |
| 🧲 **Любые протоколы** | HTTP(S), FTP/FTPS, потоки HLS и DASH, BitTorrent и magnet-ссылки. |
| 🤖 **Модели ИИ** | Скачивайте модели с [Hugging Face](https://huggingface.co) по имени, ссылке или поиску. Prism подбирает нужные файлы (одна версия GGUF, веса в одном формате), качает их в несколько соединений и сверяет каждый файл с его SHA-256. Работают также модели с ограниченным доступом, зеркала вроде hf-mirror.com и папки LM Studio. |
| 🗂 **Порядок** | Категории, очереди с расписанием и ограничением скорости, «выключить по завершении», сборщик сайтов, пакетные загрузки, монитор буфера обмена. |
| 🌍 **Ваш язык** | Английский, чешский, немецкий, испанский, французский, итальянский, индонезийский, турецкий, русский, упрощённый китайский и арабский. Prism берёт язык системы, либо выберите нужный в настройках. |
| 🎨 **Красиво** | Дизайн «жидкого стекла», тёмная и светлая темы, шесть акцентных цветов, мини-окно — и быстрая работа с тысячами загрузок. |

<p align="center">
  <img src="docs/screenshots/details-window.png" width="820" alt="Сведения о загрузке Prism: 16 активных соединений, карта файла и график скорости">
</p>

## ⬇ Скачать

Скачайте файл для вашей системы из **[последнего релиза](https://github.com/FortoGraphy/prism-download-manager/releases/latest)**:

| Система | Файл |
|---|---|
| **Windows** 10 / 11 | `Prism_<version>_x64-setup.exe` — рекомендуемый, права администратора не нужны<br>`…_x64_en-US.msi` для всех пользователей · `…-windows-x64-portable.zip` для USB-накопителей |
| **macOS** 11+ Apple Silicon | `Prism_<version>_aarch64.dmg` |
| **macOS** 11+ Intel | `Prism_<version>_x64.dmg` |
| **Ubuntu / Debian / Mint** | `Prism_<version>_amd64.deb` |
| **Fedora / openSUSE** | `Prism-<version>-1.x86_64.rpm` |
| **Любой Linux** | `Prism_<version>_amd64.AppImage` |

> **Первый запуск:** установщики не подписаны сертификатом (сертификаты стоят денег).
> Windows: *Подробнее → Всё равно запустить*. macOS: один раз выполните
> `xattr -dr com.apple.quarantine /Applications/Prism.app`
> (или *Системные настройки → Конфиденциальность и безопасность → Всё равно открыть*).
> Пошагово для каждой системы: **[руководство по установке](docs/guide/installation.md)**.

## 🌐 Расширение для браузера (1 минута)

**[Добавьте Prism из Chrome Web Store](https://chromewebstore.google.com/detail/prism-download-manager/mmcdeiglkbfbicdjboocmhehodogilfl)**
— Chrome, Edge, Brave, Opera, Vivaldi и Helium. Нажмите **Добавить в Chrome**, закрепите значок Prism,
и он покажет **Подключено**. Магазин сам обновляет расширение.

Prism проводит вас через эти же шаги при первом запуске (и в любой момент из
**Настройки → Интеграция с браузером**). Firefox, примечания для Edge/Opera, устранение
неполадок и подробности о конфиденциальности: **[руководство по расширению для браузера](docs/guide/browser-extension.md)**.

## 📸 Скриншоты

| | |
|---|---|
| ![Диалог «Скачать файл»](docs/screenshots/download-file-dialog.png) | ![Видео: MP4 или MP3](docs/screenshots/video-dialog.png) |
| **Нажмите на ссылку** — Prism спросит, куда её сохранить | **Скачать видео** — MP4 + качество, или только MP3 |
| ![Планировщик](docs/screenshots/scheduler.png) | ![Интеграция с браузером](docs/screenshots/settings-browser-integration.png) |
| **Очереди и планировщик** — качать ночью, затем уснуть | **Интеграция с браузером** — состояние и восстановление в один клик |
| ![Загрузка завершена](docs/screenshots/complete-dialog.png) | ![Мини-окно](docs/screenshots/mini-window.png) |
| **Готово** — открыть, показать в папке, проверить | **Мини-окно** — не мешает работать |

## 📊 Замеры

Одни и те же файлы, одна и та же машина, каждый результат подтверждён SHA-256
([методика и полные результаты](docs/benchmarks.md)):

| Сценарий | curl (1 соединение) | aria2c | **Prism** |
|---|---|---|---|
| 1 ГБ с сервера, который ограничивает каждое соединение | 4,0 МБ/с | 61,0 МБ/с | **60,9 МБ/с** |
| 2 ГБ, без ограничений сети | 672 МБ/с | 324 МБ/с | **1029 МБ/с** |
| Сервер разрешает только 4 соединения | 2,0 МБ/с | 8,0 МБ/с | **8,0 МБ/с** (максимум) |
| Сервер, который случайно рвёт соединения | — | ✘ прекратил | **37,7 МБ/с** ✔ |
| Реальный интернет, линия ≈ 200 Мбит/с | 25,9 МБ/с | 25,2 МБ/с | **25,1 МБ/с** (предел линии) |

## 🧠 Как это работает

<p align="center">
  <img src="docs/media/banner.jpg" width="860" alt="Один луч, много лучей">
</p>

* **Динамическое сегментирование.** Когда соединение заканчивает свою часть, оно берёт
  половину самой большой оставшейся части — поэтому каждое соединение остаётся занятым до самого
  конца, и «хвост» разбивается на части вместо ожидания одного медленного сокета.
* **Понимает сервер.** Prism замечает, когда сервер отказывает в дополнительных соединениях,
  работает на том, что сервер разрешает, и запоминает это для каждого хоста.
* **Сразу на диск.** Данные пишутся прямо в итоговый файл (разреженный файл на NTFS,
  предварительное выделение места на Linux) — без медленного шага «сборки» в конце.
* **Защита от сбоев.** Точки сохранения создаются только после того, как данные записаны на диск;
  при возобновлении Prism проверяет размер, ETag и Last-Modified с помощью `If-Range`.
* **Rust + Tauri.** Движок на Rust (tokio, rustls), интерфейс на React в нативной оболочке Tauri 2 —
  лёгкий, быстрый и экономный по памяти.

Подробнее: [ARCHITECTURE.md](ARCHITECTURE.md).

## 🛠 Сборка из исходного кода

```bash
git clone https://github.com/FortoGraphy/prism-download-manager
cd prism-download-manager
npm ci --prefix app && npm ci --prefix extension
npm run build --prefix extension
cd app && npm run tauri:build
```

Требования и особенности платформ: [BUILD.md](BUILD.md) (Windows, Linux) ·
[docs/BUILD_MACOS.md](docs/BUILD_MACOS.md) (macOS).

```text
crates/prism-engine       движок загрузок: сегментированные HTTP/FTP, HLS/DASH, возобновление, ограничитель скорости
crates/prism-core         логика приложения: менеджер, SQLite, очереди, планировщик, сборщик сайтов, IPC с браузером
crates/prism-video        управление yt-dlp / ffmpeg, выбор качества, смешивание потоков
crates/prism-torrent      BitTorrent / magnet
crates/prism-native-host  мост браузер ↔ приложение (native messaging) и регистрация в браузерах
crates/prism-testserver   настраиваемый HTTP-сервер для тестов и замеров
app/                      интерфейс на React + оболочка Tauri 2
extension/                расширение MV3 (Chromium + Firefox)
site/                     prismdl.site
```

## ❓ Частые вопросы

<details><summary><b>Это действительно бесплатно?</b></summary>

Да. Лицензия MIT, без рекламы, без пробной версии, без аккаунта, без телеметрии. Расширение
общается только с приложением на вашем же компьютере.
</details>

<details><summary><b>Windows / macOS говорит, что приложение небезопасно.</b></summary>

Установщики не подписаны платным сертификатом. Весь код открыт, и каждый релиз собирается
GitHub Actions из этого репозитория, с `SHA256SUMS.txt` для проверки вашего файла.
</details>

<details><summary><b>Можно использовать его вместе с IDM или другим менеджером загрузок?</b></summary>

Да, но отключите их расширение для браузера: если два расширения претендуют на одну и ту же
загрузку, надёжно не работает ни одно.
</details>

<details><summary><b>С каких сайтов можно скачивать видео?</b></summary>

С любого сайта, который поддерживает [yt-dlp](https://github.com/yt-dlp/yt-dlp), — Prism сам
устанавливает его и держит в актуальной версии (вместе с ffmpeg). Пожалуйста, скачивайте только
тот контент, который вы имеете право скачивать.
</details>

<details><summary><b>Как скачать модель с Hugging Face?</b></summary>

Нажмите кнопку модели в панели инструментов (или вставьте имя модели вроде `Qwen/Qwen3-8B`, или её
ссылку, в *«Добавить URL»*). Выберите версию, если у модели несколько, и нажмите *«Скачать»*: файлы
попадают в очередь *Hugging Face*. Для моделей с ограниченным доступом или частных моделей добавьте
токен доступа в настройках › Модели ИИ (Prism также использует тот, что сохранил `hf auth login`).
Токен отправляется только Hugging Face и никогда — серверам, с которых приходят файлы.
</details>

<details><summary><b>Работает ли это с браузерами Flatpak/Snap на Linux?</b></summary>

Браузеры во Flatpak не могут общаться с настольными приложениями (ограничение песочницы).
Используйте deb/rpm-версию браузера для полной интеграции.
</details>

## 🤝 Участие в проекте

Сообщения об ошибках, идеи и pull request’ы очень приветствуются — см. [CONTRIBUTING.md](CONTRIBUTING.md).
Если Prism экономит вам время, поставьте **⭐ этому репозиторию — так о нём узнает больше людей.**

<a href="https://star-history.com/#FortoGraphy/prism-download-manager&Date">
  <img src="https://api.star-history.com/svg?repos=FortoGraphy/prism-download-manager&type=Date" width="600" alt="История звёзд">
</a>

## 📄 Лицензия

[MIT](LICENSE) для собственного кода Prism. Встроенные и загружаемые компоненты сохраняют свои
лицензии — см. [THIRD_PARTY.md](THIRD_PARTY.md).

<sub>Prism — независимый проект. Он не связан с Internet Download Manager или Tonec Inc., не одобрен
ими и не является их производным; все названия являются товарными знаками их соответствующих владельцев.</sub>

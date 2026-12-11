Koda SC — исправление нативной MediaSession

Что исправлено в этой версии:
- APK workflow устанавливает @jofr/capacitor-media-session 4.x (совместим с Capacitor 6).
- media-session-bridge.js собирается esbuild в обычный браузерный JS-файл до сборки APK.
- В результате index.html получает window.KodaMediaSession, а Capacitor регистрирует нативный Android-плагин при cap sync.

Как применить:
1. Распакуй архив.
2. На GitHub открой свой репозиторий MD3SCPlayer.
3. Открой .github/workflows/apk.yml и замени его содержимое файлом apk.yml из этого архива.
4. Проверь, что в корне репозитория уже есть index.html и media-session-bridge.js. Не переименовывай их.
5. Сохрани изменения (Commit changes).
6. Открой Actions → Build APK → Run workflow. Дождись зелёной галочки.
7. Открой завершённый запуск → Artifacts → koda-sc-apk и скачай APK. Установи его поверх старой версии либо удали старую и установи новую.

Важно:
- Изменять static.yml для этой правки не требуется.
- В APK должен собираться именно обновлённый workflow; старый APK после замены файлов не меняется сам.
- Это исправляет отсутствие подключения нативного MediaSession-плагина. Обложка в системном интерфейсе и Dynamic Island всё ещё зависят от реализации Android-плагина и HyperOS; гарантировать конкретный вид Dynamic Island нельзя.
- Я не запускал GitHub Actions из твоего аккаунта и не могу проверить APK на твоём телефоне.

Koda SC — исправленная APK-сборка с нативной MediaSession

В этой версии исправлен сам workflow:
- Устанавливается @jofr/capacitor-media-session версии 4 (для Capacitor 6).
- Устанавливается esbuild.
- media-session-bridge.js собирается в обычный браузерный JS-файл в www/media-session-bridge.js.
- Затем выполняется npx cap sync android, чтобы Capacitor зарегистрировал Android-плагин.
- Сборка завершается ошибкой, если нативный MediaSession-плагин не попал в Android-проект.

Как применить:
1. Распакуй архив.
2. На GitHub открой репозиторий MD3SCPlayer.
3. Замени файл .github/workflows/apk.yml содержимым одноимённого файла из архива.
4. Убедись, что в корне репозитория лежат index.html и media-session-bridge.js.
5. Сделай Commit changes.
6. Открой Actions → Build APK → Run workflow.
7. Дождись завершения. Если запуск красный, открой его и пришли последнюю часть лога ошибки.
8. Скачай Artifact koda-sc-apk именно из нового успешного запуска и установи APK.

Важно:
- index.html не менялся: он уже вызывает нативный мост и передаёт название, исполнителя, обложку, состояние и команды управления.
- GitHub Pages и APK — разные сборки. Проверяй именно APK из последнего успешного запуска Build APK.
- Это должно подключить Android MediaSession и foreground playback service плагина. Фактическое отображение обложки и интеграция с HyperOS зависят также от Android/HyperOS; Dynamic Island/Super Island гарантировать нельзя.
- Я не могу проверить поведение APK на твоём Xiaomi без установки и теста на устройстве.

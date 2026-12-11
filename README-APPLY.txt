Koda SC — исправленный архив для сборки APK

Что обнаружено в предыдущем архиве:
- index.html подключает ./media-session-bridge.js и вызывает window.KodaMediaSession.
- media-session-bridge.js импортирует @jofr/capacitor-media-session.
- НО apk.yml в архиве НЕ устанавливал этот пакет и НЕ собирал bridge-файл. Поэтому нативный мост фактически отсутствовал в APK.
- Также исправлена ошибка изменения AndroidManifest.xml: разрешения теперь добавляются через XML-парсер как дочерние элементы корня manifest, а не вставляются по позиции символа `>`. Результат дополнительно проверяется на корректность XML.

Что исправлено:
- apk.yml устанавливает @jofr/capacitor-media-session версии 4 и esbuild.
- Собирает media-session-bridge.js в www/media-session-bridge.js.
- Проверяет, что Android-плагин MediaSession зарегистрирован после npx cap sync.
- Только после этих проверок собирает APK.

Как применить:
1. Распакуй архив.
2. В GitHub открой репозиторий MD3SCPlayer.
3. Открой .github/workflows/apk.yml.
4. Нажми Edit (карандаш), замени ВЕСЬ текст содержимым apk.yml из этого архива и Commit changes.
5. Проверь, что в корне репозитория по-прежнему лежат index.html и media-session-bridge.js.
6. Открой Actions → Build APK → Run workflow.
7. Если сборка красная — открой её и пришли лог ошибки. Не устанавливай APK из неуспешной сборки.
8. Если сборка зелёная — скачай Artifact koda-sc-apk именно из этого запуска.

Важно:
- В этом ZIP нет index.android.html, поэтому Workflow корректно использует index.html.
- Само исправление устраняет отсутствие нативного MediaSession-плагина в APK. Оно не может гарантировать отображение обложки или Dynamic Island/Super Island: это зависит от реализации плагина и поддержки HyperOS.
- Сначала проверь успешность сборки. После этого отдельно проверим результат на телефоне.

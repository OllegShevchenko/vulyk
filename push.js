// Подключается к служебному сценарию приложения: показывает напоминание и открывает нужный экран.
addEventListener('push', e => {
  let d = {}
  try { d = e.data.json() } catch { /* пустое сообщение */ }
  e.waitUntil(registration.showNotification(d.title || 'VULYK', { body: d.body || 'Есть дела на сегодня', icon: 'icon-192.png', tag: d.tag || 'vulyk-day', lang: 'ru' }))
})
addEventListener('notificationclick', e => {
  e.notification.close()
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => ws[0] ? ws[0].focus() : clients.openWindow('./')))
})

// Placeholder for push notification setup
// Integrate with service worker and backend when ready
export function requestNotificationPermission() {
  if ('Notification' in window) {
    Notification.requestPermission().then(() => {
      // Handle permission result
    });
  }
}

export function showTestNotification() {
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification('NetStream', {
      body: 'This is a test notification!',
      icon: '/icon-192x192.png',
    });
  }
}

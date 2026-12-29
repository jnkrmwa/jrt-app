// Members' app (https://jnkrmwa.github.io/jrt-app/) -> the PROD Apps Script "JRT App (Prod)" (go-live 2026-12-18).
// The mock app is the hidden test copy /test/ (jrtapp/instances/test.config.js).
window.JRT_API_URL = 'https://script.google.com/macros/s/AKfycbycgH42Y3CYZlLcsJhqEuP9sXGWaJgn9uOWxTeaTug5MfF3xMKk5ZVNEhsMuI9X2z53/exec';
// Push notifications: PUBLIC half of the key pair (private half only on the JRT phone, ~/jrt/sec/jrt_app_vapid_private.pem)
window.JRT_PUSH_KEY = 'BAuipuzhsFZ_tpezO7NqipLoePeChioMEk0F5ArjRAvjaOIPqnKpnU7YtJUjVoGUjEUbTgeSrn_rigtpNFf28SY';
// Local development: http://localhost:8090 (jrtapp/web served as-is) = the MOCK app, own login, badge LOCAL.
// (localhost:8080 and GitHub Pages = PROD.)
if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && location.port === '8090') {
  window.JRT_API_URL = 'https://script.google.com/macros/s/AKfycbyZ0phsAgrDri4lIWD80NOVS3Bnq060virObJDhwyV8IPlye2tcnxQOQy1iKRw1qEe3/exec';
  window.JRT_INSTANCE = 'local';
}

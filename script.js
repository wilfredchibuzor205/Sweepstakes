```javascript
‎const loginScreen = document.getElementById('login-screen');
‎const signupScreen = document.getElementById('signup-screen');
‎const giftScreen = document.getElementById('gift-screen');
‎const congratsScreen = document.getElementById('congrats-screen');
‎const activateScreen = document.getElementById('activate-screen');
‎
‎const loginBtn = document.getElementById('login-btn');
‎const signupBtn = document.getElementById('signup-btn');
‎const goSignupLink = document.getElementById('go-signup');
‎const goLoginLink = document.getElementById('go-login');
‎
‎const acceptGiftBtn = document.getElementById('accept-gift');
‎const declineGiftBtn = document.getElementById('decline-gift');
‎const activateBtn = document.getElementById('activate-btn');
‎
‎const users = {};
‎let currentUser = null;
‎
‎function showScreen(screen) {
‎  [loginScreen, signupScreen, giftScreen, congratsScreen, activateScreen].forEach(s => s.style.display = 'none');
‎  screen.style.display = 'block';
‎}
‎
‎goSignupLink.addEventListener('click', (e) => {
‎  e.preventDefault();
‎  showScreen(signupScreen);
‎});
‎
‎goLoginLink.addEventListener('click', (e) => {
‎  e.preventDefault();
‎  showScreen(loginScreen);
‎});
‎loginBtn.addEventListener('click', () => {
‎  const username = document.getElementById('username').value.trim();
‎  const password = document.getElementById('password').value.trim();
‎
‎  if (users[username] && users[username] === password) {
‎    currentUser = username;
‎    showScreen(giftScreen);
‎  } else {
‎    alert('Invalid username or password.');
‎  }
‎});
‎
‎signupBtn.addEventListener('click', () => {
‎  const username = document.getElementById('signup-username').value.trim();
‎  const password = document.getElementById('signup-password').value.trim();
‎
‎  if (!username || !password) {
‎    alert('Please fill all fields.');
‎    return;
‎  }
‎
‎  if (users[username]) {
‎    alert('User already exists.');
‎    return;
‎  }
‎
‎  users[username] = password;
‎  alert('Account created! You can now log in.');
‎  showScreen(loginScreen);
‎});
‎
‎acceptGiftBtn.addEventListener('click', () => {
‎  showScreen(congratsScreen);
‎});
‎
‎declineGiftBtn.addEventListener('click', () => {
‎  alert('You declined the gift.');
‎  showScreen(loginScreen);
‎});
‎
‎activateBtn.addEventListener('click', () => {
‎  showScreen(activateScreen);
‎});
‎
‎// Show login screen on page load
‎showScreen(loginScreen);
‎```
‎
‎You're all set! You now have all 3 files:
‎- `index.html`
‎- `style.css`
‎- `script.js`
‎
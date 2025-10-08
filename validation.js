const email = document.getElementById('email');
const password = document.getElementById('password');
const username = document.getElementById('username');
const emailFeedback = document.getElementById('emailFeedback');
const passwordFeedback = document.getElementById('passwordFeedback');
const usernameFeedback = document.getElementById('usernameFeedback');
const form = document.getElementById('myForm');

// Email validation
email.addEventListener('input', () => {
  if (email.validity.valid) {
    emailFeedback.textContent = 'Valid email!';
    emailFeedback.className = 'valid';
  } else {
    emailFeedback.textContent = 'Please enter a valid email address.';
    emailFeedback.className = 'error';
  }
});

// Password validation
password.addEventListener('input', () => {
  if (password.value.length >= 8) {
    passwordFeedback.textContent = 'Password is strong!';
    passwordFeedback.className = 'valid';
  } else {
    passwordFeedback.textContent = 'Password must be at least 8 characters long.';
    passwordFeedback.className = 'error';
  }
});

// Username validation
username.addEventListener('input', () => {
  if (username.value.length >= 3) {
    usernameFeedback.textContent = 'Username looks good!';
    usernameFeedback.className = 'valid';
  } else {
    usernameFeedback.textContent = 'Username must be at least 3 characters long.';
    usernameFeedback.className = 'error';
  }
});

// Form submission validation
form.addEventListener('submit', (event) => {
  if (!email.validity.valid || password.value.length < 8 || username.value.length < 3) {
    event.preventDefault();
    alert('Please fill out the form correctly before submitting.');
  }
});


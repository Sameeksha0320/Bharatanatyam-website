function initAuthButtons() {
  const signupBtn = document.querySelector('.signup');
  const loginBtn = document.querySelector('.login');
  const signupModal = document.getElementById('signup-modal');
  const loginModal = document.getElementById('login-modal');
  const closeSignup = document.getElementById('closeSignup');
  const closeLogin = document.getElementById('closeLogin');

  if (signupBtn) {
    signupBtn.addEventListener('click', e => {
      e.preventDefault();
      signupModal.classList.add('active');
    });
  }

  if (closeSignup) {
    closeSignup.addEventListener('click', () => {
      signupModal.classList.remove('active');
    });
  }

  if (loginBtn) {
    loginBtn.addEventListener('click', e => {
      e.preventDefault();
      loginModal.classList.add('active');
    });
  }

  if (closeLogin) {
    closeLogin.addEventListener('click', () => {
      loginModal.classList.remove('active');
    });
  }
}

function loadComponent(id, file, callback) {
  fetch(file)
    .then(res => res.text())
    .then(data => {
      document.getElementById(id).innerHTML = data;
      if (callback) callback();
    });
}

document.addEventListener("DOMContentLoaded", () => {
  loadComponent("header", "components/header.html", initAuthButtons);
  loadComponent("hero", "components/hero.html");
  loadComponent("about", "components/about.html");
  loadComponent("classes", "components/classes.html");
  loadComponent("gallery", "components/gallery.html");
  loadComponent("contact", "components/contact.html");
  loadComponent("footer", "components/footer.html");
  loadComponent("modals", "components/modals.html");
});
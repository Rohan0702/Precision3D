/* ══════════════════════════════════════════════════
   auth.js — Shared auth helper for all pages
   Include at bottom of every page's <body>:
     <script src="auth.js"></script>
   
   What it does:
   - Reads session from localStorage / sessionStorage
   - Replaces the static avatar img with an initials div
   - Makes the avatar clickable → profile.html
   - Adds a "Sign Out" behaviour to logout links
══════════════════════════════════════════════════ */

(function () {
  function getSession() {
    try {
      const raw = localStorage.getItem('p3d_session') || sessionStorage.getItem('p3d_session');
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  }

  const session = getSession();

  // Find all avatar containers (img wrapped in a rounded-full div in nav)
  // We target the nav avatar img and replace with initials badge
  document.addEventListener('DOMContentLoaded', () => {
    const navAvatarWrap = document.querySelector('nav .rounded-full.overflow-hidden');
    const loginLinks    = document.querySelectorAll('[data-auth="login"]');
    const logoutLinks   = document.querySelectorAll('[data-auth="logout"]');

    if (session && session.loggedIn) {
      // Swap static avatar for initials
      if (navAvatarWrap) {
        const initials = session.avatar || (session.firstName[0] + session.lastName[0]).toUpperCase();
        navAvatarWrap.innerHTML = `<span style="font-size:12px;font-weight:700;color:#fff;">${initials}</span>`;
        navAvatarWrap.style.background = 'linear-gradient(135deg,#9d4300 0%,#fd761a 100%)';
        navAvatarWrap.style.display    = 'flex';
        navAvatarWrap.style.alignItems = 'center';
        navAvatarWrap.style.justifyContent = 'center';
        navAvatarWrap.style.cursor     = 'pointer';
        navAvatarWrap.title            = session.firstName + ' ' + session.lastName + ' — View Profile';
        navAvatarWrap.onclick          = () => window.location.href = 'profile.html';
      }

      // Show logout, hide login links
      loginLinks.forEach(el  => el.style.display = 'none');
      logoutLinks.forEach(el => {
        el.style.display = '';
        el.addEventListener('click', () => {
          localStorage.removeItem('p3d_session');
          sessionStorage.removeItem('p3d_session');
          window.location.href = 'login.html';
        });
      });

    } else {
      // Not logged in — make avatar clickable to login
      if (navAvatarWrap) {
        navAvatarWrap.style.cursor = 'pointer';
        navAvatarWrap.title        = 'Sign In';
        navAvatarWrap.onclick      = () => window.location.href = 'login.html';
      }
      logoutLinks.forEach(el => el.style.display = 'none');
    }
  });
})();
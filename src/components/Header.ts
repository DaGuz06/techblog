import { isLoggedIn, logout } from '../auth';

export function createHeader(): HTMLElement {
  const header = document.createElement('header');
  header.className = 'sticky top-0 z-50 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-xl border-b border-neutral-200/50 dark:border-neutral-800/50 transition-all duration-300';

  const loggedIn = isLoggedIn();

  header.innerHTML = `
    <nav class="container-custom flex items-center justify-between h-20" aria-label="Global">
      <div class="flex lg:flex-1">
        <a href="/" class="text-2xl font-bold tracking-tighter text-neutral-900 dark:text-white hover:opacity-80 transition-opacity" id="nav-home">
          TechBlog<span class="text-neutral-400">.</span>
        </a>
      </div>
      <div class="flex gap-x-8 items-center">
        <a href="/" class="text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors" id="nav-home-link">Home</a>
        
        ${loggedIn ? `
          <a href="/admin" class="text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors" id="nav-admin">Admin</a>
          <a href="/new" class="text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors" id="nav-new-post">New Post</a>
          <button id="logout-btn" class="text-sm font-medium text-red-600 hover:text-red-800 transition-colors">Logout</button>
        ` : `
          <a href="/login" class="text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors" id="nav-login">Login</a>
        `}

        <button id="theme-toggle" class="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-all ml-2" aria-label="Toggle theme">
           <span class="dark:hidden">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
           </span>
           <span class="hidden dark:inline">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
           </span>
        </button>
      </div>
    </nav>
  `;

  // Logic
  const themeToggle = header.querySelector('#theme-toggle');
  const logoutBtn = header.querySelector('#logout-btn');

  function toggleTheme() {
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
  }

  themeToggle?.addEventListener('click', toggleTheme);

  logoutBtn?.addEventListener('click', () => {
    logout();
  });

  // Init theme
  if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }

  return header;
}

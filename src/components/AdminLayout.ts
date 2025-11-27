import { getCurrentUser, logout, hasRole } from '../auth';

export function createAdminLayout(content: HTMLElement, activeTab: 'dashboard' | 'posts' | 'users'): HTMLElement {
    const container = document.createElement('div');
    container.className = 'min-h-screen bg-neutral-50 dark:bg-neutral-900 flex';

    const user = getCurrentUser();
    const isAdmin = hasRole('admin');

    // Sidebar
    const sidebar = document.createElement('aside');
    sidebar.className = 'w-64 bg-white dark:bg-neutral-950 border-r border-neutral-200 dark:border-neutral-800 flex flex-col fixed h-full z-10 hidden md:flex';
    sidebar.innerHTML = `
    <div class="p-6 border-b border-neutral-200 dark:border-neutral-800">
      <h2 class="text-xl font-bold text-neutral-900 dark:text-white">Admin Panel</h2>
      <p class="text-sm text-neutral-500 dark:text-neutral-400 mt-1">Hola, ${user?.name}</p>
    </div>
    <nav class="flex-1 p-4 space-y-1">
      <a href="/admin" class="flex items-center px-4 py-3 text-sm font-medium rounded-lg ${activeTab === 'dashboard' ? 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white' : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-900'}">
        Dashboard
      </a>
      <a href="/admin/posts" class="flex items-center px-4 py-3 text-sm font-medium rounded-lg ${activeTab === 'posts' ? 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white' : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-900'}">
        Posts
      </a>
      ${isAdmin ? `
      <a href="/admin/users" class="flex items-center px-4 py-3 text-sm font-medium rounded-lg ${activeTab === 'users' ? 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white' : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-900'}">
        Usuarios
      </a>
      ` : ''}
    </nav>
    <div class="p-4 border-t border-neutral-200 dark:border-neutral-800">
      <a href="/" class="flex items-center px-4 py-3 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white">
        &larr; Volver al Blog
      </a>
      <button id="admin-logout" class="flex w-full items-center px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg mt-2">
        Cerrar Sesión
      </button>
    </div>
  `;

    sidebar.querySelector('#admin-logout')?.addEventListener('click', () => logout());

    // Main Content
    const main = document.createElement('main');
    main.className = 'flex-1 md:ml-64 p-8';
    main.appendChild(content);

    container.appendChild(sidebar);
    container.appendChild(main);

    return container;
}

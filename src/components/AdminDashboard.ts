import { getPosts, getUsers } from '../data';

export function createAdminDashboard(): HTMLElement {
    const container = document.createElement('div');

    const posts = getPosts();
    const users = getUsers();

    const publishedCount = posts.filter(p => p.status === 'published').length;
    const draftCount = posts.filter(p => p.status === 'draft').length;

    container.innerHTML = `
    <h1 class="text-2xl font-bold text-neutral-900 dark:text-white mb-8">Dashboard</h1>
    
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <!-- Stat Card -->
      <div class="bg-white dark:bg-neutral-900 p-6 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-800">
        <h3 class="text-sm font-medium text-neutral-500 dark:text-neutral-400">Total Posts</h3>
        <p class="text-3xl font-bold text-neutral-900 dark:text-white mt-2">${posts.length}</p>
        <div class="mt-4 flex gap-2 text-xs">
          <span class="px-2 py-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded-full">${publishedCount} Publicados</span>
          <span class="px-2 py-1 bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 rounded-full">${draftCount} Borradores</span>
        </div>
      </div>

      <!-- Stat Card -->
      <div class="bg-white dark:bg-neutral-900 p-6 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-800">
        <h3 class="text-sm font-medium text-neutral-500 dark:text-neutral-400">Usuarios</h3>
        <p class="text-3xl font-bold text-neutral-900 dark:text-white mt-2">${users.length}</p>
        <p class="text-xs text-neutral-500 mt-4">Administradores y Editores</p>
      </div>

      <!-- Quick Action -->
      <div class="bg-indigo-50 dark:bg-indigo-900/20 p-6 rounded-xl border border-indigo-100 dark:border-indigo-800 flex flex-col justify-center items-center text-center">
        <h3 class="text-lg font-medium text-indigo-900 dark:text-indigo-100 mb-2">¿Algo que compartir?</h3>
        <a href="/new" class="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
          Escribir Nuevo Post
        </a>
      </div>
    </div>

    <div class="bg-white dark:bg-neutral-900 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-800 p-6">
      <h3 class="text-lg font-bold text-neutral-900 dark:text-white mb-4">Actividad Reciente</h3>
      <div class="space-y-4">
        ${posts.slice(0, 5).map(post => `
          <div class="flex items-center justify-between py-2 border-b border-neutral-100 dark:border-neutral-800 last:border-0">
            <div>
              <p class="text-sm font-medium text-neutral-900 dark:text-white">${post.title}</p>
              <p class="text-xs text-neutral-500">${post.date} • ${post.author.name}</p>
            </div>
            <span class="text-xs px-2 py-1 rounded-full ${post.status === 'published' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'}">
              ${post.status === 'published' ? 'Publicado' : 'Borrador'}
            </span>
          </div>
        `).join('')}
      </div>
      <div class="mt-4 text-center">
        <a href="/admin/posts" class="text-sm text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium">Ver todos los posts &rarr;</a>
      </div>
    </div>
  `;

    return container;
}

import { getPosts, deletePost, updatePost } from '../data';

export function createAdminPosts(): HTMLElement {
    const container = document.createElement('div');

    const posts = getPosts();

    container.innerHTML = `
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-2xl font-bold text-neutral-900 dark:text-white">Gestionar Posts</h1>
      <a href="/new" class="px-4 py-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
        Nuevo Post
      </a>
    </div>

    <div class="bg-white dark:bg-neutral-900 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-800 overflow-hidden">
      <table class="min-w-full divide-y divide-neutral-200 dark:divide-neutral-800">
        <thead class="bg-neutral-50 dark:bg-neutral-800/50">
          <tr>
            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">Título</th>
            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">Estado</th>
            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">Autor</th>
            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">Fecha</th>
            <th scope="col" class="relative px-6 py-3"><span class="sr-only">Acciones</span></th>
          </tr>
        </thead>
        <tbody class="divide-y divide-neutral-200 dark:divide-neutral-800">
          ${posts.map(post => `
            <tr>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm font-medium text-neutral-900 dark:text-white">${post.title}</div>
                <div class="text-xs text-neutral-500">${post.category}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${post.status === 'published' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'}">
                  ${post.status === 'published' ? 'Publicado' : 'Borrador'}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-neutral-500 dark:text-neutral-400">
                ${post.author.name}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-neutral-500 dark:text-neutral-400">
                ${post.date}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <button class="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300 mr-4 toggle-status-btn" data-id="${post.id}">
                  ${post.status === 'published' ? 'Despublicar' : 'Publicar'}
                </button>
                <a href="/edit/${post.id}" class="text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white mr-4">Editar</a>
                <button class="text-red-600 hover:text-red-900 delete-post-btn" data-id="${post.id}">Borrar</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;

    // Event Listeners
    container.querySelectorAll('.delete-post-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (confirm('¿Seguro que quieres borrar este post?')) {
                const id = parseInt((e.target as HTMLElement).dataset.id!);
                deletePost(id);
                // Refresh
                window.history.replaceState({}, '', '/admin/posts');
                const navEvent = new PopStateEvent('popstate');
                window.dispatchEvent(navEvent);
            }
        });
    });

    container.querySelectorAll('.toggle-status-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt((e.target as HTMLElement).dataset.id!);
            const post = posts.find(p => p.id === id);
            if (post) {
                updatePost({
                    ...post,
                    status: post.status === 'published' ? 'draft' : 'published'
                });
                // Refresh
                window.history.replaceState({}, '', '/admin/posts');
                const navEvent = new PopStateEvent('popstate');
                window.dispatchEvent(navEvent);
            }
        });
    });

    return container;
}

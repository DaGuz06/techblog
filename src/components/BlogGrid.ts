import { getPublishedPosts } from '../data';

const PAGE_SIZE = 6;

export function createBlogGrid(filter?: { category?: string; search?: string; page?: number }): HTMLElement {
  const section = document.createElement('section');
  section.className = 'py-20';
  section.id = 'blog-posts';

  let posts = getPublishedPosts();

  if (filter?.category) {
    posts = posts.filter(post => post.category === filter.category);
  }

  if (filter?.search) {
    const term = filter.search.toLowerCase();
    posts = posts.filter(post =>
      post.title.toLowerCase().includes(term) ||
      post.excerpt.toLowerCase().includes(term)
    );
  }

  // Pagination Logic
  const currentPage = filter?.page || 1;
  const totalPosts = posts.length;
  const totalPages = Math.ceil(totalPosts / PAGE_SIZE);

  const paginatedPosts = posts.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  if (posts.length === 0) {
    section.innerHTML = `
      <div class="container-custom text-center py-20">
        <p class="text-neutral-500 dark:text-neutral-400 text-lg">No se encontraron publicaciones.</p>
        ${filter?.category || filter?.search ? '<a href="/" class="text-sm font-medium text-neutral-900 dark:text-white underline mt-4 inline-block hover:opacity-80">Ver todas</a>' : ''}
      </div>
    `;
    return section;
  }

  const postsHtml = paginatedPosts.map(post => `
    <article class="group relative flex flex-col items-start justify-between p-6 sm:p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 hover:border-neutral-200 dark:hover:border-neutral-700 hover:shadow-xl hover:shadow-neutral-900/5 dark:hover:shadow-white/5 transition-all duration-300">
      
      ${post.imageUrl ? `
        <div class="w-full aspect-[2/1] mb-6 rounded-2xl overflow-hidden bg-neutral-100 dark:bg-neutral-800">
          <img src="${post.imageUrl}" alt="${post.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
        </div>
      ` : ''}

      <div class="flex items-center gap-x-4 text-xs mb-4 w-full">
        <time datetime="${post.date}" class="text-neutral-500 dark:text-neutral-500 font-mono">${post.date}</time>
        <span class="text-neutral-300 dark:text-neutral-700">/</span>
        <a href="/category/${post.category}" class="relative z-10 font-medium text-neutral-900 dark:text-white uppercase tracking-wider text-[10px] hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">${post.category}</a>
      </div>
      
      <div class="group relative">
        <h3 class="text-2xl font-bold leading-tight text-neutral-900 dark:text-white group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors mb-3">
          <a href="/post/${post.id}">
            <span class="absolute inset-0"></span>
            ${post.title}
          </a>
        </h3>
        <p class="text-base leading-relaxed text-neutral-600 dark:text-neutral-400 line-clamp-3">${post.excerpt}</p>
      </div>
      
      <div class="mt-6 flex items-center gap-x-4 border-t border-neutral-100 dark:border-neutral-800 pt-6 w-full">
         <div class="h-8 w-8 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-xs font-bold text-neutral-500">
             ${post.author.name.charAt(0)}
         </div>
         <div class="text-sm leading-6">
            <p class="font-semibold text-neutral-900 dark:text-white">
                ${post.author.name}
            </p>
         </div>
      </div>
    </article>
  `).join('');

  section.innerHTML = `
    <div class="container-custom">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between mb-16 gap-y-6">
        <h2 class="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
          ${filter?.category ? `Categoría: ${filter.category}` : (filter?.search ? `Resultados para: "${filter.search}"` : 'Últimas Publicaciones')}
        </h2>
        
        <div class="relative group">
           <input type="text" id="search-input" placeholder="Buscar..." class="pl-10 pr-4 py-2.5 text-sm bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-full focus:outline-none focus:border-neutral-900 dark:focus:border-neutral-100 focus:ring-1 focus:ring-neutral-900 dark:focus:ring-neutral-100 w-full sm:w-72 transition-all" value="${filter?.search || ''}">
           <svg class="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-neutral-900 dark:group-focus-within:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
        </div>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        ${postsHtml}
      </div>

      <!-- Pagination Controls -->
      ${totalPages > 1 ? `
        <div class="flex justify-center items-center gap-4">
          ${currentPage > 1 ? `
            <button class="px-4 py-2 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white border border-neutral-200 dark:border-neutral-800 rounded-lg transition-colors" id="prev-page">
              &larr; Anterior
            </button>
          ` : ''}
          
          <span class="text-sm text-neutral-500 dark:text-neutral-500">
            Página ${currentPage} de ${totalPages}
          </span>

          ${currentPage < totalPages ? `
            <button class="px-4 py-2 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white border border-neutral-200 dark:border-neutral-800 rounded-lg transition-colors" id="next-page">
              Siguiente &rarr;
            </button>
          ` : ''}
        </div>
      ` : ''}
    </div>
  `;

  // Search logic
  const searchInput = section.querySelector('#search-input') as HTMLInputElement;
  searchInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const term = searchInput.value;
      if (term) {
        window.history.pushState({}, '', `/?search=${encodeURIComponent(term)}`);
      } else {
        window.history.pushState({}, '', '/');
      }
      const navEvent = new PopStateEvent('popstate');
      window.dispatchEvent(navEvent);
    }
  });

  // Pagination logic
  section.querySelector('#prev-page')?.addEventListener('click', () => {
    const url = new URL(window.location.href);
    url.searchParams.set('page', (currentPage - 1).toString());
    window.history.pushState({}, '', url.toString());
    window.dispatchEvent(new PopStateEvent('popstate'));
  });

  section.querySelector('#next-page')?.addEventListener('click', () => {
    const url = new URL(window.location.href);
    url.searchParams.set('page', (currentPage + 1).toString());
    window.history.pushState({}, '', url.toString());
    window.dispatchEvent(new PopStateEvent('popstate'));
  });

  return section;
}

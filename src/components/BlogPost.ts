import { getPostById, deletePost } from '../data';
import { hasRole } from '../auth';
import { marked } from 'marked';

export function createBlogPost(id: number): HTMLElement {
  const section = document.createElement('section');
  section.className = 'py-20 min-h-screen bg-white dark:bg-neutral-950';

  const post = getPostById(id);

  if (!post) {
    section.innerHTML = `
      <div class="container-custom text-center pt-20">
        <h2 class="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white mb-4">Post no encontrado</h2>
        <a href="/" class="text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white underline">Volver al inicio</a>
      </div>
    `;
    return section;
  }

  const canEdit = hasRole('editor');

  section.innerHTML = `
    <article class="container-custom max-w-4xl">
      <div class="mb-10">
        <div class="flex justify-between items-center mb-8">
           <a href="/" class="text-sm font-medium text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors flex items-center gap-2">
             <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
             Volver
           </a>
           ${canEdit ? `
             <div class="flex gap-x-4">
               <a href="/edit/${post.id}" class="text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors">Editar</a>
               <button id="delete-btn" class="text-sm font-medium text-red-600 hover:text-red-800 transition-colors">Borrar</button>
             </div>
           ` : ''}
        </div>
        
        <div class="flex items-center gap-x-4 text-xs mb-6">
          <time datetime="${post.date}" class="text-neutral-500 dark:text-neutral-500 font-mono">${post.date}</time>
          <span class="text-neutral-300 dark:text-neutral-700">/</span>
          <span class="font-medium text-neutral-900 dark:text-white uppercase tracking-wider text-[10px] bg-neutral-100 dark:bg-neutral-900 px-2 py-1 rounded-full">${post.category}</span>
          ${post.status === 'draft' ? '<span class="bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-yellow-900 dark:text-yellow-300">Borrador</span>' : ''}
        </div>

        <h1 class="text-4xl sm:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white mb-8 leading-tight">
          ${post.title}
        </h1>

        <div class="flex items-center gap-x-4 border-b border-neutral-100 dark:border-neutral-900 pb-8 mb-8">
           <div class="h-10 w-10 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-lg font-bold text-neutral-500">
             ${post.author.name.charAt(0)}
           </div>
          <div class="text-sm">
            <p class="font-medium text-neutral-900 dark:text-white">${post.author.name}</p>
            <p class="text-neutral-500 dark:text-neutral-400">${post.author.role}</p>
          </div>
        </div>
      </div>

      ${post.imageUrl ? `
        <div class="mb-12 rounded-2xl overflow-hidden shadow-lg shadow-neutral-900/5 dark:shadow-white/5">
          <img src="${post.imageUrl}" alt="${post.title}" class="w-full h-auto object-cover max-h-[600px]">
        </div>
      ` : ''}

      <div class="prose prose-lg prose-neutral dark:prose-invert max-w-none">
        <p class="lead text-xl md:text-2xl text-neutral-600 dark:text-neutral-300 mb-10 font-light leading-relaxed">${post.excerpt}</p>
        <div class="whitespace-pre-wrap text-neutral-800 dark:text-neutral-200 leading-relaxed font-serif">
          ${post.content ? marked.parse(post.content) : post.excerpt}
        </div>
      </div>
    </article>
  `;

  if (canEdit) {
    section.querySelector('#delete-btn')?.addEventListener('click', () => {
      if (confirm('¿Estás seguro de que quieres borrar este post?')) {
        deletePost(post.id);
        window.location.href = '/';
      }
    });
  }

  return section;
}

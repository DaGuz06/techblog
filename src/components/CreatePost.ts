import { addPost, updatePost, getPostById } from '../data';
import type { PostStatus } from '../data';
import { getCurrentUser } from '../auth';
import { showToast } from './Toast';

export function createCreatePost(postId?: number): HTMLElement {
  const section = document.createElement('section');
  section.className = 'py-20 min-h-screen bg-neutral-50 dark:bg-neutral-900/50';

  const isEditMode = postId !== undefined;
  const post = isEditMode ? getPostById(postId!) : undefined;
  const currentUser = getCurrentUser();

  if (isEditMode && !post) {
    section.innerHTML = `
      <div class="container-custom text-center pt-20">
        <h2 class="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white mb-4">Post no encontrado</h2>
        <a href="/admin" class="text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white underline">Volver al panel</a>
      </div>
    `;
    return section;
  }

  section.innerHTML = `
    <div class="container-custom max-w-2xl">
      <div class="mb-10">
        <h2 class="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white mb-2">${isEditMode ? 'Editar Publicación' : 'Nueva Publicación'}</h2>
        <p class="text-neutral-500 dark:text-neutral-400">Comparte tus conocimientos con la comunidad.</p>
      </div>
      
      <form id="create-post-form" class="space-y-8 bg-white dark:bg-neutral-900 p-8 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-800">
        
        <!-- Title -->
        <div>
          <label for="title" class="block text-sm font-medium leading-6 text-neutral-900 dark:text-neutral-100 mb-2">Título</label>
          <input type="text" name="title" id="title" required 
            class="w-full px-4 py-3 rounded-lg bg-neutral-50 dark:bg-neutral-800 border-0 text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white transition-all" 
            placeholder="Escribe un título atractivo" value="${post?.title || ''}">
        </div>

        <!-- Image URL -->
        <div>
          <label for="imageUrl" class="block text-sm font-medium leading-6 text-neutral-900 dark:text-neutral-100 mb-2">URL de la Imagen (Opcional)</label>
          <input type="url" name="imageUrl" id="imageUrl" 
            class="w-full px-4 py-3 rounded-lg bg-neutral-50 dark:bg-neutral-800 border-0 text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white transition-all" 
            placeholder="https://ejemplo.com/imagen.jpg" value="${post?.imageUrl || ''}">
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <!-- Category -->
            <div>
            <label for="category" class="block text-sm font-medium leading-6 text-neutral-900 dark:text-neutral-100 mb-2">Categoría</label>
            <div class="relative">
                <select id="category" name="category" class="w-full px-4 py-3 rounded-lg bg-neutral-50 dark:bg-neutral-800 border-0 text-neutral-900 dark:text-white focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white transition-all appearance-none">
                <option value="Noticias" ${post?.category === 'Noticias' ? 'selected' : ''}>Noticias</option>
                <option value="Ciberseguridad" ${post?.category === 'Ciberseguridad' ? 'selected' : ''}>Ciberseguridad</option>
                <option value="Redes" ${post?.category === 'Redes' ? 'selected' : ''}>Redes</option>
                <option value="Desarrollo" ${post?.category === 'Desarrollo' ? 'selected' : ''}>Desarrollo</option>
                <option value="Tutoriales" ${post?.category === 'Tutoriales' ? 'selected' : ''}>Tutoriales</option>
                </select>
                <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-neutral-500">
                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
            </div>
            </div>

            <!-- Status -->
            <div>
            <label for="status" class="block text-sm font-medium leading-6 text-neutral-900 dark:text-neutral-100 mb-2">Estado</label>
            <div class="relative">
                <select id="status" name="status" class="w-full px-4 py-3 rounded-lg bg-neutral-50 dark:bg-neutral-800 border-0 text-neutral-900 dark:text-white focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white transition-all appearance-none">
                <option value="published" ${post?.status === 'published' ? 'selected' : ''}>Publicado</option>
                <option value="draft" ${post?.status === 'draft' ? 'selected' : ''}>Borrador</option>
                </select>
                <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-neutral-500">
                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
            </div>
            </div>
        </div>

        <!-- Excerpt -->
        <div>
          <label for="excerpt" class="block text-sm font-medium leading-6 text-neutral-900 dark:text-neutral-100 mb-2">Resumen</label>
          <textarea id="excerpt" name="excerpt" rows="3" required 
            class="w-full px-4 py-3 rounded-lg bg-neutral-50 dark:bg-neutral-800 border-0 text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white transition-all resize-none" 
            placeholder="Breve descripción del artículo">${post?.excerpt || ''}</textarea>
        </div>

        <!-- Content -->
        <div>
          <label for="content" class="block text-sm font-medium leading-6 text-neutral-900 dark:text-neutral-100 mb-2">Contenido</label>
          <textarea id="content" name="content" rows="12" required 
            class="w-full px-4 py-3 rounded-lg bg-neutral-50 dark:bg-neutral-800 border-0 text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white transition-all resize-y font-mono text-sm" 
            placeholder="Escribe tu artículo aquí...">${post?.content || ''}</textarea>
        </div>

        <!-- Actions -->
        <div class="flex items-center justify-end gap-x-4 pt-4 border-t border-neutral-100 dark:border-neutral-800">
          <button type="button" class="px-6 py-2.5 rounded-lg text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors" onclick="window.location.href='/admin'">Cancelar</button>
          <button type="submit" class="px-6 py-2.5 rounded-lg text-sm font-medium bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:opacity-90 transition-opacity shadow-lg shadow-neutral-900/20 dark:shadow-white/20">${isEditMode ? 'Guardar Cambios' : 'Guardar Post'}</button>
        </div>
      </form>
    </div>
  `;

  section.querySelector('form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);

    const postData = {
      title: formData.get('title') as string,
      category: formData.get('category') as string,
      excerpt: formData.get('excerpt') as string,
      content: formData.get('content') as string,
      imageUrl: formData.get('imageUrl') as string || undefined,
      status: formData.get('status') as PostStatus,
    };

    if (isEditMode && post) {
      updatePost({
        ...post,
        ...postData
      });
      showToast('Post actualizado correctamente');
    } else {
      addPost({
        ...postData,
        author: {
          name: currentUser?.name || 'Usuario',
          role: currentUser?.role || 'Editor'
        }
      });
      showToast('Post creado correctamente');
    }

    // Redirect to admin posts
    setTimeout(() => {
      window.history.pushState({}, '', '/admin/posts');
      const navEvent = new PopStateEvent('popstate');
      window.dispatchEvent(navEvent);
    }, 1000);
  });

  return section;
}

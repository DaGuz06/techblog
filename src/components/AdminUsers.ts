import { getUsers, addUser, deleteUser } from '../data';
import type { Role } from '../data';

export function createAdminUsers(): HTMLElement {
    const container = document.createElement('div');

    const users = getUsers();

    container.innerHTML = `
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-2xl font-bold text-neutral-900 dark:text-white">Gestionar Usuarios</h1>
      <button id="add-user-btn" class="px-4 py-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
        Añadir Usuario
      </button>
    </div>

    <!-- Add User Form (Hidden by default) -->
    <div id="add-user-form-container" class="hidden mb-8 bg-white dark:bg-neutral-900 p-6 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-800">
      <h3 class="text-lg font-medium text-neutral-900 dark:text-white mb-4">Nuevo Usuario</h3>
      <form id="add-user-form" class="space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" name="name" placeholder="Nombre completo" required class="input-field">
          <input type="text" name="username" placeholder="Nombre de usuario" required class="input-field">
          <input type="password" name="password" placeholder="Contraseña" required class="input-field">
          <select name="role" class="input-field">
            <option value="editor">Editor</option>
            <option value="admin">Administrador</option>
          </select>
        </div>
        <div class="flex justify-end gap-2">
          <button type="button" id="cancel-user-btn" class="px-4 py-2 text-sm font-medium text-neutral-600 hover:text-neutral-900">Cancelar</button>
          <button type="submit" class="px-4 py-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-lg text-sm font-medium">Guardar</button>
        </div>
      </form>
    </div>

    <div class="bg-white dark:bg-neutral-900 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-800 overflow-hidden">
      <table class="min-w-full divide-y divide-neutral-200 dark:divide-neutral-800">
        <thead class="bg-neutral-50 dark:bg-neutral-800/50">
          <tr>
            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">Usuario</th>
            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">Rol</th>
            <th scope="col" class="relative px-6 py-3"><span class="sr-only">Acciones</span></th>
          </tr>
        </thead>
        <tbody class="divide-y divide-neutral-200 dark:divide-neutral-800">
          ${users.map(user => `
            <tr>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm font-medium text-neutral-900 dark:text-white">${user.name}</div>
                <div class="text-xs text-neutral-500">@${user.username}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.role === 'admin' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'}">
                  ${user.role}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                ${user.username !== 'admin' ? `<button class="text-red-600 hover:text-red-900 delete-user-btn" data-id="${user.id}">Borrar</button>` : ''}
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;

    // Logic
    const formContainer = container.querySelector('#add-user-form-container');
    const form = container.querySelector('#add-user-form');

    container.querySelector('#add-user-btn')?.addEventListener('click', () => {
        formContainer?.classList.remove('hidden');
    });

    container.querySelector('#cancel-user-btn')?.addEventListener('click', () => {
        formContainer?.classList.add('hidden');
    });

    form?.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(e.target as HTMLFormElement);

        addUser({
            name: formData.get('name') as string,
            username: formData.get('username') as string,
            password: formData.get('password') as string,
            role: formData.get('role') as Role,
        });

        // Refresh
        window.history.replaceState({}, '', '/admin/users');
        const navEvent = new PopStateEvent('popstate');
        window.dispatchEvent(navEvent);
    });

    container.querySelectorAll('.delete-user-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (confirm('¿Seguro que quieres borrar este usuario?')) {
                const id = (e.target as HTMLElement).dataset.id!;
                deleteUser(id);
                // Refresh
                window.history.replaceState({}, '', '/admin/users');
                const navEvent = new PopStateEvent('popstate');
                window.dispatchEvent(navEvent);
            }
        });
    });

    return container;
}

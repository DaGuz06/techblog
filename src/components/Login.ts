import { login } from '../auth';
import { showToast } from './Toast';

export function createLogin(): HTMLElement {
  const section = document.createElement('section');
  section.className = 'flex min-h-full flex-col justify-center px-6 py-12 lg:px-8 bg-white dark:bg-neutral-950 h-screen';

  section.innerHTML = `
    <div class="sm:mx-auto sm:w-full sm:max-w-sm">
      <h2 class="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-neutral-900 dark:text-white">Inicia sesión</h2>
    </div>

    <div class="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
      <form class="space-y-6" action="#" method="POST">
        <div>
          <label for="username" class="block text-sm font-medium leading-6 text-neutral-900 dark:text-neutral-100">Usuario</label>
          <div class="mt-2">
            <input id="username" name="username" type="text" required class="block w-full rounded-md border-0 py-1.5 text-neutral-900 dark:text-white shadow-sm ring-1 ring-inset ring-neutral-300 dark:ring-neutral-700 placeholder:text-neutral-400 focus:ring-2 focus:ring-inset focus:ring-neutral-600 sm:text-sm sm:leading-6 bg-transparent px-3">
          </div>
        </div>

        <div>
          <div class="flex items-center justify-between">
            <label for="password" class="block text-sm font-medium leading-6 text-neutral-900 dark:text-neutral-100">Contraseña</label>
          </div>
          <div class="mt-2">
            <input id="password" name="password" type="password" autocomplete="current-password" required class="block w-full rounded-md border-0 py-1.5 text-neutral-900 dark:text-white shadow-sm ring-1 ring-inset ring-neutral-300 dark:ring-neutral-700 placeholder:text-neutral-400 focus:ring-2 focus:ring-inset focus:ring-neutral-600 sm:text-sm sm:leading-6 bg-transparent px-3">
          </div>
        </div>

        <div>
          <button type="submit" class="flex w-full justify-center rounded-md bg-neutral-900 dark:bg-white px-3 py-1.5 text-sm font-semibold leading-6 text-white dark:text-neutral-900 shadow-sm hover:bg-neutral-800 dark:hover:bg-neutral-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-600">Entrar</button>
        </div>
      </form>
    </div>
  `;

  const form = section.querySelector('form');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = (section.querySelector('#username') as HTMLInputElement).value;
    const password = (section.querySelector('#password') as HTMLInputElement).value;

    if (login(password, username)) {
      showToast('Sesión iniciada correctamente', 'success');
      setTimeout(() => {
        window.history.pushState({}, '', '/admin'); // Redirect to admin dashboard
        const navEvent = new PopStateEvent('popstate');
        window.dispatchEvent(navEvent);
      }, 500);
    } else {
      showToast('Credenciales incorrectas', 'error');
    }
  });

  return section;
}

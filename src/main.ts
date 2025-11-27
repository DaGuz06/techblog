import './style.css'
import { createHeader } from './components/Header'
import { createHero } from './components/Hero'
import { createBlogGrid } from './components/BlogGrid'
import { createFooter } from './components/Footer'
import { createCreatePost } from './components/CreatePost'
import { createLogin } from './components/Login'
import { createBlogPost } from './components/BlogPost'
import { createAdminLayout } from './components/AdminLayout'
import { createAdminDashboard } from './components/AdminDashboard'
import { createAdminPosts } from './components/AdminPosts'
import { createAdminUsers } from './components/AdminUsers'
import { isLoggedIn, hasRole } from './auth'
import { getPostById } from './data'

const app = document.querySelector<HTMLDivElement>('#app')!;

function updateSeo(title: string) {
  document.title = `${title} | TechBlog`;
}

function render() {
  app.innerHTML = `
    <div id="header-container"></div>
    <main id="main-content" class="min-h-screen flex flex-col">
      <!-- Content will be injected here -->
    </main>
    <footer id="footer-container"></footer>
  `;

  const mainContent = document.querySelector('#main-content');
  const path = window.location.pathname;
  const searchParams = new URLSearchParams(window.location.search);

  // Helper to render admin pages
  const renderAdminPage = (content: HTMLElement, activeTab: 'dashboard' | 'posts' | 'users') => {
    app.innerHTML = ''; // Clear everything for admin layout
    app.appendChild(createAdminLayout(content, activeTab));
    updateSeo('Admin Panel');
  };

  if (path.startsWith('/admin')) {
    if (!isLoggedIn()) {
      window.history.replaceState({}, '', '/login');
      render();
      return;
    }

    if (path === '/admin' || path === '/admin/') {
      renderAdminPage(createAdminDashboard(), 'dashboard');
    } else if (path === '/admin/posts') {
      renderAdminPage(createAdminPosts(), 'posts');
    } else if (path === '/admin/users') {
      if (!hasRole('admin')) {
        window.history.replaceState({}, '', '/admin');
        render(); // Redirect to dashboard if not admin
        return;
      }
      renderAdminPage(createAdminUsers(), 'users');
    } else {
      // 404 in admin
      renderAdminPage(createAdminDashboard(), 'dashboard');
    }
    return; // Stop here, don't render header/footer for admin
  }

  // Public Pages
  const headerContainer = document.querySelector('#header-container');
  headerContainer?.appendChild(createHeader());

  const footerContainer = document.querySelector('#footer-container');
  footerContainer?.appendChild(createFooter());

  if (path === '/new') {
    if (!isLoggedIn()) {
      window.history.replaceState({}, '', '/login');
      render();
      return;
    }
    mainContent?.appendChild(createCreatePost());
    updateSeo('Nuevo Post');
  } else if (path.startsWith('/edit/')) {
    if (!isLoggedIn()) {
      window.history.replaceState({}, '', '/login');
      render();
      return;
    }
    const id = parseInt(path.split('/')[2]);
    if (!isNaN(id)) {
      mainContent?.appendChild(createCreatePost(id));
      updateSeo('Editar Post');
    } else {
      window.history.replaceState({}, '', '/');
      render();
    }
  } else if (path === '/login') {
    if (isLoggedIn()) {
      window.history.replaceState({}, '', '/admin');
      render();
      return;
    }
    mainContent?.appendChild(createLogin());
    updateSeo('Login');
  } else if (path.startsWith('/post/')) {
    const id = parseInt(path.split('/')[2]);
    if (!isNaN(id)) {
      mainContent?.appendChild(createBlogPost(id));
      const post = getPostById(id);
      updateSeo(post?.title || 'Post');
    } else {
      window.history.replaceState({}, '', '/');
      render();
    }
  } else if (path.startsWith('/category/')) {
    const category = decodeURIComponent(path.split('/')[2]);
    const heroContainer = document.createElement('div');
    heroContainer.appendChild(createHero());
    mainContent?.appendChild(heroContainer);

    const blogGridContainer = document.createElement('div');
    blogGridContainer.appendChild(createBlogGrid({ category }));
    mainContent?.appendChild(blogGridContainer);
    updateSeo(category);
  } else {
    const heroContainer = document.createElement('div');
    heroContainer.appendChild(createHero());
    mainContent?.appendChild(heroContainer);

    const searchTerm = searchParams.get('search');
    const page = parseInt(searchParams.get('page') || '1');

    const blogGridContainer = document.createElement('div');
    blogGridContainer.appendChild(createBlogGrid({
      search: searchTerm || undefined,
      page: page
    }));
    mainContent?.appendChild(blogGridContainer);
    updateSeo('Inicio');
  }
}

// Handle navigation
window.addEventListener('popstate', render);

// Intercept clicks for client-side routing
document.addEventListener('click', (e) => {
  const target = e.target as HTMLElement;
  const anchor = target.closest('a');

  if (anchor && anchor.href.startsWith(window.location.origin)) {
    e.preventDefault();
    window.history.pushState({}, '', anchor.href);
    render();
  }
});

// Initial render
render();

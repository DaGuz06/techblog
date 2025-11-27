(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const l of n)if(l.type==="childList")for(const a of l.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function t(n){const l={};return n.integrity&&(l.integrity=n.integrity),n.referrerPolicy&&(l.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?l.credentials="include":n.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(n){if(n.ep)return;n.ep=!0;const l=t(n);fetch(n.href,l)}})();const pe=[],he=[{id:"1",username:"admin",password:"admin",name:"Administrador",role:"admin"}],I="blog_posts",M="blog_users";function T(){const r=localStorage.getItem(I);return r?JSON.parse(r):(localStorage.setItem(I,JSON.stringify(pe)),pe)}function je(){return T().filter(r=>r.status==="published")}function Ue(r){const e=T(),s=[{...r,id:Date.now(),date:new Date().toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}),status:r.status||"published",author:r.author||{name:"Usuario",role:"Editor"}},...e];localStorage.setItem(I,JSON.stringify(s))}function $e(r){const e=T(),t=e.findIndex(s=>s.id===r.id);t!==-1&&(e[t]=r,localStorage.setItem(I,JSON.stringify(e)))}function Te(r){const t=T().filter(s=>s.id!==r);localStorage.setItem(I,JSON.stringify(t))}function X(r){return T().find(t=>t.id===r)}function q(){const r=localStorage.getItem(M);return r?JSON.parse(r):(localStorage.setItem(M,JSON.stringify(he)),he)}function De(r){const e=q(),t={...r,id:Date.now().toString()};localStorage.setItem(M,JSON.stringify([...e,t]))}function He(r){const e=q();if(e.find(n=>n.id===r)?.username==="admin")return;const s=e.filter(n=>n.id!==r);localStorage.setItem(M,JSON.stringify(s))}function Oe(r){return q().find(e=>e.username===r)}const K="auth_user";function H(){const r=sessionStorage.getItem(K);return r?JSON.parse(r):null}function A(){return H()!==null}function Y(r){const e=H();return e?r==="admin"?e.role==="admin":r==="editor"?e.role==="admin"||e.role==="editor":!1:!1}function Ze(r,e="admin"){const t=Oe(e);return t&&t.password===r?(sessionStorage.setItem(K,JSON.stringify(t)),!0):!1}function Ee(){sessionStorage.removeItem(K),window.location.href="/"}function Ge(){const r=document.createElement("header");r.className="sticky top-0 z-50 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-xl border-b border-neutral-200/50 dark:border-neutral-800/50 transition-all duration-300";const e=A();r.innerHTML=`
    <nav class="container-custom flex items-center justify-between h-20" aria-label="Global">
      <div class="flex lg:flex-1">
        <a href="/" class="text-2xl font-bold tracking-tighter text-neutral-900 dark:text-white hover:opacity-80 transition-opacity" id="nav-home">
          TechBlog<span class="text-neutral-400">.</span>
        </a>
      </div>
      <div class="flex gap-x-8 items-center">
        <a href="/" class="text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors" id="nav-home-link">Home</a>
        
        ${e?`
          <a href="/admin" class="text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors" id="nav-admin">Admin</a>
          <a href="/new" class="text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors" id="nav-new-post">New Post</a>
          <button id="logout-btn" class="text-sm font-medium text-red-600 hover:text-red-800 transition-colors">Logout</button>
        `:`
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
  `;const t=r.querySelector("#theme-toggle"),s=r.querySelector("#logout-btn");function n(){document.documentElement.classList.toggle("dark"),localStorage.setItem("theme",document.documentElement.classList.contains("dark")?"dark":"light")}return t?.addEventListener("click",n),s?.addEventListener("click",()=>{Ee()}),localStorage.theme==="dark"||!("theme"in localStorage)&&window.matchMedia("(prefers-color-scheme: dark)").matches?document.documentElement.classList.add("dark"):document.documentElement.classList.remove("dark"),r}function ge(){const r=document.createElement("section");return r.className="py-32 sm:py-48 relative overflow-hidden",r.innerHTML=`
    <div class="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,theme(colors.indigo.100),white)] dark:bg-[radial-gradient(45rem_50rem_at_top,theme(colors.indigo.900),theme(colors.neutral.950))] opacity-20"></div>
    <div class="container-custom text-center">
      <h1 class="text-5xl font-bold tracking-tighter text-neutral-900 dark:text-white sm:text-7xl mb-8 leading-[1.1]">
        Explorando el futuro <br class="hidden sm:block" /> de la tecnología.
      </h1>
      <p class="text-xl leading-8 text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto font-light">
        Un espacio dedicado a la ciberseguridad, redes y desarrollo. <br /> Sin distracciones, solo contenido de calidad.
      </p>
    </div>
  `,r}const Q=6;function xe(r){const e=document.createElement("section");e.className="py-20",e.id="blog-posts";let t=je();if(r?.category&&(t=t.filter(c=>c.category===r.category)),r?.search){const c=r.search.toLowerCase();t=t.filter(d=>d.title.toLowerCase().includes(c)||d.excerpt.toLowerCase().includes(c))}const s=r?.page||1,n=t.length,l=Math.ceil(n/Q),a=t.slice((s-1)*Q,s*Q);if(t.length===0)return e.innerHTML=`
      <div class="container-custom text-center py-20">
        <p class="text-neutral-500 dark:text-neutral-400 text-lg">No se encontraron publicaciones.</p>
        ${r?.category||r?.search?'<a href="/" class="text-sm font-medium text-neutral-900 dark:text-white underline mt-4 inline-block hover:opacity-80">Ver todas</a>':""}
      </div>
    `,e;const o=a.map(c=>`
    <article class="group relative flex flex-col items-start justify-between p-6 sm:p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 hover:border-neutral-200 dark:hover:border-neutral-700 hover:shadow-xl hover:shadow-neutral-900/5 dark:hover:shadow-white/5 transition-all duration-300">
      
      ${c.imageUrl?`
        <div class="w-full aspect-[2/1] mb-6 rounded-2xl overflow-hidden bg-neutral-100 dark:bg-neutral-800">
          <img src="${c.imageUrl}" alt="${c.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
        </div>
      `:""}

      <div class="flex items-center gap-x-4 text-xs mb-4 w-full">
        <time datetime="${c.date}" class="text-neutral-500 dark:text-neutral-500 font-mono">${c.date}</time>
        <span class="text-neutral-300 dark:text-neutral-700">/</span>
        <a href="/category/${c.category}" class="relative z-10 font-medium text-neutral-900 dark:text-white uppercase tracking-wider text-[10px] hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">${c.category}</a>
      </div>
      
      <div class="group relative">
        <h3 class="text-2xl font-bold leading-tight text-neutral-900 dark:text-white group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors mb-3">
          <a href="/post/${c.id}">
            <span class="absolute inset-0"></span>
            ${c.title}
          </a>
        </h3>
        <p class="text-base leading-relaxed text-neutral-600 dark:text-neutral-400 line-clamp-3">${c.excerpt}</p>
      </div>
      
      <div class="mt-6 flex items-center gap-x-4 border-t border-neutral-100 dark:border-neutral-800 pt-6 w-full">
         <div class="h-8 w-8 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-xs font-bold text-neutral-500">
             ${c.author.name.charAt(0)}
         </div>
         <div class="text-sm leading-6">
            <p class="font-semibold text-neutral-900 dark:text-white">
                ${c.author.name}
            </p>
         </div>
      </div>
    </article>
  `).join("");e.innerHTML=`
    <div class="container-custom">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between mb-16 gap-y-6">
        <h2 class="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
          ${r?.category?`Categoría: ${r.category}`:r?.search?`Resultados para: "${r.search}"`:"Últimas Publicaciones"}
        </h2>
        
        <div class="relative group">
           <input type="text" id="search-input" placeholder="Buscar..." class="pl-10 pr-4 py-2.5 text-sm bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-full focus:outline-none focus:border-neutral-900 dark:focus:border-neutral-100 focus:ring-1 focus:ring-neutral-900 dark:focus:ring-neutral-100 w-full sm:w-72 transition-all" value="${r?.search||""}">
           <svg class="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-neutral-900 dark:group-focus-within:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
        </div>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        ${o}
      </div>

      <!-- Pagination Controls -->
      ${l>1?`
        <div class="flex justify-center items-center gap-4">
          ${s>1?`
            <button class="px-4 py-2 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white border border-neutral-200 dark:border-neutral-800 rounded-lg transition-colors" id="prev-page">
              &larr; Anterior
            </button>
          `:""}
          
          <span class="text-sm text-neutral-500 dark:text-neutral-500">
            Página ${s} de ${l}
          </span>

          ${s<l?`
            <button class="px-4 py-2 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white border border-neutral-200 dark:border-neutral-800 rounded-lg transition-colors" id="next-page">
              Siguiente &rarr;
            </button>
          `:""}
        </div>
      `:""}
    </div>
  `;const i=e.querySelector("#search-input");return i?.addEventListener("keydown",c=>{if(c.key==="Enter"){const d=i.value;d?window.history.pushState({},"",`/?search=${encodeURIComponent(d)}`):window.history.pushState({},"","/");const h=new PopStateEvent("popstate");window.dispatchEvent(h)}}),e.querySelector("#prev-page")?.addEventListener("click",()=>{const c=new URL(window.location.href);c.searchParams.set("page",(s-1).toString()),window.history.pushState({},"",c.toString()),window.dispatchEvent(new PopStateEvent("popstate"))}),e.querySelector("#next-page")?.addEventListener("click",()=>{const c=new URL(window.location.href);c.searchParams.set("page",(s+1).toString()),window.history.pushState({},"",c.toString()),window.dispatchEvent(new PopStateEvent("popstate"))}),e}function Qe(){const r=document.createElement("footer");return r.className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 mt-auto",r.innerHTML=`
    <div class="mx-auto max-w-7xl px-6 py-12 md:flex md:items-center md:justify-between lg:px-8">
      <div class="flex justify-center space-x-6 md:order-2">
        <a href="#" class="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300">
          <span class="sr-only">Facebook</span>
          <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path fill-rule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clip-rule="evenodd" />
          </svg>
        </a>
        <a href="#" class="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300">
          <span class="sr-only">Instagram</span>
          <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path fill-rule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 014.18 3.388c.636-.247 1.363-.416 2.427-.465C7.674 2.012 8.029 2 10.422 2h1.893l.005.001C12.319 2 12.317 2 12.315 2zM12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.162a3.999 3.999 0 110-7.998 3.999 3.999 0 010 7.998zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" clip-rule="evenodd" />
          </svg>
        </a>
        <a href="#" class="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300">
          <span class="sr-only">Twitter</span>
          <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
          </svg>
        </a>
        <a href="#" class="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300">
          <span class="sr-only">GitHub</span>
          <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd" />
          </svg>
        </a>
      </div>
      <div class="mt-8 md:order-1 md:mt-0">
        <p class="text-center text-xs leading-5 text-gray-500 dark:text-gray-400">&copy; 2025 TechBlog, Inc. Todos los derechos reservados.</p>
      </div>
    </div>
  `,r}function N(r,e="success"){const t=document.createElement("div");t.className=`fixed bottom-4 right-4 px-6 py-3 rounded-lg shadow-lg transform transition-all duration-300 translate-y-10 opacity-0 z-50 flex items-center gap-2 ${e==="success"?"bg-neutral-900 dark:bg-white text-white dark:text-neutral-900":"bg-red-600 text-white"}`,t.innerHTML=`
    ${e==="success"?'<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>':'<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>'}
    <span class="font-medium text-sm">${r}</span>
  `,document.body.appendChild(t),requestAnimationFrame(()=>{t.classList.remove("translate-y-10","opacity-0")}),setTimeout(()=>{t.classList.add("translate-y-10","opacity-0"),setTimeout(()=>{document.body.removeChild(t)},300)},3e3)}function me(r){const e=document.createElement("section");e.className="py-20 min-h-screen bg-neutral-50 dark:bg-neutral-900/50";const t=r!==void 0,s=t?X(r):void 0,n=H();return t&&!s?(e.innerHTML=`
      <div class="container-custom text-center pt-20">
        <h2 class="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white mb-4">Post no encontrado</h2>
        <a href="/admin" class="text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white underline">Volver al panel</a>
      </div>
    `,e):(e.innerHTML=`
    <div class="container-custom max-w-2xl">
      <div class="mb-10">
        <h2 class="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white mb-2">${t?"Editar Publicación":"Nueva Publicación"}</h2>
        <p class="text-neutral-500 dark:text-neutral-400">Comparte tus conocimientos con la comunidad.</p>
      </div>
      
      <form id="create-post-form" class="space-y-8 bg-white dark:bg-neutral-900 p-8 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-800">
        
        <!-- Title -->
        <div>
          <label for="title" class="block text-sm font-medium leading-6 text-neutral-900 dark:text-neutral-100 mb-2">Título</label>
          <input type="text" name="title" id="title" required 
            class="w-full px-4 py-3 rounded-lg bg-neutral-50 dark:bg-neutral-800 border-0 text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white transition-all" 
            placeholder="Escribe un título atractivo" value="${s?.title||""}">
        </div>

        <!-- Image URL -->
        <div>
          <label for="imageUrl" class="block text-sm font-medium leading-6 text-neutral-900 dark:text-neutral-100 mb-2">URL de la Imagen (Opcional)</label>
          <input type="url" name="imageUrl" id="imageUrl" 
            class="w-full px-4 py-3 rounded-lg bg-neutral-50 dark:bg-neutral-800 border-0 text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white transition-all" 
            placeholder="https://ejemplo.com/imagen.jpg" value="${s?.imageUrl||""}">
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <!-- Category -->
            <div>
            <label for="category" class="block text-sm font-medium leading-6 text-neutral-900 dark:text-neutral-100 mb-2">Categoría</label>
            <div class="relative">
                <select id="category" name="category" class="w-full px-4 py-3 rounded-lg bg-neutral-50 dark:bg-neutral-800 border-0 text-neutral-900 dark:text-white focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white transition-all appearance-none">
                <option value="Noticias" ${s?.category==="Noticias"?"selected":""}>Noticias</option>
                <option value="Ciberseguridad" ${s?.category==="Ciberseguridad"?"selected":""}>Ciberseguridad</option>
                <option value="Redes" ${s?.category==="Redes"?"selected":""}>Redes</option>
                <option value="Desarrollo" ${s?.category==="Desarrollo"?"selected":""}>Desarrollo</option>
                <option value="Tutoriales" ${s?.category==="Tutoriales"?"selected":""}>Tutoriales</option>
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
                <option value="published" ${s?.status==="published"?"selected":""}>Publicado</option>
                <option value="draft" ${s?.status==="draft"?"selected":""}>Borrador</option>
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
            placeholder="Breve descripción del artículo">${s?.excerpt||""}</textarea>
        </div>

        <!-- Content -->
        <div>
          <label for="content" class="block text-sm font-medium leading-6 text-neutral-900 dark:text-neutral-100 mb-2">Contenido</label>
          <textarea id="content" name="content" rows="12" required 
            class="w-full px-4 py-3 rounded-lg bg-neutral-50 dark:bg-neutral-800 border-0 text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white transition-all resize-y font-mono text-sm" 
            placeholder="Escribe tu artículo aquí...">${s?.content||""}</textarea>
        </div>

        <!-- Actions -->
        <div class="flex items-center justify-end gap-x-4 pt-4 border-t border-neutral-100 dark:border-neutral-800">
          <button type="button" class="px-6 py-2.5 rounded-lg text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors" onclick="window.location.href='/admin'">Cancelar</button>
          <button type="submit" class="px-6 py-2.5 rounded-lg text-sm font-medium bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:opacity-90 transition-opacity shadow-lg shadow-neutral-900/20 dark:shadow-white/20">${t?"Guardar Cambios":"Guardar Post"}</button>
        </div>
      </form>
    </div>
  `,e.querySelector("form")?.addEventListener("submit",l=>{l.preventDefault();const a=new FormData(l.target),o={title:a.get("title"),category:a.get("category"),excerpt:a.get("excerpt"),content:a.get("content"),imageUrl:a.get("imageUrl")||void 0,status:a.get("status")};t&&s?($e({...s,...o}),N("Post actualizado correctamente")):(Ue({...o,author:{name:n?.name||"Usuario",role:n?.role||"Editor"}}),N("Post creado correctamente")),setTimeout(()=>{window.history.pushState({},"","/admin/posts");const i=new PopStateEvent("popstate");window.dispatchEvent(i)},1e3)}),e)}function Fe(){const r=document.createElement("section");return r.className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8 bg-white dark:bg-neutral-950 h-screen",r.innerHTML=`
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
  `,r.querySelector("form")?.addEventListener("submit",t=>{t.preventDefault();const s=r.querySelector("#username").value,n=r.querySelector("#password").value;Ze(n,s)?(N("Sesión iniciada correctamente","success"),setTimeout(()=>{window.history.pushState({},"","/admin");const l=new PopStateEvent("popstate");window.dispatchEvent(l)},500)):N("Credenciales incorrectas","error")}),r}function ee(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var E=ee();function Re(r){E=r}var z={exec:()=>null};function u(r,e=""){let t=typeof r=="string"?r:r.source,s={replace:(n,l)=>{let a=typeof l=="string"?l:l.source;return a=a.replace(f.caret,"$1"),t=t.replace(n,a),s},getRegex:()=>new RegExp(t,e)};return s}var Je=(()=>{try{return!!new RegExp("(?<=1)(?<!1)")}catch{return!1}})(),f={codeRemoveIndent:/^(?: {1,4}| {0,3}\t)/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,listReplaceTabs:/^\t+/,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\] +\S/,listReplaceTask:/^\[[ xX]\] +/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,unescapeTest:/&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:r=>new RegExp(`^( {0,3}${r})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:r=>new RegExp(`^ {0,${Math.min(3,r-1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),hrRegex:r=>new RegExp(`^ {0,${Math.min(3,r-1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),fencesBeginRegex:r=>new RegExp(`^ {0,${Math.min(3,r-1)}}(?:\`\`\`|~~~)`),headingBeginRegex:r=>new RegExp(`^ {0,${Math.min(3,r-1)}}#`),htmlBeginRegex:r=>new RegExp(`^ {0,${Math.min(3,r-1)}}<(?:[a-z].*>|!--)`,"i")},We=/^(?:[ \t]*(?:\n|$))+/,Ve=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,Xe=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,B=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,Ke=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,te=/(?:[*+-]|\d{1,9}[.)])/,Ce=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/,Pe=u(Ce).replace(/bull/g,te).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,"").getRegex(),Ye=u(Ce).replace(/bull/g,te).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),re=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/,et=/^[^\n]+/,ne=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/,tt=u(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",ne).replace("title",/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),rt=u(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g,te).getRegex(),O="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",se=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,nt=u("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",se).replace("tag",O).replace("attribute",/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),Ae=u(re).replace("hr",B).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",O).getRegex(),st=u(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph",Ae).getRegex(),ae={blockquote:st,code:Ve,def:tt,fences:Xe,heading:Ke,hr:B,html:nt,lheading:Pe,list:rt,newline:We,paragraph:Ae,table:z,text:et},fe=u("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",B).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",O).getRegex(),at={...ae,lheading:Ye,table:fe,paragraph:u(re).replace("hr",B).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",fe).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",O).getRegex()},lt={...ae,html:u(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment",se).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:z,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:u(re).replace("hr",B).replace("heading",` *#{1,6} *[^
]`).replace("lheading",Pe).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").getRegex()},it=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,ot=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,Le=/^( {2,}|\\)\n(?!\s*$)/,ct=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,Z=/[\p{P}\p{S}]/u,le=/[\s\p{P}\p{S}]/u,ze=/[^\s\p{P}\p{S}]/u,dt=u(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,le).getRegex(),Ie=/(?!~)[\p{P}\p{S}]/u,ut=/(?!~)[\s\p{P}\p{S}]/u,pt=/(?:[^\s\p{P}\p{S}]|~)/u,ht=u(/link|precode-code|html/,"g").replace("link",/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-",Je?"(?<!`)()":"(^^|[^`])").replace("code",/(?<b>`+)[^`]+\k<b>(?!`)/).replace("html",/<(?! )[^<>]*?>/).getRegex(),qe=/^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/,gt=u(qe,"u").replace(/punct/g,Z).getRegex(),xt=u(qe,"u").replace(/punct/g,Ie).getRegex(),Be="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",mt=u(Be,"gu").replace(/notPunctSpace/g,ze).replace(/punctSpace/g,le).replace(/punct/g,Z).getRegex(),ft=u(Be,"gu").replace(/notPunctSpace/g,pt).replace(/punctSpace/g,ut).replace(/punct/g,Ie).getRegex(),kt=u("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,ze).replace(/punctSpace/g,le).replace(/punct/g,Z).getRegex(),bt=u(/\\(punct)/,"gu").replace(/punct/g,Z).getRegex(),wt=u(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),vt=u(se).replace("(?:-->|$)","-->").getRegex(),yt=u("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",vt).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),j=/(?:\[(?:\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+[^`]*?`+(?!`)|[^\[\]\\`])*?/,St=u(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label",j).replace("href",/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title",/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),_e=u(/^!?\[(label)\]\[(ref)\]/).replace("label",j).replace("ref",ne).getRegex(),Me=u(/^!?\[(ref)\](?:\[\])?/).replace("ref",ne).getRegex(),$t=u("reflink|nolink(?!\\()","g").replace("reflink",_e).replace("nolink",Me).getRegex(),ke=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,ie={_backpedal:z,anyPunctuation:bt,autolink:wt,blockSkip:ht,br:Le,code:ot,del:z,emStrongLDelim:gt,emStrongRDelimAst:mt,emStrongRDelimUnd:kt,escape:it,link:St,nolink:Me,punctuation:dt,reflink:_e,reflinkSearch:$t,tag:yt,text:ct,url:z},Tt={...ie,link:u(/^!?\[(label)\]\((.*?)\)/).replace("label",j).getRegex(),reflink:u(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",j).getRegex()},J={...ie,emStrongRDelimAst:ft,emStrongLDelim:xt,url:u(/^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("protocol",ke).replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:u(/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/).replace("protocol",ke).getRegex()},Et={...J,br:u(Le).replace("{2,}","*").getRegex(),text:u(J.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},_={normal:ae,gfm:at,pedantic:lt},C={normal:ie,gfm:J,breaks:Et,pedantic:Tt},Rt={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},be=r=>Rt[r];function y(r,e){if(e){if(f.escapeTest.test(r))return r.replace(f.escapeReplace,be)}else if(f.escapeTestNoEncode.test(r))return r.replace(f.escapeReplaceNoEncode,be);return r}function we(r){try{r=encodeURI(r).replace(f.percentDecode,"%")}catch{return null}return r}function ve(r,e){let t=r.replace(f.findPipe,(l,a,o)=>{let i=!1,c=a;for(;--c>=0&&o[c]==="\\";)i=!i;return i?"|":" |"}),s=t.split(f.splitPipe),n=0;if(s[0].trim()||s.shift(),s.length>0&&!s.at(-1)?.trim()&&s.pop(),e)if(s.length>e)s.splice(e);else for(;s.length<e;)s.push("");for(;n<s.length;n++)s[n]=s[n].trim().replace(f.slashPipe,"|");return s}function P(r,e,t){let s=r.length;if(s===0)return"";let n=0;for(;n<s&&r.charAt(s-n-1)===e;)n++;return r.slice(0,s-n)}function Ct(r,e){if(r.indexOf(e[1])===-1)return-1;let t=0;for(let s=0;s<r.length;s++)if(r[s]==="\\")s++;else if(r[s]===e[0])t++;else if(r[s]===e[1]&&(t--,t<0))return s;return t>0?-2:-1}function ye(r,e,t,s,n){let l=e.href,a=e.title||null,o=r[1].replace(n.other.outputLinkReplace,"$1");s.state.inLink=!0;let i={type:r[0].charAt(0)==="!"?"image":"link",raw:t,href:l,title:a,text:o,tokens:s.inlineTokens(o)};return s.state.inLink=!1,i}function Pt(r,e,t){let s=r.match(t.other.indentCodeCompensation);if(s===null)return e;let n=s[1];return e.split(`
`).map(l=>{let a=l.match(t.other.beginningSpace);if(a===null)return l;let[o]=a;return o.length>=n.length?l.slice(n.length):l}).join(`
`)}var U=class{options;rules;lexer;constructor(r){this.options=r||E}space(r){let e=this.rules.block.newline.exec(r);if(e&&e[0].length>0)return{type:"space",raw:e[0]}}code(r){let e=this.rules.block.code.exec(r);if(e){let t=e[0].replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:e[0],codeBlockStyle:"indented",text:this.options.pedantic?t:P(t,`
`)}}}fences(r){let e=this.rules.block.fences.exec(r);if(e){let t=e[0],s=Pt(t,e[3]||"",this.rules);return{type:"code",raw:t,lang:e[2]?e[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):e[2],text:s}}}heading(r){let e=this.rules.block.heading.exec(r);if(e){let t=e[2].trim();if(this.rules.other.endingHash.test(t)){let s=P(t,"#");(this.options.pedantic||!s||this.rules.other.endingSpaceChar.test(s))&&(t=s.trim())}return{type:"heading",raw:e[0],depth:e[1].length,text:t,tokens:this.lexer.inline(t)}}}hr(r){let e=this.rules.block.hr.exec(r);if(e)return{type:"hr",raw:P(e[0],`
`)}}blockquote(r){let e=this.rules.block.blockquote.exec(r);if(e){let t=P(e[0],`
`).split(`
`),s="",n="",l=[];for(;t.length>0;){let a=!1,o=[],i;for(i=0;i<t.length;i++)if(this.rules.other.blockquoteStart.test(t[i]))o.push(t[i]),a=!0;else if(!a)o.push(t[i]);else break;t=t.slice(i);let c=o.join(`
`),d=c.replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");s=s?`${s}
${c}`:c,n=n?`${n}
${d}`:d;let h=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(d,l,!0),this.lexer.state.top=h,t.length===0)break;let p=l.at(-1);if(p?.type==="code")break;if(p?.type==="blockquote"){let m=p,x=m.raw+`
`+t.join(`
`),k=this.blockquote(x);l[l.length-1]=k,s=s.substring(0,s.length-m.raw.length)+k.raw,n=n.substring(0,n.length-m.text.length)+k.text;break}else if(p?.type==="list"){let m=p,x=m.raw+`
`+t.join(`
`),k=this.list(x);l[l.length-1]=k,s=s.substring(0,s.length-p.raw.length)+k.raw,n=n.substring(0,n.length-m.raw.length)+k.raw,t=x.substring(l.at(-1).raw.length).split(`
`);continue}}return{type:"blockquote",raw:s,tokens:l,text:n}}}list(r){let e=this.rules.block.list.exec(r);if(e){let t=e[1].trim(),s=t.length>1,n={type:"list",raw:"",ordered:s,start:s?+t.slice(0,-1):"",loose:!1,items:[]};t=s?`\\d{1,9}\\${t.slice(-1)}`:`\\${t}`,this.options.pedantic&&(t=s?t:"[*+-]");let l=this.rules.other.listItemRegex(t),a=!1;for(;r;){let i=!1,c="",d="";if(!(e=l.exec(r))||this.rules.block.hr.test(r))break;c=e[0],r=r.substring(c.length);let h=e[2].split(`
`,1)[0].replace(this.rules.other.listReplaceTabs,k=>" ".repeat(3*k.length)),p=r.split(`
`,1)[0],m=!h.trim(),x=0;if(this.options.pedantic?(x=2,d=h.trimStart()):m?x=e[1].length+1:(x=e[2].search(this.rules.other.nonSpaceChar),x=x>4?1:x,d=h.slice(x),x+=e[1].length),m&&this.rules.other.blankLine.test(p)&&(c+=p+`
`,r=r.substring(p.length+1),i=!0),!i){let k=this.rules.other.nextBulletRegex(x),ce=this.rules.other.hrRegex(x),de=this.rules.other.fencesBeginRegex(x),ue=this.rules.other.headingBeginRegex(x),Ne=this.rules.other.htmlBeginRegex(x);for(;r;){let G=r.split(`
`,1)[0],R;if(p=G,this.options.pedantic?(p=p.replace(this.rules.other.listReplaceNesting,"  "),R=p):R=p.replace(this.rules.other.tabCharGlobal,"    "),de.test(p)||ue.test(p)||Ne.test(p)||k.test(p)||ce.test(p))break;if(R.search(this.rules.other.nonSpaceChar)>=x||!p.trim())d+=`
`+R.slice(x);else{if(m||h.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4||de.test(h)||ue.test(h)||ce.test(h))break;d+=`
`+p}!m&&!p.trim()&&(m=!0),c+=G+`
`,r=r.substring(G.length+1),h=R.slice(x)}}n.loose||(a?n.loose=!0:this.rules.other.doubleBlankLine.test(c)&&(a=!0)),n.items.push({type:"list_item",raw:c,task:!!this.options.gfm&&this.rules.other.listIsTask.test(d),loose:!1,text:d,tokens:[]}),n.raw+=c}let o=n.items.at(-1);if(o)o.raw=o.raw.trimEnd(),o.text=o.text.trimEnd();else return;n.raw=n.raw.trimEnd();for(let i of n.items){if(this.lexer.state.top=!1,i.tokens=this.lexer.blockTokens(i.text,[]),i.task){if(i.text=i.text.replace(this.rules.other.listReplaceTask,""),i.tokens[0]?.type==="text"||i.tokens[0]?.type==="paragraph"){i.tokens[0].raw=i.tokens[0].raw.replace(this.rules.other.listReplaceTask,""),i.tokens[0].text=i.tokens[0].text.replace(this.rules.other.listReplaceTask,"");for(let d=this.lexer.inlineQueue.length-1;d>=0;d--)if(this.rules.other.listIsTask.test(this.lexer.inlineQueue[d].src)){this.lexer.inlineQueue[d].src=this.lexer.inlineQueue[d].src.replace(this.rules.other.listReplaceTask,"");break}}let c=this.rules.other.listTaskCheckbox.exec(i.raw);if(c){let d={type:"checkbox",raw:c[0]+" ",checked:c[0]!=="[ ]"};i.checked=d.checked,n.loose?i.tokens[0]&&["paragraph","text"].includes(i.tokens[0].type)&&"tokens"in i.tokens[0]&&i.tokens[0].tokens?(i.tokens[0].raw=d.raw+i.tokens[0].raw,i.tokens[0].text=d.raw+i.tokens[0].text,i.tokens[0].tokens.unshift(d)):i.tokens.unshift({type:"paragraph",raw:d.raw,text:d.raw,tokens:[d]}):i.tokens.unshift(d)}}if(!n.loose){let c=i.tokens.filter(h=>h.type==="space"),d=c.length>0&&c.some(h=>this.rules.other.anyLine.test(h.raw));n.loose=d}}if(n.loose)for(let i of n.items){i.loose=!0;for(let c of i.tokens)c.type==="text"&&(c.type="paragraph")}return n}}html(r){let e=this.rules.block.html.exec(r);if(e)return{type:"html",block:!0,raw:e[0],pre:e[1]==="pre"||e[1]==="script"||e[1]==="style",text:e[0]}}def(r){let e=this.rules.block.def.exec(r);if(e){let t=e[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal," "),s=e[2]?e[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",n=e[3]?e[3].substring(1,e[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):e[3];return{type:"def",tag:t,raw:e[0],href:s,title:n}}}table(r){let e=this.rules.block.table.exec(r);if(!e||!this.rules.other.tableDelimiter.test(e[2]))return;let t=ve(e[1]),s=e[2].replace(this.rules.other.tableAlignChars,"").split("|"),n=e[3]?.trim()?e[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],l={type:"table",raw:e[0],header:[],align:[],rows:[]};if(t.length===s.length){for(let a of s)this.rules.other.tableAlignRight.test(a)?l.align.push("right"):this.rules.other.tableAlignCenter.test(a)?l.align.push("center"):this.rules.other.tableAlignLeft.test(a)?l.align.push("left"):l.align.push(null);for(let a=0;a<t.length;a++)l.header.push({text:t[a],tokens:this.lexer.inline(t[a]),header:!0,align:l.align[a]});for(let a of n)l.rows.push(ve(a,l.header.length).map((o,i)=>({text:o,tokens:this.lexer.inline(o),header:!1,align:l.align[i]})));return l}}lheading(r){let e=this.rules.block.lheading.exec(r);if(e)return{type:"heading",raw:e[0],depth:e[2].charAt(0)==="="?1:2,text:e[1],tokens:this.lexer.inline(e[1])}}paragraph(r){let e=this.rules.block.paragraph.exec(r);if(e){let t=e[1].charAt(e[1].length-1)===`
`?e[1].slice(0,-1):e[1];return{type:"paragraph",raw:e[0],text:t,tokens:this.lexer.inline(t)}}}text(r){let e=this.rules.block.text.exec(r);if(e)return{type:"text",raw:e[0],text:e[0],tokens:this.lexer.inline(e[0])}}escape(r){let e=this.rules.inline.escape.exec(r);if(e)return{type:"escape",raw:e[0],text:e[1]}}tag(r){let e=this.rules.inline.tag.exec(r);if(e)return!this.lexer.state.inLink&&this.rules.other.startATag.test(e[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(e[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(e[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(e[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:e[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:e[0]}}link(r){let e=this.rules.inline.link.exec(r);if(e){let t=e[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(t)){if(!this.rules.other.endAngleBracket.test(t))return;let l=P(t.slice(0,-1),"\\");if((t.length-l.length)%2===0)return}else{let l=Ct(e[2],"()");if(l===-2)return;if(l>-1){let a=(e[0].indexOf("!")===0?5:4)+e[1].length+l;e[2]=e[2].substring(0,l),e[0]=e[0].substring(0,a).trim(),e[3]=""}}let s=e[2],n="";if(this.options.pedantic){let l=this.rules.other.pedanticHrefTitle.exec(s);l&&(s=l[1],n=l[3])}else n=e[3]?e[3].slice(1,-1):"";return s=s.trim(),this.rules.other.startAngleBracket.test(s)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(t)?s=s.slice(1):s=s.slice(1,-1)),ye(e,{href:s&&s.replace(this.rules.inline.anyPunctuation,"$1"),title:n&&n.replace(this.rules.inline.anyPunctuation,"$1")},e[0],this.lexer,this.rules)}}reflink(r,e){let t;if((t=this.rules.inline.reflink.exec(r))||(t=this.rules.inline.nolink.exec(r))){let s=(t[2]||t[1]).replace(this.rules.other.multipleSpaceGlobal," "),n=e[s.toLowerCase()];if(!n){let l=t[0].charAt(0);return{type:"text",raw:l,text:l}}return ye(t,n,t[0],this.lexer,this.rules)}}emStrong(r,e,t=""){let s=this.rules.inline.emStrongLDelim.exec(r);if(!(!s||s[3]&&t.match(this.rules.other.unicodeAlphaNumeric))&&(!(s[1]||s[2])||!t||this.rules.inline.punctuation.exec(t))){let n=[...s[0]].length-1,l,a,o=n,i=0,c=s[0][0]==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(c.lastIndex=0,e=e.slice(-1*r.length+n);(s=c.exec(e))!=null;){if(l=s[1]||s[2]||s[3]||s[4]||s[5]||s[6],!l)continue;if(a=[...l].length,s[3]||s[4]){o+=a;continue}else if((s[5]||s[6])&&n%3&&!((n+a)%3)){i+=a;continue}if(o-=a,o>0)continue;a=Math.min(a,a+o+i);let d=[...s[0]][0].length,h=r.slice(0,n+s.index+d+a);if(Math.min(n,a)%2){let m=h.slice(1,-1);return{type:"em",raw:h,text:m,tokens:this.lexer.inlineTokens(m)}}let p=h.slice(2,-2);return{type:"strong",raw:h,text:p,tokens:this.lexer.inlineTokens(p)}}}}codespan(r){let e=this.rules.inline.code.exec(r);if(e){let t=e[2].replace(this.rules.other.newLineCharGlobal," "),s=this.rules.other.nonSpaceChar.test(t),n=this.rules.other.startingSpaceChar.test(t)&&this.rules.other.endingSpaceChar.test(t);return s&&n&&(t=t.substring(1,t.length-1)),{type:"codespan",raw:e[0],text:t}}}br(r){let e=this.rules.inline.br.exec(r);if(e)return{type:"br",raw:e[0]}}del(r){let e=this.rules.inline.del.exec(r);if(e)return{type:"del",raw:e[0],text:e[2],tokens:this.lexer.inlineTokens(e[2])}}autolink(r){let e=this.rules.inline.autolink.exec(r);if(e){let t,s;return e[2]==="@"?(t=e[1],s="mailto:"+t):(t=e[1],s=t),{type:"link",raw:e[0],text:t,href:s,tokens:[{type:"text",raw:t,text:t}]}}}url(r){let e;if(e=this.rules.inline.url.exec(r)){let t,s;if(e[2]==="@")t=e[0],s="mailto:"+t;else{let n;do n=e[0],e[0]=this.rules.inline._backpedal.exec(e[0])?.[0]??"";while(n!==e[0]);t=e[0],e[1]==="www."?s="http://"+e[0]:s=e[0]}return{type:"link",raw:e[0],text:t,href:s,tokens:[{type:"text",raw:t,text:t}]}}}inlineText(r){let e=this.rules.inline.text.exec(r);if(e){let t=this.lexer.state.inRawBlock;return{type:"text",raw:e[0],text:e[0],escaped:t}}}},b=class W{tokens;options;state;inlineQueue;tokenizer;constructor(e){this.tokens=[],this.tokens.links=Object.create(null),this.options=e||E,this.options.tokenizer=this.options.tokenizer||new U,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,top:!0};let t={other:f,block:_.normal,inline:C.normal};this.options.pedantic?(t.block=_.pedantic,t.inline=C.pedantic):this.options.gfm&&(t.block=_.gfm,this.options.breaks?t.inline=C.breaks:t.inline=C.gfm),this.tokenizer.rules=t}static get rules(){return{block:_,inline:C}}static lex(e,t){return new W(t).lex(e)}static lexInline(e,t){return new W(t).inlineTokens(e)}lex(e){e=e.replace(f.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let t=0;t<this.inlineQueue.length;t++){let s=this.inlineQueue[t];this.inlineTokens(s.src,s.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,t=[],s=!1){for(this.options.pedantic&&(e=e.replace(f.tabCharGlobal,"    ").replace(f.spaceLine,""));e;){let n;if(this.options.extensions?.block?.some(a=>(n=a.call({lexer:this},e,t))?(e=e.substring(n.raw.length),t.push(n),!0):!1))continue;if(n=this.tokenizer.space(e)){e=e.substring(n.raw.length);let a=t.at(-1);n.raw.length===1&&a!==void 0?a.raw+=`
`:t.push(n);continue}if(n=this.tokenizer.code(e)){e=e.substring(n.raw.length);let a=t.at(-1);a?.type==="paragraph"||a?.type==="text"?(a.raw+=(a.raw.endsWith(`
`)?"":`
`)+n.raw,a.text+=`
`+n.text,this.inlineQueue.at(-1).src=a.text):t.push(n);continue}if(n=this.tokenizer.fences(e)){e=e.substring(n.raw.length),t.push(n);continue}if(n=this.tokenizer.heading(e)){e=e.substring(n.raw.length),t.push(n);continue}if(n=this.tokenizer.hr(e)){e=e.substring(n.raw.length),t.push(n);continue}if(n=this.tokenizer.blockquote(e)){e=e.substring(n.raw.length),t.push(n);continue}if(n=this.tokenizer.list(e)){e=e.substring(n.raw.length),t.push(n);continue}if(n=this.tokenizer.html(e)){e=e.substring(n.raw.length),t.push(n);continue}if(n=this.tokenizer.def(e)){e=e.substring(n.raw.length);let a=t.at(-1);a?.type==="paragraph"||a?.type==="text"?(a.raw+=(a.raw.endsWith(`
`)?"":`
`)+n.raw,a.text+=`
`+n.raw,this.inlineQueue.at(-1).src=a.text):this.tokens.links[n.tag]||(this.tokens.links[n.tag]={href:n.href,title:n.title},t.push(n));continue}if(n=this.tokenizer.table(e)){e=e.substring(n.raw.length),t.push(n);continue}if(n=this.tokenizer.lheading(e)){e=e.substring(n.raw.length),t.push(n);continue}let l=e;if(this.options.extensions?.startBlock){let a=1/0,o=e.slice(1),i;this.options.extensions.startBlock.forEach(c=>{i=c.call({lexer:this},o),typeof i=="number"&&i>=0&&(a=Math.min(a,i))}),a<1/0&&a>=0&&(l=e.substring(0,a+1))}if(this.state.top&&(n=this.tokenizer.paragraph(l))){let a=t.at(-1);s&&a?.type==="paragraph"?(a.raw+=(a.raw.endsWith(`
`)?"":`
`)+n.raw,a.text+=`
`+n.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=a.text):t.push(n),s=l.length!==e.length,e=e.substring(n.raw.length);continue}if(n=this.tokenizer.text(e)){e=e.substring(n.raw.length);let a=t.at(-1);a?.type==="text"?(a.raw+=(a.raw.endsWith(`
`)?"":`
`)+n.raw,a.text+=`
`+n.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=a.text):t.push(n);continue}if(e){let a="Infinite loop on byte: "+e.charCodeAt(0);if(this.options.silent){console.error(a);break}else throw new Error(a)}}return this.state.top=!0,t}inline(e,t=[]){return this.inlineQueue.push({src:e,tokens:t}),t}inlineTokens(e,t=[]){let s=e,n=null;if(this.tokens.links){let i=Object.keys(this.tokens.links);if(i.length>0)for(;(n=this.tokenizer.rules.inline.reflinkSearch.exec(s))!=null;)i.includes(n[0].slice(n[0].lastIndexOf("[")+1,-1))&&(s=s.slice(0,n.index)+"["+"a".repeat(n[0].length-2)+"]"+s.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex))}for(;(n=this.tokenizer.rules.inline.anyPunctuation.exec(s))!=null;)s=s.slice(0,n.index)+"++"+s.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);let l;for(;(n=this.tokenizer.rules.inline.blockSkip.exec(s))!=null;)l=n[2]?n[2].length:0,s=s.slice(0,n.index+l)+"["+"a".repeat(n[0].length-l-2)+"]"+s.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);s=this.options.hooks?.emStrongMask?.call({lexer:this},s)??s;let a=!1,o="";for(;e;){a||(o=""),a=!1;let i;if(this.options.extensions?.inline?.some(d=>(i=d.call({lexer:this},e,t))?(e=e.substring(i.raw.length),t.push(i),!0):!1))continue;if(i=this.tokenizer.escape(e)){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.tag(e)){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.link(e)){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(i.raw.length);let d=t.at(-1);i.type==="text"&&d?.type==="text"?(d.raw+=i.raw,d.text+=i.text):t.push(i);continue}if(i=this.tokenizer.emStrong(e,s,o)){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.codespan(e)){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.br(e)){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.del(e)){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.autolink(e)){e=e.substring(i.raw.length),t.push(i);continue}if(!this.state.inLink&&(i=this.tokenizer.url(e))){e=e.substring(i.raw.length),t.push(i);continue}let c=e;if(this.options.extensions?.startInline){let d=1/0,h=e.slice(1),p;this.options.extensions.startInline.forEach(m=>{p=m.call({lexer:this},h),typeof p=="number"&&p>=0&&(d=Math.min(d,p))}),d<1/0&&d>=0&&(c=e.substring(0,d+1))}if(i=this.tokenizer.inlineText(c)){e=e.substring(i.raw.length),i.raw.slice(-1)!=="_"&&(o=i.raw.slice(-1)),a=!0;let d=t.at(-1);d?.type==="text"?(d.raw+=i.raw,d.text+=i.text):t.push(i);continue}if(e){let d="Infinite loop on byte: "+e.charCodeAt(0);if(this.options.silent){console.error(d);break}else throw new Error(d)}}return t}},D=class{options;parser;constructor(r){this.options=r||E}space(r){return""}code({text:r,lang:e,escaped:t}){let s=(e||"").match(f.notSpaceStart)?.[0],n=r.replace(f.endingNewline,"")+`
`;return s?'<pre><code class="language-'+y(s)+'">'+(t?n:y(n,!0))+`</code></pre>
`:"<pre><code>"+(t?n:y(n,!0))+`</code></pre>
`}blockquote({tokens:r}){return`<blockquote>
${this.parser.parse(r)}</blockquote>
`}html({text:r}){return r}def(r){return""}heading({tokens:r,depth:e}){return`<h${e}>${this.parser.parseInline(r)}</h${e}>
`}hr(r){return`<hr>
`}list(r){let e=r.ordered,t=r.start,s="";for(let a=0;a<r.items.length;a++){let o=r.items[a];s+=this.listitem(o)}let n=e?"ol":"ul",l=e&&t!==1?' start="'+t+'"':"";return"<"+n+l+`>
`+s+"</"+n+`>
`}listitem(r){return`<li>${this.parser.parse(r.tokens)}</li>
`}checkbox({checked:r}){return"<input "+(r?'checked="" ':"")+'disabled="" type="checkbox"> '}paragraph({tokens:r}){return`<p>${this.parser.parseInline(r)}</p>
`}table(r){let e="",t="";for(let n=0;n<r.header.length;n++)t+=this.tablecell(r.header[n]);e+=this.tablerow({text:t});let s="";for(let n=0;n<r.rows.length;n++){let l=r.rows[n];t="";for(let a=0;a<l.length;a++)t+=this.tablecell(l[a]);s+=this.tablerow({text:t})}return s&&(s=`<tbody>${s}</tbody>`),`<table>
<thead>
`+e+`</thead>
`+s+`</table>
`}tablerow({text:r}){return`<tr>
${r}</tr>
`}tablecell(r){let e=this.parser.parseInline(r.tokens),t=r.header?"th":"td";return(r.align?`<${t} align="${r.align}">`:`<${t}>`)+e+`</${t}>
`}strong({tokens:r}){return`<strong>${this.parser.parseInline(r)}</strong>`}em({tokens:r}){return`<em>${this.parser.parseInline(r)}</em>`}codespan({text:r}){return`<code>${y(r,!0)}</code>`}br(r){return"<br>"}del({tokens:r}){return`<del>${this.parser.parseInline(r)}</del>`}link({href:r,title:e,tokens:t}){let s=this.parser.parseInline(t),n=we(r);if(n===null)return s;r=n;let l='<a href="'+r+'"';return e&&(l+=' title="'+y(e)+'"'),l+=">"+s+"</a>",l}image({href:r,title:e,text:t,tokens:s}){s&&(t=this.parser.parseInline(s,this.parser.textRenderer));let n=we(r);if(n===null)return y(t);r=n;let l=`<img src="${r}" alt="${t}"`;return e&&(l+=` title="${y(e)}"`),l+=">",l}text(r){return"tokens"in r&&r.tokens?this.parser.parseInline(r.tokens):"escaped"in r&&r.escaped?r.text:y(r.text)}},oe=class{strong({text:r}){return r}em({text:r}){return r}codespan({text:r}){return r}del({text:r}){return r}html({text:r}){return r}text({text:r}){return r}link({text:r}){return""+r}image({text:r}){return""+r}br(){return""}checkbox({raw:r}){return r}},w=class V{options;renderer;textRenderer;constructor(e){this.options=e||E,this.options.renderer=this.options.renderer||new D,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new oe}static parse(e,t){return new V(t).parse(e)}static parseInline(e,t){return new V(t).parseInline(e)}parse(e){let t="";for(let s=0;s<e.length;s++){let n=e[s];if(this.options.extensions?.renderers?.[n.type]){let a=n,o=this.options.extensions.renderers[a.type].call({parser:this},a);if(o!==!1||!["space","hr","heading","code","table","blockquote","list","html","def","paragraph","text"].includes(a.type)){t+=o||"";continue}}let l=n;switch(l.type){case"space":{t+=this.renderer.space(l);break}case"hr":{t+=this.renderer.hr(l);break}case"heading":{t+=this.renderer.heading(l);break}case"code":{t+=this.renderer.code(l);break}case"table":{t+=this.renderer.table(l);break}case"blockquote":{t+=this.renderer.blockquote(l);break}case"list":{t+=this.renderer.list(l);break}case"checkbox":{t+=this.renderer.checkbox(l);break}case"html":{t+=this.renderer.html(l);break}case"def":{t+=this.renderer.def(l);break}case"paragraph":{t+=this.renderer.paragraph(l);break}case"text":{t+=this.renderer.text(l);break}default:{let a='Token with "'+l.type+'" type was not found.';if(this.options.silent)return console.error(a),"";throw new Error(a)}}}return t}parseInline(e,t=this.renderer){let s="";for(let n=0;n<e.length;n++){let l=e[n];if(this.options.extensions?.renderers?.[l.type]){let o=this.options.extensions.renderers[l.type].call({parser:this},l);if(o!==!1||!["escape","html","link","image","strong","em","codespan","br","del","text"].includes(l.type)){s+=o||"";continue}}let a=l;switch(a.type){case"escape":{s+=t.text(a);break}case"html":{s+=t.html(a);break}case"link":{s+=t.link(a);break}case"image":{s+=t.image(a);break}case"checkbox":{s+=t.checkbox(a);break}case"strong":{s+=t.strong(a);break}case"em":{s+=t.em(a);break}case"codespan":{s+=t.codespan(a);break}case"br":{s+=t.br(a);break}case"del":{s+=t.del(a);break}case"text":{s+=t.text(a);break}default:{let o='Token with "'+a.type+'" type was not found.';if(this.options.silent)return console.error(o),"";throw new Error(o)}}}return s}},L=class{options;block;constructor(r){this.options=r||E}static passThroughHooks=new Set(["preprocess","postprocess","processAllTokens","emStrongMask"]);static passThroughHooksRespectAsync=new Set(["preprocess","postprocess","processAllTokens"]);preprocess(r){return r}postprocess(r){return r}processAllTokens(r){return r}emStrongMask(r){return r}provideLexer(){return this.block?b.lex:b.lexInline}provideParser(){return this.block?w.parse:w.parseInline}},At=class{defaults=ee();options=this.setOptions;parse=this.parseMarkdown(!0);parseInline=this.parseMarkdown(!1);Parser=w;Renderer=D;TextRenderer=oe;Lexer=b;Tokenizer=U;Hooks=L;constructor(...r){this.use(...r)}walkTokens(r,e){let t=[];for(let s of r)switch(t=t.concat(e.call(this,s)),s.type){case"table":{let n=s;for(let l of n.header)t=t.concat(this.walkTokens(l.tokens,e));for(let l of n.rows)for(let a of l)t=t.concat(this.walkTokens(a.tokens,e));break}case"list":{let n=s;t=t.concat(this.walkTokens(n.items,e));break}default:{let n=s;this.defaults.extensions?.childTokens?.[n.type]?this.defaults.extensions.childTokens[n.type].forEach(l=>{let a=n[l].flat(1/0);t=t.concat(this.walkTokens(a,e))}):n.tokens&&(t=t.concat(this.walkTokens(n.tokens,e)))}}return t}use(...r){let e=this.defaults.extensions||{renderers:{},childTokens:{}};return r.forEach(t=>{let s={...t};if(s.async=this.defaults.async||s.async||!1,t.extensions&&(t.extensions.forEach(n=>{if(!n.name)throw new Error("extension name required");if("renderer"in n){let l=e.renderers[n.name];l?e.renderers[n.name]=function(...a){let o=n.renderer.apply(this,a);return o===!1&&(o=l.apply(this,a)),o}:e.renderers[n.name]=n.renderer}if("tokenizer"in n){if(!n.level||n.level!=="block"&&n.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");let l=e[n.level];l?l.unshift(n.tokenizer):e[n.level]=[n.tokenizer],n.start&&(n.level==="block"?e.startBlock?e.startBlock.push(n.start):e.startBlock=[n.start]:n.level==="inline"&&(e.startInline?e.startInline.push(n.start):e.startInline=[n.start]))}"childTokens"in n&&n.childTokens&&(e.childTokens[n.name]=n.childTokens)}),s.extensions=e),t.renderer){let n=this.defaults.renderer||new D(this.defaults);for(let l in t.renderer){if(!(l in n))throw new Error(`renderer '${l}' does not exist`);if(["options","parser"].includes(l))continue;let a=l,o=t.renderer[a],i=n[a];n[a]=(...c)=>{let d=o.apply(n,c);return d===!1&&(d=i.apply(n,c)),d||""}}s.renderer=n}if(t.tokenizer){let n=this.defaults.tokenizer||new U(this.defaults);for(let l in t.tokenizer){if(!(l in n))throw new Error(`tokenizer '${l}' does not exist`);if(["options","rules","lexer"].includes(l))continue;let a=l,o=t.tokenizer[a],i=n[a];n[a]=(...c)=>{let d=o.apply(n,c);return d===!1&&(d=i.apply(n,c)),d}}s.tokenizer=n}if(t.hooks){let n=this.defaults.hooks||new L;for(let l in t.hooks){if(!(l in n))throw new Error(`hook '${l}' does not exist`);if(["options","block"].includes(l))continue;let a=l,o=t.hooks[a],i=n[a];L.passThroughHooks.has(l)?n[a]=c=>{if(this.defaults.async&&L.passThroughHooksRespectAsync.has(l))return(async()=>{let h=await o.call(n,c);return i.call(n,h)})();let d=o.call(n,c);return i.call(n,d)}:n[a]=(...c)=>{if(this.defaults.async)return(async()=>{let h=await o.apply(n,c);return h===!1&&(h=await i.apply(n,c)),h})();let d=o.apply(n,c);return d===!1&&(d=i.apply(n,c)),d}}s.hooks=n}if(t.walkTokens){let n=this.defaults.walkTokens,l=t.walkTokens;s.walkTokens=function(a){let o=[];return o.push(l.call(this,a)),n&&(o=o.concat(n.call(this,a))),o}}this.defaults={...this.defaults,...s}}),this}setOptions(r){return this.defaults={...this.defaults,...r},this}lexer(r,e){return b.lex(r,e??this.defaults)}parser(r,e){return w.parse(r,e??this.defaults)}parseMarkdown(r){return(e,t)=>{let s={...t},n={...this.defaults,...s},l=this.onError(!!n.silent,!!n.async);if(this.defaults.async===!0&&s.async===!1)return l(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof e>"u"||e===null)return l(new Error("marked(): input parameter is undefined or null"));if(typeof e!="string")return l(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(e)+", string expected"));if(n.hooks&&(n.hooks.options=n,n.hooks.block=r),n.async)return(async()=>{let a=n.hooks?await n.hooks.preprocess(e):e,o=await(n.hooks?await n.hooks.provideLexer():r?b.lex:b.lexInline)(a,n),i=n.hooks?await n.hooks.processAllTokens(o):o;n.walkTokens&&await Promise.all(this.walkTokens(i,n.walkTokens));let c=await(n.hooks?await n.hooks.provideParser():r?w.parse:w.parseInline)(i,n);return n.hooks?await n.hooks.postprocess(c):c})().catch(l);try{n.hooks&&(e=n.hooks.preprocess(e));let a=(n.hooks?n.hooks.provideLexer():r?b.lex:b.lexInline)(e,n);n.hooks&&(a=n.hooks.processAllTokens(a)),n.walkTokens&&this.walkTokens(a,n.walkTokens);let o=(n.hooks?n.hooks.provideParser():r?w.parse:w.parseInline)(a,n);return n.hooks&&(o=n.hooks.postprocess(o)),o}catch(a){return l(a)}}}onError(r,e){return t=>{if(t.message+=`
Please report this to https://github.com/markedjs/marked.`,r){let s="<p>An error occurred:</p><pre>"+y(t.message+"",!0)+"</pre>";return e?Promise.resolve(s):s}if(e)return Promise.reject(t);throw t}}},$=new At;function g(r,e){return $.parse(r,e)}g.options=g.setOptions=function(r){return $.setOptions(r),g.defaults=$.defaults,Re(g.defaults),g};g.getDefaults=ee;g.defaults=E;g.use=function(...r){return $.use(...r),g.defaults=$.defaults,Re(g.defaults),g};g.walkTokens=function(r,e){return $.walkTokens(r,e)};g.parseInline=$.parseInline;g.Parser=w;g.parser=w.parse;g.Renderer=D;g.TextRenderer=oe;g.Lexer=b;g.lexer=b.lex;g.Tokenizer=U;g.Hooks=L;g.parse=g;g.options;g.setOptions;g.use;g.walkTokens;g.parseInline;w.parse;b.lex;function Lt(r){const e=document.createElement("section");e.className="py-20 min-h-screen bg-white dark:bg-neutral-950";const t=X(r);if(!t)return e.innerHTML=`
      <div class="container-custom text-center pt-20">
        <h2 class="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white mb-4">Post no encontrado</h2>
        <a href="/" class="text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white underline">Volver al inicio</a>
      </div>
    `,e;const s=Y("editor");return e.innerHTML=`
    <article class="container-custom max-w-4xl">
      <div class="mb-10">
        <div class="flex justify-between items-center mb-8">
           <a href="/" class="text-sm font-medium text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors flex items-center gap-2">
             <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
             Volver
           </a>
           ${s?`
             <div class="flex gap-x-4">
               <a href="/edit/${t.id}" class="text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors">Editar</a>
               <button id="delete-btn" class="text-sm font-medium text-red-600 hover:text-red-800 transition-colors">Borrar</button>
             </div>
           `:""}
        </div>
        
        <div class="flex items-center gap-x-4 text-xs mb-6">
          <time datetime="${t.date}" class="text-neutral-500 dark:text-neutral-500 font-mono">${t.date}</time>
          <span class="text-neutral-300 dark:text-neutral-700">/</span>
          <span class="font-medium text-neutral-900 dark:text-white uppercase tracking-wider text-[10px] bg-neutral-100 dark:bg-neutral-900 px-2 py-1 rounded-full">${t.category}</span>
          ${t.status==="draft"?'<span class="bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-yellow-900 dark:text-yellow-300">Borrador</span>':""}
        </div>

        <h1 class="text-4xl sm:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white mb-8 leading-tight">
          ${t.title}
        </h1>

        <div class="flex items-center gap-x-4 border-b border-neutral-100 dark:border-neutral-900 pb-8 mb-8">
           <div class="h-10 w-10 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-lg font-bold text-neutral-500">
             ${t.author.name.charAt(0)}
           </div>
          <div class="text-sm">
            <p class="font-medium text-neutral-900 dark:text-white">${t.author.name}</p>
            <p class="text-neutral-500 dark:text-neutral-400">${t.author.role}</p>
          </div>
        </div>
      </div>

      ${t.imageUrl?`
        <div class="mb-12 rounded-2xl overflow-hidden shadow-lg shadow-neutral-900/5 dark:shadow-white/5">
          <img src="${t.imageUrl}" alt="${t.title}" class="w-full h-auto object-cover max-h-[600px]">
        </div>
      `:""}

      <div class="prose prose-lg prose-neutral dark:prose-invert max-w-none">
        <p class="lead text-xl md:text-2xl text-neutral-600 dark:text-neutral-300 mb-10 font-light leading-relaxed">${t.excerpt}</p>
        <div class="whitespace-pre-wrap text-neutral-800 dark:text-neutral-200 leading-relaxed font-serif">
          ${t.content?g.parse(t.content):t.excerpt}
        </div>
      </div>
    </article>
  `,s&&e.querySelector("#delete-btn")?.addEventListener("click",()=>{confirm("¿Estás seguro de que quieres borrar este post?")&&(Te(t.id),window.location.href="/")}),e}function zt(r,e){const t=document.createElement("div");t.className="min-h-screen bg-neutral-50 dark:bg-neutral-900 flex";const s=H(),n=Y("admin"),l=document.createElement("aside");l.className="w-64 bg-white dark:bg-neutral-950 border-r border-neutral-200 dark:border-neutral-800 flex flex-col fixed h-full z-10 hidden md:flex",l.innerHTML=`
    <div class="p-6 border-b border-neutral-200 dark:border-neutral-800">
      <h2 class="text-xl font-bold text-neutral-900 dark:text-white">Admin Panel</h2>
      <p class="text-sm text-neutral-500 dark:text-neutral-400 mt-1">Hola, ${s?.name}</p>
    </div>
    <nav class="flex-1 p-4 space-y-1">
      <a href="/admin" class="flex items-center px-4 py-3 text-sm font-medium rounded-lg ${e==="dashboard"?"bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white":"text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-900"}">
        Dashboard
      </a>
      <a href="/admin/posts" class="flex items-center px-4 py-3 text-sm font-medium rounded-lg ${e==="posts"?"bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white":"text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-900"}">
        Posts
      </a>
      ${n?`
      <a href="/admin/users" class="flex items-center px-4 py-3 text-sm font-medium rounded-lg ${e==="users"?"bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white":"text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-900"}">
        Usuarios
      </a>
      `:""}
    </nav>
    <div class="p-4 border-t border-neutral-200 dark:border-neutral-800">
      <a href="/" class="flex items-center px-4 py-3 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white">
        &larr; Volver al Blog
      </a>
      <button id="admin-logout" class="flex w-full items-center px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg mt-2">
        Cerrar Sesión
      </button>
    </div>
  `,l.querySelector("#admin-logout")?.addEventListener("click",()=>Ee());const a=document.createElement("main");return a.className="flex-1 md:ml-64 p-8",a.appendChild(r),t.appendChild(l),t.appendChild(a),t}function Se(){const r=document.createElement("div"),e=T(),t=q(),s=e.filter(l=>l.status==="published").length,n=e.filter(l=>l.status==="draft").length;return r.innerHTML=`
    <h1 class="text-2xl font-bold text-neutral-900 dark:text-white mb-8">Dashboard</h1>
    
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <!-- Stat Card -->
      <div class="bg-white dark:bg-neutral-900 p-6 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-800">
        <h3 class="text-sm font-medium text-neutral-500 dark:text-neutral-400">Total Posts</h3>
        <p class="text-3xl font-bold text-neutral-900 dark:text-white mt-2">${e.length}</p>
        <div class="mt-4 flex gap-2 text-xs">
          <span class="px-2 py-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded-full">${s} Publicados</span>
          <span class="px-2 py-1 bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 rounded-full">${n} Borradores</span>
        </div>
      </div>

      <!-- Stat Card -->
      <div class="bg-white dark:bg-neutral-900 p-6 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-800">
        <h3 class="text-sm font-medium text-neutral-500 dark:text-neutral-400">Usuarios</h3>
        <p class="text-3xl font-bold text-neutral-900 dark:text-white mt-2">${t.length}</p>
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
        ${e.slice(0,5).map(l=>`
          <div class="flex items-center justify-between py-2 border-b border-neutral-100 dark:border-neutral-800 last:border-0">
            <div>
              <p class="text-sm font-medium text-neutral-900 dark:text-white">${l.title}</p>
              <p class="text-xs text-neutral-500">${l.date} • ${l.author.name}</p>
            </div>
            <span class="text-xs px-2 py-1 rounded-full ${l.status==="published"?"bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200":"bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"}">
              ${l.status==="published"?"Publicado":"Borrador"}
            </span>
          </div>
        `).join("")}
      </div>
      <div class="mt-4 text-center">
        <a href="/admin/posts" class="text-sm text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium">Ver todos los posts &rarr;</a>
      </div>
    </div>
  `,r}function It(){const r=document.createElement("div"),e=T();return r.innerHTML=`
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
          ${e.map(t=>`
            <tr>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm font-medium text-neutral-900 dark:text-white">${t.title}</div>
                <div class="text-xs text-neutral-500">${t.category}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${t.status==="published"?"bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200":"bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"}">
                  ${t.status==="published"?"Publicado":"Borrador"}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-neutral-500 dark:text-neutral-400">
                ${t.author.name}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-neutral-500 dark:text-neutral-400">
                ${t.date}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <button class="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300 mr-4 toggle-status-btn" data-id="${t.id}">
                  ${t.status==="published"?"Despublicar":"Publicar"}
                </button>
                <a href="/edit/${t.id}" class="text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white mr-4">Editar</a>
                <button class="text-red-600 hover:text-red-900 delete-post-btn" data-id="${t.id}">Borrar</button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `,r.querySelectorAll(".delete-post-btn").forEach(t=>{t.addEventListener("click",s=>{if(confirm("¿Seguro que quieres borrar este post?")){const n=parseInt(s.target.dataset.id);Te(n),window.history.replaceState({},"","/admin/posts");const l=new PopStateEvent("popstate");window.dispatchEvent(l)}})}),r.querySelectorAll(".toggle-status-btn").forEach(t=>{t.addEventListener("click",s=>{const n=parseInt(s.target.dataset.id),l=e.find(a=>a.id===n);if(l){$e({...l,status:l.status==="published"?"draft":"published"}),window.history.replaceState({},"","/admin/posts");const a=new PopStateEvent("popstate");window.dispatchEvent(a)}})}),r}function qt(){const r=document.createElement("div"),e=q();r.innerHTML=`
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
          ${e.map(n=>`
            <tr>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm font-medium text-neutral-900 dark:text-white">${n.name}</div>
                <div class="text-xs text-neutral-500">@${n.username}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${n.role==="admin"?"bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200":"bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"}">
                  ${n.role}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                ${n.username!=="admin"?`<button class="text-red-600 hover:text-red-900 delete-user-btn" data-id="${n.id}">Borrar</button>`:""}
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;const t=r.querySelector("#add-user-form-container"),s=r.querySelector("#add-user-form");return r.querySelector("#add-user-btn")?.addEventListener("click",()=>{t?.classList.remove("hidden")}),r.querySelector("#cancel-user-btn")?.addEventListener("click",()=>{t?.classList.add("hidden")}),s?.addEventListener("submit",n=>{n.preventDefault();const l=new FormData(n.target);De({name:l.get("name"),username:l.get("username"),password:l.get("password"),role:l.get("role")}),window.history.replaceState({},"","/admin/users");const a=new PopStateEvent("popstate");window.dispatchEvent(a)}),r.querySelectorAll(".delete-user-btn").forEach(n=>{n.addEventListener("click",l=>{if(confirm("¿Seguro que quieres borrar este usuario?")){const a=l.target.dataset.id;He(a),window.history.replaceState({},"","/admin/users");const o=new PopStateEvent("popstate");window.dispatchEvent(o)}})}),r}const F=document.querySelector("#app");function S(r){document.title=`${r} | TechBlog`}function v(){F.innerHTML=`
    <div id="header-container"></div>
    <main id="main-content" class="min-h-screen flex flex-col">
      <!-- Content will be injected here -->
    </main>
    <footer id="footer-container"></footer>
  `;const r=document.querySelector("#main-content"),e=window.location.pathname,t=new URLSearchParams(window.location.search),s=(a,o)=>{F.innerHTML="",F.appendChild(zt(a,o)),S("Admin Panel")};if(e.startsWith("/admin")){if(!A()){window.history.replaceState({},"","/login"),v();return}if(e==="/admin"||e==="/admin/")s(Se(),"dashboard");else if(e==="/admin/posts")s(It(),"posts");else if(e==="/admin/users"){if(!Y("admin")){window.history.replaceState({},"","/admin"),v();return}s(qt(),"users")}else s(Se(),"dashboard");return}if(document.querySelector("#header-container")?.appendChild(Ge()),document.querySelector("#footer-container")?.appendChild(Qe()),e==="/new"){if(!A()){window.history.replaceState({},"","/login"),v();return}r?.appendChild(me()),S("Nuevo Post")}else if(e.startsWith("/edit/")){if(!A()){window.history.replaceState({},"","/login"),v();return}const a=parseInt(e.split("/")[2]);isNaN(a)?(window.history.replaceState({},"","/"),v()):(r?.appendChild(me(a)),S("Editar Post"))}else if(e==="/login"){if(A()){window.history.replaceState({},"","/admin"),v();return}r?.appendChild(Fe()),S("Login")}else if(e.startsWith("/post/")){const a=parseInt(e.split("/")[2]);if(isNaN(a))window.history.replaceState({},"","/"),v();else{r?.appendChild(Lt(a));const o=X(a);S(o?.title||"Post")}}else if(e.startsWith("/category/")){const a=decodeURIComponent(e.split("/")[2]),o=document.createElement("div");o.appendChild(ge()),r?.appendChild(o);const i=document.createElement("div");i.appendChild(xe({category:a})),r?.appendChild(i),S(a)}else{const a=document.createElement("div");a.appendChild(ge()),r?.appendChild(a);const o=t.get("search"),i=parseInt(t.get("page")||"1"),c=document.createElement("div");c.appendChild(xe({search:o||void 0,page:i})),r?.appendChild(c),S("Inicio")}}window.addEventListener("popstate",v);document.addEventListener("click",r=>{const t=r.target.closest("a");t&&t.href.startsWith(window.location.origin)&&(r.preventDefault(),window.history.pushState({},"",t.href),v())});v();

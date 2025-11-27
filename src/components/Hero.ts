export function createHero(): HTMLElement {
  const section = document.createElement('section');
  section.className = 'py-32 sm:py-48 relative overflow-hidden';

  section.innerHTML = `
    <div class="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,theme(colors.indigo.100),white)] dark:bg-[radial-gradient(45rem_50rem_at_top,theme(colors.indigo.900),theme(colors.neutral.950))] opacity-20"></div>
    <div class="container-custom text-center">
      <h1 class="text-5xl font-bold tracking-tighter text-neutral-900 dark:text-white sm:text-7xl mb-8 leading-[1.1]">
        Explorando el futuro <br class="hidden sm:block" /> de la tecnología.
      </h1>
      <p class="text-xl leading-8 text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto font-light">
        Un espacio dedicado a la ciberseguridad, redes y desarrollo. <br /> Sin distracciones, solo contenido de calidad.
      </p>
    </div>
  `;

  return section;
}

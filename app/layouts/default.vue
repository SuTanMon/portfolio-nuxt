<template>
  <div>
    <BackgroundScene />
    <div class="ui-layer relative z-10 flex min-h-screen flex-col text-lg leading-relaxed">
      <AppNavbar />
      <div class="mx-auto w-full max-w-6xl flex-1 px-5">
        <main>
          <slot />
        </main>
      </div>
      <AppFooter />
    </div>
  </div>
</template>

<template>
  <div class="relative">
    <!-- Триггер: нативная кнопка, открывающая попап через Popover API -->
    <button
      type="button"
      :popovertarget="menuId"
      class="language-swither-trigger flex cursor-pointer items-center rounded-full bg-secondary px-3.5 py-1.5 text-base font-medium text-text-primary transition-colors hover:bg-secondary/70"
    >
      <span>{{ locale.toLocaleUpperCase() }}</span>
    </button>

    <!-- Список языков: нативный popover (light dismiss + Esc из коробки) -->
    <div
      :id="menuId"
      ref="menu"
      popover
      class="language-menu w-52 rounded-xl border border-accent/10 bg-secondary p-1.5 shadow-2xl"
    >
      <switch-locale-path-link
        v-for="lang in locales"
        :key="lang.code"
        :locale="lang.code"
        class="block w-full rounded-lg px-4 py-2.5 text-left text-base transition-colors hover:bg-accent/10"
        :class="
          locale === lang.code ? 'text-text-primary' : 'text-text-secondary'
        "
        :aria-current="locale === lang.code ? 'true' : undefined"
        @click="closeMenu"
      >
        {{ lang.name }}
      </switch-locale-path-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useId, useTemplateRef } from "vue";

type AvailableLocales = "en" | "ru";

const { locale } = useI18n();

const locales: Array<{
  code: AvailableLocales;
  name: string;
}> = [
  {
    code: "en",
    name: "English",
  },
  {
    code: "ru",
    name: "Русский",
  },
];

// Уникальный id связывает кнопку (popovertarget) и попап (popover)
const menuId = useId();

const menu = useTemplateRef<HTMLDivElement>("menu");

// Попап закрываем вручную: при переходе по ссылке он иначе остался бы открытым
const closeMenu = () => {
  if (menu.value?.matches(":popover-open")) menu.value.hidePopover();
};
</script>

<style scoped>
.language-swither-trigger {
  /* Якорь для CSS Anchor Positioning — попап встаёт под триггером */
  anchor-name: --language-swither;
}

.language-menu {
  /* Сбрасываем дефолтную геометрию popover (inset: 0 + margin: auto) */
  inset: auto;
  margin: 0.5rem 0 0;

  /* Снизу от триггера, выравнивание по правому краю (растёт влево) */
  position-anchor: --language-swither;
  position-area: bottom span-left;
  /* Если снизу нет места — раскрываемся вверх */
  position-try-fallbacks: flip-block;

  /* Плавное появление / исчезновение */
  opacity: 0;
  transform: translateY(-0.25rem) scale(0.98);
  transition:
    opacity 0.18s ease,
    transform 0.18s ease,
    overlay 0.18s allow-discrete,
    display 0.18s allow-discrete;
}

.language-menu:popover-open {
  opacity: 1;
  transform: none;
}

@starting-style {
  .language-menu:popover-open {
    opacity: 0;
    transform: translateY(-0.25rem) scale(0.98);
  }
}

/* Фолбэк для браузеров без CSS Anchor Positioning */
@supports not (position-anchor: --language-swither) {
  .language-menu {
    position: fixed;
    top: 4.75rem;
    right: 1.5rem;
  }
}
</style>

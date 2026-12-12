<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowDown, ArrowUp, CornerDownLeft, FileText, Search, SearchX, X } from 'lucide-vue-next'
import { useCommandPalette } from '@/composables/useCommandPalette'

const { t, locale } = useI18n()
const { isOpen, query, activeIndex, results, close, select } = useCommandPalette()
const dialog = ref<HTMLDialogElement>()
const input = ref<HTMLInputElement>()
const list = ref<HTMLUListElement>()
const active = computed(() => results.value[activeIndex.value])
const clearText = computed(() => locale.value === 'zh' ? '清空搜索' : locale.value === 'ja' ? '検索をクリア' : 'Clear search')
const composing = ref(false)

watch(isOpen, (open, _, onCleanup) => {
  const panel = dialog.value
  if (!panel) return
  if (!open) {
    panel.close()
    composing.value = false
    return
  }
  panel.showModal()
  if (list.value) list.value.scrollTop = 0
  // Mobile keyboards can resize the visible area without changing the layout viewport.
  const viewport = window.visualViewport
  if (!viewport) return
  const resize = () => panel.style.setProperty('--visible-height', viewport.height + 'px')
  resize()
  viewport.addEventListener('resize', resize)
  onCleanup(() => viewport.removeEventListener('resize', resize))
}, { flush: 'sync' })

watch(results, () => {
  if (list.value) list.value.scrollTop = 0
}, { flush: 'post' })

function keydown(event: KeyboardEvent) {
  if (composing.value || event.isComposing || event.keyCode === 229 || event.metaKey || event.ctrlKey || event.altKey) return
  if (event.key === 'Enter' && active.value) {
    event.preventDefault()
    select(active.value)
    return
  }
  if (!results.value.length || (event.key !== 'ArrowUp' && event.key !== 'ArrowDown')) return
  event.preventDefault()
  const step = event.key === 'ArrowUp' ? -1 : 1
  const count = results.value.length
  activeIndex.value = (activeIndex.value + step + count) % count
  list.value?.children[activeIndex.value]?.scrollIntoView({ block: 'nearest' })
}
</script>

<template>
  <dialog
    ref="dialog"
    class="palette"
    :aria-label="t('search.placeholder')"
    @cancel.prevent="!composing && close()"
    @click.self="close"
  >
    <div class="sheet">
      <div class="field">
        <Search :size="21" aria-hidden="true" />
        <input
          ref="input"
          v-model="query"
          autofocus
          autocomplete="off"
          autocapitalize="off"
          spellcheck="false"
          inputmode="search"
          enterkeyhint="go"
          role="combobox"
          aria-autocomplete="list"
          aria-controls="search-results"
          :aria-expanded="isOpen"
          :aria-activedescendant="active ? 'hit-' + active.id : undefined"
          :aria-label="t('search.placeholder')"
          :placeholder="t('search.placeholder')"
          @keydown="keydown"
          @compositionstart="composing = true"
          @compositionend="composing = false"
        />
        <button v-if="query" class="clear" :aria-label="clearText" :title="clearText" @click="query = ''; input?.focus()">
          <X :size="16" />
        </button>
        <button class="close" :aria-label="t('search.close')" :title="t('search.close')" @click="close">
          <kbd>Esc</kbd>
          <span>{{ t('search.close') }}</span>
        </button>
      </div>

      <ul id="search-results" ref="list" role="listbox" :aria-label="t('search.placeholder')">
        <li
          v-for="(item, i) in results"
          :id="'hit-' + item.id"
          :key="item.id"
          role="option"
          :aria-selected="activeIndex === i"
          @mousedown.prevent
          @pointermove="activeIndex = i"
          @click="select(item)"
        >
          <img v-if="item.icon" class="app-icon" :src="item.icon" width="40" height="40" alt="" />
          <span v-else class="file"><FileText :size="19" aria-hidden="true" /></span>
          <div class="caption">
            <p>{{ item.name }}</p>
            <p>{{ item.subtitle }}</p>
          </div>
          <span v-if="item.platforms" class="devices">{{ item.platforms.join(' · ') }}</span>
          <CornerDownLeft class="return" :size="16" aria-hidden="true" />
        </li>
      </ul>
      <p v-if="!results.length" role="status" class="empty">
        <SearchX :size="26" aria-hidden="true" />
        {{ t('search.noResults') }}
      </p>
      <div class="hints" aria-hidden="true">
        <span><ArrowUp :size="13" /><ArrowDown :size="13" />{{ t('search.navigate') }}</span>
        <span><CornerDownLeft :size="14" />{{ t('search.select') }}</span>
        <span><kbd>Esc</kbd>{{ t('search.close') }}</span>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.palette {
  --top: min(12dvh, 108px);
  position: fixed;
  inset: 0;
  margin: var(--top) auto auto;
  width: min(590px, 100vw - 32px);
  max-width: none;
  max-height: none;
  padding: 0;
  border: none;
  background: transparent;
  box-shadow: var(--elevation);
  border-radius: 22px;
  overflow: hidden;
  opacity: 0;
  transform: translateY(-8px) scale(.985);
  transition: opacity .16s, transform .23s var(--ease), display .23s allow-discrete, overlay .23s allow-discrete;
}
.palette::backdrop {
  background: #100e0b00;
  transition: background .2s, display .2s allow-discrete, overlay .2s allow-discrete;
}
.palette[open] { opacity: 1; transform: none; }
.palette[open]::backdrop { background: #100e0b66; backdrop-filter: blur(5px); }
@starting-style {
  .palette[open] { opacity: 0; transform: translateY(-8px) scale(.985); }
  .palette[open]::backdrop { background: #100e0b00; }
}
.sheet {
  max-height: min(560px, var(--visible-height, 100dvh) - 2 * var(--top));
  display: flex;
  flex-direction: column;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: inherit;
}
.field, li, .hints, .hints span { display: flex; align-items: center; }
.field {
  flex-shrink: 0;
  gap: 12px;
  border-bottom: 1px solid var(--line);
  padding: 16px 20px;
  color: var(--muted);
}
.field:focus-within > svg { color: var(--accent); }
input {
  flex: 1;
  min-width: 0;
  font-size: 17px;
  color: var(--ink);
  caret-color: var(--accent);
  outline: 0;
}
input::placeholder { color: var(--muted); }
.field button {
  display: grid;
  place-items: center;
  min-width: 32px;
  min-height: 32px;
  border-radius: 8px;
  transition: background .2s, color .2s;
}
.field button:hover { color: var(--ink); background: var(--soft); }
.close span { display: none; }
.close kbd {
  padding: 3px 7px;
  border: 1px solid var(--line);
  border-radius: 7px;
  font-size: 12px;
  font-family: inherit;
}
ul {
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: var(--line) transparent;
  scroll-padding-block: 8px;
  padding: 8px;
}
ul:empty { padding: 0; }
li {
  cursor: pointer;
  padding: 11px 13px;
  gap: 14px;
  border-radius: 13px;
  transition: background .14s;
}
li[aria-selected=true] { background: var(--soft); }
.app-icon, .file { width: 40px; height: 40px; flex-shrink: 0; }
.file {
  display: grid;
  place-items: center;
  border: 1px solid var(--line);
  border-radius: 11px;
  color: var(--muted);
}
.caption { flex: 1; min-width: 0; }
.caption p { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.caption p:first-child { font-size: 15px; font-weight: 600; letter-spacing: -.015em; }
.caption p + p { font-size: 13px; color: var(--muted); margin-top: 1px; }
.devices { font-size: 12px; color: var(--muted); }
.return { color: var(--accent); opacity: 0; transition: opacity .15s; }
li[aria-selected=true] .return { opacity: 1; }
.empty {
  display: grid;
  justify-items: center;
  gap: 12px;
  padding: 54px 18px;
  font-size: 14px;
  color: var(--muted);
}
.hints {
  border-top: 1px solid var(--line);
  gap: 24px;
  padding: 14px 22px;
  color: var(--muted);
  font-size: 12px;
}
.hints span { gap: 6px; }
.hints svg + svg { margin-left: -6px; }
.hints kbd { font-family: inherit; }
@media (max-width: 600px), (max-height: 480px) {
  .palette { --top: 12px; width: min(590px, 100vw - 24px); border-radius: 18px; }
  .field { padding: 12px; gap: 6px; }
  input { font-size: 16px; }
  .close kbd, .hints, .devices { display: none; }
  .close span { display: block; white-space: nowrap; font-weight: 550; font-size: 14px; }
  .clear { background: var(--soft); }
  li { padding: 10px 8px; gap: 10px; }
  .empty { padding: 24px 12px; }
}
</style>

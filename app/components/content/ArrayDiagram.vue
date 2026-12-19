<script setup lang="ts">
// diagrama de array em memória. usa só as cores do tema (main.css).
// uso no markdown:
// ::array-diagram{:values='[null, null, null, 8]' start="0x7f2840" :size="4" :highlight="3"}
// ::
const props = withDefaults(defineProps<{
  values: (string | number | null)[]
  start?: string | number // o mdc converte "0x7f2840" em número
  size?: number
  highlight?: number | string
  caption?: string
}>(), { start: '0x7f2840', size: 4 })

const base = computed(() => typeof props.start === 'number' ? props.start : parseInt(props.start, 16))
const cells = computed(() => props.values.map((v, i) => {
  const addr = base.value + i * props.size
  return { i, v, hex: '0x' + addr.toString(16), dec: String(addr), on: props.highlight !== undefined && i === Number(props.highlight) }
}))
</script>

<template>
  <figure class="array-diagram my-6">
    <div class="overflow-x-auto">
      <div class="grid w-max" :style="{ gridTemplateColumns: `repeat(${cells.length}, minmax(5.5rem, 1fr))` }">
        <div v-for="c in cells" :key="c.i" class="col" :class="{ on: c.on }">
          <span class="idx">{{ c.i }}</span>
          <span class="cell" :class="{ empty: c.v === null }">{{ c.v ?? 'null' }}</span>
          <span class="addr">{{ c.hex }}</span>
          <span class="addr dec">{{ c.dec }}</span>
        </div>
      </div>
    </div>
    <figcaption v-if="caption" class="aside mt-2">{{ caption }}</figcaption>
  </figure>
</template>

<style scoped>
.array-diagram { font-family: ui-monospace, monospace; font-size: .85rem; }
.col { display: flex; flex-direction: column; align-items: stretch; text-align: center; }
.idx { padding-bottom: .25rem; }
.cell {
  border: 1px solid #000; margin-left: -1px;
  padding: 1.25rem .5rem; font-weight: 600;
}
.col:first-child .cell { margin-left: 0; }
.cell.empty { color: var(--accent); font-weight: 400; }
.addr { padding-top: .35rem; font-size: .75rem; }
.dec { padding-top: 0; }
.on .idx, .on .addr { font-weight: 700; }
.on .cell { background: var(--accent); color: #fff; }
.on .addr { text-decoration: underline; text-decoration-color: var(--accent); text-decoration-thickness: 3px; }
</style>

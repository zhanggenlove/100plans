<template>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g v-for="n in 5" :key="n" :transform="'rotate('+n*72+')'">
      <path d="M0 0C-6-2-11-13-4-19L0-16L4-19C11-13 6-2 0 0Z" stroke="#cc6685" stroke-width="1.1"/>
      <path d="M0-1L-2-9M1-2L3-7" fill="none" stroke="#e28094" stroke-width=".9"/>
      <path d="M-2-9h.1M3-7h.1" stroke="#f3aa4b" stroke-width="2.5"/>
    </g>
    <circle r="3.3" fill="#ffc24f" stroke="#c35669" stroke-width=".8"/>
  </g>
</template>

<script setup lang="ts">
defineProps<{ stamped: boolean }>()
</script>

<template>
  <g fill="none" stroke-linejoin="round" stroke-linecap="round">
    <g transform="translate(397 76) rotate(7)">
      <rect x="-35" y="-43" width="70" height="86" stroke="#d9bd9a" stroke-width="10" stroke-dasharray="2 6"/>
      <rect x="-35" y="-43" width="70" height="86" fill="#fffaf1" stroke="#fffaf1" stroke-width="8" stroke-dasharray="2 6"/>
      <rect x="-32" y="-40" width="64" height="80" fill="#a12c4c"/>
      <rect x="-29" y="-37" width="58" height="60" stroke="#ffe1af"/>
      <g stroke="#603341" stroke-width="1.55">
        <path d="M-5 21Q1 3-1-10M-4 12L9 4" stroke="#afcf98" stroke-width="2.5"/>
        <path d="M-1 9Q-11-7-23 2Q-16 16-1 9M4 11Q5-1 24-6Q22 13 4 11Z" fill="#91b186"/>
        <path d="M-2-29Q10-36 15-25Q24-21 15-9Q14-2 5-4Q-9 2-14-9Q-22-14-16-24Q-13-31-2-29Z" fill="#ff8893"/>
        <path d="M-16-24Q-9-27-2-24Q11-31 15-18Q17-9 4-6Q-4-5-9-13Q-15-21-2-24M-15-9Q-6-3-1-8M15-25L13-23" fill="#ed565e"/>
        <path d="M-6-13Q12-6 12-18Q10-25-2-22Q-9-21-6-16Q-3-11 5-16Q7-22-2-19L-3-17" fill="#ffa498"/>
        <path d="M-12-26Q-9-28-6-27M8-10L10-12" stroke="#ffddbf" stroke-width="2"/>
      </g>
      <text x="0" y="35" text-anchor="middle" fill="#ffeac3" font-size="10" font-family="Georgia,serif" letter-spacing="2">POSTE</text>
    </g>
    <g v-if="stamped" transform="translate(337 86) rotate(-15)">
      <g class="postmark" stroke="#893449" stroke-width="1.7" opacity=".9">
        <circle r="42"/><circle r="37.5"/>
        <path d="M-34-12H34M-34 11H34M43-5q16 10 32 0t32 0M43 3q16 10 32 0t32 0M43 11q16 10 32 0t32 0" />
        <g font-family="Georgia,serif" text-anchor="middle" stroke="none" fill="#83233d" font-weight="bold">
          <text y="-18" font-size="12" letter-spacing="1.75">PARIS</text>
          <text y="5" font-size="15" letter-spacing="1">14 FÉV</text>
          <path d="M0 31C-20 20-6 12 0 19C6 12 20 20 0 31Z"/>
        </g>
      </g>
    </g>
  </g>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .postmark { animation: press .6s cubic-bezier(.25,.8,.25,1) both; }
}
@keyframes press {
  0%, 20% { opacity: 0; transform: translate(-14px, 14px) rotate(-14deg) scale(2); }
  63% { opacity: 1; transform: scale(.94); }
}
</style>

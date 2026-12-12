<script setup lang="ts">
defineProps<{ design: number }>()
</script>

<template>
  <!-- Keep the cut lines, colour and highlights in SVG attributes for the transparent PNG. -->
  <g fill="none" stroke="#1c3051" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round">
    <g v-if="design === 0" transform="rotate(-8)">
      <path d="M-51-14L-44-47Q-43-51-37-47L-18-33Q0-38 18-33L38-47Q45-52 45-42L51-14L44 15Q36 28 20 32L35 42L28 53L8 43Q-22 48-26 31Q-51 23-51-14Z" fill="white" stroke="white" stroke-width="17"/>
      <path d="M-25 24L22 23L15 34L35 42L25 45L28 53L8 43Q-27 48-25 24Z" fill="#fc5341"/>
      <path d="M10 43L5 37M-14 37L-6 39" stroke="#ffb376"/>
      <path d="M-45-5L-44-43Q-44-54-35-47L-18-33Q0-38 18-33L36-48Q45-54 45-43L46-5C51 24 28 33 0 33S-51 24-45-5Z" fill="#253555"/>
      <path d="M-39-28L-38-41L-28-32M39-28L38-41L28-32" fill="#ff9b8c" stroke="none"/>
      <path d="M-49-14Q-49-31-28-32H28Q49-31 49-14" stroke="#ffc44c" stroke-width="8"/>
      <path d="M-39-21Q-34-34-6-26H6Q34-34 39-21Q46-2 24-2T3-16H-3Q-4-2-23-2T-39-21Z" fill="#55d4d2" stroke="#ffbe48" stroke-width="5"/>
      <path d="M-32-14L-26-21M-22-13L-16-20M13-14L19-21M23-13L29-20" stroke="#dffff1"/>
      <path d="M-21 12q5-10 10 0M11 12q5-10 10 0M-7 17Q0 27 7 17" stroke="#fff9eb"/>
      <path d="M-31 16h5m52 0h5" stroke="#ff887e" stroke-width="5"/>
    </g>
    <g v-else-if="design === 1" transform="rotate(7)">
      <path d="M-43 16A43 43 0 0 1 43 16" stroke="#fff" stroke-width="45"/>
      <path d="M-53 16A53 53 0 0 1 53 16" stroke-width="14"/>
      <path v-for="(color,i) in ['#ff6960','#ffcd46','#67dbb2','#72abff']" :key="i"
        :d="`M-${54-i*8} 16A${54-i*8} ${54-i*8} 0 0 1 ${54-i*8} 16`" :stroke="color" stroke-width="8"/>
      <path d="M-26 16A26 26 0 0 1 26 16" />
      <g v-for="x in [-38,38]" :key="x" :transform="`translate(${x} 22)`">
        <path d="M-13 15C-31 15-29-7-16-6C-15-23 14-25 14-7C28-8 32 15 14 15Z" fill="white" stroke="white" stroke-width="14"/>
        <path d="M-13 15C-31 15-29-7-16-6C-15-23 14-25 14-7C28-8 32 15 14 15Z" fill="#fffdf3"/>
        <path d="M-8 0v2M8 0v2M-3 6Q0 9 3 6" stroke-width="3"/>
        <path d="M-15 5h3M12 5h3" stroke="#ff998f" />
      </g>
      <path d="M-35-18q4-4 10-7M-19-28l2-1" stroke="#fff9db"/>
    </g>
    <g v-else-if="design === 2" transform="rotate(-9)">
      <path d="M-8-43Q-7-54 5-52L20-58L13-39Q36-37 40 4L45 13L34 29L13 42L24 50V55H-24V50L-13 42L-34 29L-45 13L-40-3L-30-21Q-27-36-8-41Z" fill="white" stroke="white" stroke-width="16"/>
      <path d="M-29-7q-10-34 26-33t27 36" fill="#fff5c7"/>
      <path d="M5-46q2-10 15-12" />
      <circle cx="2" cy="-43" r="10" fill="#ff4a53" />
      <path d="M-2-46l1-1" stroke="#fff" />
      <circle cx="-18" cy="2" r="22" fill="#7ce6c9"/>
      <circle cx="14" cy="0" r="24" fill="#ff98ab" />
      <path d="M-29-4l5 3m-2-9 6-2M13-14l4 4M25-5l4-3M4-4l-4 1" stroke="#fff6d9" stroke-width="4" />
      <path d="M-41 9H41Q39 32 9 41Q6 48 24 50V55H-24V50Q-6 48-9 41Q-40 32-41 9Z" fill="#7ac7ff"/>
      <rect x="-45" y="6" width="90" height="10" rx="5" fill="#ffca51"/>
      <path d="M-12 23v3M12 23v3M-5 28q5 6 10 0"/>
    </g>
    <g v-else-if="design === 3" transform="rotate(32)">
      <path d="M0-58Q22-36 25-3Q44 8 40 32L20 23Q14 48 0 60Q-14 48-20 23L-40 32Q-44 8-25-3Q-22-36 0-58Z" stroke="#fff" fill="#fff" stroke-width="16"/>
      <path d="M-16 25Q-19 45 0 60Q19 45 16 25" fill="#ff9052"/>
      <path d="M-8 28Q-8 41 0 48Q8 41 8 28" fill="#ffea67" stroke="none"/>
      <path d="M-21-6Q-44 6-40 32L-22 19H22L40 32Q44 6 21-6M-15 11H15V30H-15Z" fill="#5da7ec"/>
      <path d="M-19 23Q-35-22 0-58Q35-22 19 23Z" fill="#fff3cb"/>
      <path d="M-18-32Q-12-46 0-58Q12-46 18-32Z" fill="#ff5545"/>
      <circle cy="-8" r="15" fill="#ffb336"/>
      <circle cy="-8" r="10" fill="#5adad5"/>
      <path d="M-5-9l3-4" stroke="#fff"/>
      <path d="M-20 16H20" stroke="#f95342" stroke-width="6"/>
    </g>
    <g v-else-if="design === 4" transform="rotate(-6)">
      <path d="M-55-19L-37-19C-33-53-3-53 11-32Q18-18 6-5Q27 2 47-12C62 19 34 42 2 42S-52 24-28 0L-47-7Z" fill="white" stroke="white" stroke-width="16"/>
      <path d="M-28 0C-55-42-3-63 11-32Q18-18 6-5Q27 2 47-12C62 19 34 42 2 42S-52 24-28 0Z" fill="#ffdb49"/>
      <path d="M-32 18Q-6 43 36 20Q23 36 2 36Q-24 36-32 18" fill="#ffac38" stroke="none"/>
      <path d="M-34-20Q-43-14-55-19Q-56-1-32-5L-25-13Z" fill="#ff813c"/>
      <path d="M-8 10Q9-8 33 6Q28 26 7 22" fill="#ffb632"/>
      <path d="M-22-26v3" stroke-width="7"/>
      <path d="M-14-14h6" stroke="#ff8779" stroke-width="6"/>
      <path d="M-28-33q5-6 14-6M-27 9l2-4" stroke="#fff7c3" stroke-width="4.5" />
    </g>
    <g v-else transform="rotate(12)">
      <path d="M0 60V-6M-42-52H15Q24-41 22-32L42-52V5Q34 13 22 11L42 32H-15L-22 11L-42 32V-25L-22-32Z" fill="white" stroke="white" stroke-width="17"/>
      <rect x="-4" y="4" width="8" height="60" rx="4" fill="#ffc065"/>
      <g v-for="(color,i) in ['#ff635c','#ffcf48','#59d6b3','#7ca5f6']" :key="i" :transform="`translate(0 -10) rotate(${90*i})`">
        <path d="M-42-42H15Q30-23 0 0Z" :fill="color"/>
        <path d="M-34-38L-9-13L-21-37Z" fill="#fff" stroke="none" opacity=".55"/>
      </g>
      <circle cy="-10" r="11" fill="#fff7cd" />
      <circle cy="-10" r="3" fill="#ff5945" stroke="none" />
    </g>
  </g>
</template>

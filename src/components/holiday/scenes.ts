import { defineAsyncComponent as lazy } from 'vue'
import {
  Bubbles, Candy, Clock12, Coins, Feather, FerrisWheel, Flower, Flower2, Ghost, Gift, Heart,
  Mail, MailOpen, PartyPopper, Rose, Snowflake, Sparkles, Sticker, Tag, TreePine, Wind,
} from 'lucide-vue-next'
import type { Holiday } from '@/stores/season'

// Each scene is split by placement so article readers don't load the home illustration.
export const scenes = {
  christmas: {
    icon: TreePine, effectIcon: Snowflake, surpriseIcon: Gift,
    garland: lazy(() => import('../christmas/ChristmasLights.vue')),
    atmosphere: lazy(() => import('../christmas/Snowfall.vue')),
    backdrop: lazy(() => import('../christmas/SnowHills.vue')),
    studio: lazy(() => import('../christmas/ChristmasStudio.vue')),
    farewell: lazy(() => import('../christmas/ChristmasFarewell.vue')),
    music: new URL('../../assets/jingle-bells.mp3', import.meta.url).href,
  },
  halloween: {
    icon: Ghost, effectIcon: Sparkles, surpriseIcon: Candy,
    garland: lazy(() => import('../halloween/HalloweenBunting.vue')),
    atmosphere: lazy(() => import('../halloween/Fireflies.vue')),
    backdrop: lazy(() => import('../halloween/HalloweenHills.vue')),
    studio: lazy(() => import('../halloween/HalloweenStudio.vue')),
    farewell: lazy(() => import('../halloween/HalloweenFarewell.vue')),
    music: new URL('../../assets/halloween.mp3', import.meta.url).href,
  },
  newyear: {
    icon: Clock12, effectIcon: PartyPopper, surpriseIcon: Mail,
    garland: lazy(() => import('../newyear/StarCurtain.vue')),
    atmosphere: lazy(() => import('../newyear/Confetti.vue')),
    backdrop: lazy(() => import('../newyear/NewYearHarbour.vue')),
    studio: lazy(() => import('../newyear/NewYearStudio.vue')),
    farewell: lazy(() => import('../newyear/NewYearFarewell.vue')),
    music: new URL('../../assets/newyear.mp3', import.meta.url).href,
  },
  spring: {
    icon: Flower2, effectIcon: Coins, surpriseIcon: MailOpen,
    garland: lazy(() => import('../spring/Lanterns.vue')),
    atmosphere: lazy(() => import('../spring/GoldenDust.vue')),
    backdrop: lazy(() => import('../spring/SpringLandscape.vue')),
    studio: lazy(() => import('../spring/SpringStudio.vue')),
    farewell: lazy(() => import('../spring/SpringFarewell.vue')),
    music: new URL('../../assets/spring.mp3', import.meta.url).href,
  },
  children: {
    icon: FerrisWheel, effectIcon: Bubbles, surpriseIcon: Sticker,
    garland: lazy(() => import('../children/Pennants.vue')),
    atmosphere: lazy(() => import('../children/BubbleSky.vue')),
    backdrop: lazy(() => import('../children/ChildrenPark.vue')),
    studio: lazy(() => import('../children/ChildrenStudio.vue')),
    farewell: lazy(() => import('../children/ChildrenFarewell.vue')),
    music: new URL('../../assets/children.mp3', import.meta.url).href,
  },
  valentine: {
    icon: Heart, effectIcon: Rose, surpriseIcon: Feather,
    garland: lazy(() => import('../valentine/HeartChain.vue')),
    atmosphere: lazy(() => import('../valentine/RosePetals.vue')),
    backdrop: lazy(() => import('../valentine/ValentineParis.vue')),
    studio: lazy(() => import('../valentine/ValentineStudio.vue')),
    farewell: lazy(() => import('../valentine/ValentineFarewell.vue')),
    music: new URL('../../assets/valentine.mp3', import.meta.url).href,
  },
  hanami: {
    icon: Flower, effectIcon: Wind, surpriseIcon: Tag,
    garland: lazy(() => import('../hanami/SakuraBoughs.vue')),
    atmosphere: lazy(() => import('../hanami/SakuraBreeze.vue')),
    backdrop: lazy(() => import('../hanami/HanamiLake.vue')),
    studio: lazy(() => import('../hanami/HanamiStudio.vue')),
    farewell: lazy(() => import('../hanami/HanamiFarewell.vue')),
    music: new URL('../../assets/hanami.mp3', import.meta.url).href,
  },
} satisfies Record<Holiday, object>

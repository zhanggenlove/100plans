import { onScopeDispose, ref } from 'vue'

export function useChristmasMusic() {
  const playing = ref(false)
  const pending = ref(false)
  const error = ref(false)
  let track: HTMLAudioElement | undefined

  function reset() {
    playing.value = false
    pending.value = false
  }

  function release() {
    if (!track) return
    track.onplaying = track.onpause = track.onwaiting = track.onerror = null
    track.pause()
    track.removeAttribute('src')
    track.load()
    track = undefined
    reset()
  }

  function fail() {
    release()
    error.value = true
  }

  function createTrack() {
    const audio = new Audio(new URL('../assets/jingle-bells.mp3', import.meta.url).href)
    audio.loop = true
    audio.onplaying = () => {
      if (audio.paused) return
      pending.value = false
      playing.value = true
    }
    audio.onwaiting = () => {
      if (!audio.paused) pending.value = true
    }
    audio.onpause = () => {
      if (audio.paused) reset()
    }
    audio.onerror = fail
    return audio
  }

  function toggle() {
    // Keep play() in the click handler for mobile Safari. Don't fetch audio on page load.
    const audio = track ??= createTrack()
    if (!audio.paused) {
      audio.pause()
      reset()
      return
    }
    error.value = false
    pending.value = true
    audio.play().catch(reason => {
      // Cancelling during buffering also rejects play().
      if (track === audio && reason.name !== 'AbortError') fail()
    })
  }

  onScopeDispose(release)
  return { playing, pending, error, toggle }
}

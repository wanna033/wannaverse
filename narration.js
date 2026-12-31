/* Playback follows the audio clock and the synthesis word-boundary cues. */
(() => {
  'use strict';
  class NarrationPlayer {
    constructor(makeAudio = src => new Audio(src)) {
      this.makeAudio = makeAudio;
      this.audio = null;
      this.key = '';
      this.frame = 0;
      this.generation = 0;
      this.lastIndex = -1;
      this.finished = false;
    }
    stop() {
      this.generation++;
      cancelAnimationFrame(this.frame);
      if (this.audio) {
        this.audio.onended = this.audio.onerror = this.audio.onloadedmetadata = null;
        this.audio.pause();
        this.audio.removeAttribute('src');
        this.audio.load();
      }
      this.audio = null; this.key = ''; this.lastIndex = -1; this.finished = false;
    }
    pause() {
      cancelAnimationFrame(this.frame);
      this.audio?.pause();
    }
    indexAt(time, cues) {
      let lo = 0, hi = cues.length - 1;
      while (lo < hi) {
        const mid = Math.ceil((lo + hi) / 2);
        if (cues[mid] <= time) lo = mid;
        else hi = mid - 1;
      }
      return lo;
    }
    start(key, segments, index, rate, callbacks, seek = false) {
      const track = window.WannaNarrationManifest?.[key];
      if (!track || track.segments.length !== segments.length ||
          !segments.every((s,i) => s === track.segments[i]) || track.cues.length !== segments.length) return false;
      index = Math.max(0, Math.min(index, segments.length - 1));
      if (this.key !== key || !this.audio) {
        this.stop();
        this.key = key;
        this.audio = this.makeAudio(track.src);
        this.audio.preload = 'auto';
        this.audio.preservesPitch = true;
        this.audio.webkitPreservesPitch = true;
        this.audio.mozPreservesPitch = true;
        this.lastIndex = -1;
        seek = true;
      }
      const audio = this.audio, token = ++this.generation;
      const valid = () => this.audio === audio && this.generation === token;
      const fail = () => {
        if (!valid()) return;
        const current = Math.max(0, this.lastIndex);
        this.stop(); callbacks.onError?.(current);
      };
      audio.onerror = fail;
      audio.onended = () => {
        if (!valid()) return;
        cancelAnimationFrame(this.frame);
        this.finished = true; callbacks.onEnd?.();
      };
      if (this.finished) { index = 0; seek = true; this.finished = false; }
      if (seek || this.lastIndex !== index) {
        const position = track.cues[index] || 0;
        try { audio.currentTime = position; } catch {}
        audio.onloadedmetadata = () => { if (valid()) audio.currentTime = position; };
        this.lastIndex = index;
      }
      audio.playbackRate = Math.max(0.75, Math.min(2, rate || 1.2));
      const tick = () => {
        if (!valid() || audio.paused) return;
        const next = this.indexAt(audio.currentTime, track.cues);
        if (next !== this.lastIndex) {
          this.lastIndex = next;
          callbacks.onIndex?.(next);
        }
        this.frame = requestAnimationFrame(tick);
      };
      try {
        const playing = audio.play();
        if (playing?.then) playing.then(() => { if (valid()) tick(); }).catch(fail);
        else tick();
      } catch { fail(); }
      return true;
    }
  }
  window.WannaNarrationPlayer = NarrationPlayer;
})();

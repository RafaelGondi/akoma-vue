<script lang="ts">
export type AkEmptySceneName =
  | 'sprout'
  | 'library'
  | 'time'
  | 'stats'
  | 'search'
  | 'archive'
  | 'categories'
  | 'rewards'
  | 'done'
</script>

<script setup lang="ts">
defineProps<{ scene: AkEmptySceneName }>()
</script>

<template>
  <!-- Objects stand on y = 104, centred on x = 100. -->
  <svg class="ak-empty-scene" viewBox="40 14 120 96" aria-hidden="true">
    <ellipse class="shade" cx="100" cy="104" rx="36" ry="3.5" />

    <g v-if="scene === 'library'">
      <rect class="pine" x="66" y="89" width="68" height="15" rx="4" />
      <path class="paper" d="M74 92.500h60v8h-60a4 4 0 0 1 0-8z" />
      <rect class="clay" x="72" y="75" width="58" height="14" rx="4" />
      <path class="paper" d="M122 78.500H72v7h50a3.5 3.5 0 0 0 0-7z" />
      <rect class="gold" x="70" y="62" width="54" height="13" rx="4" />
      <path class="paper" d="M78 65.200h46v6.600H78a3.3 3.3 0 0 1 0-6.600z" />
      <path class="stem" d="M98 62c0-9 0-14 1-21" />
      <path class="leaf" d="M99 48c-12 1-18-5-19-15 11 0 18 5 19 15z" />
      <path class="leaf light" d="M99 42c0-10 6-17 18-18 0 11-7 18-18 18z" />
    </g>

    <g v-else-if="scene === 'time'">
      <path class="leg" d="m83 94-6 9m40-9 6 9" />
      <path class="clay" d="M71 59a12 12 0 0 1 19-12zM129 59a12 12 0 0 0-19-12z" />
      <path class="leg" d="M100 46v-6m-6 0h12" />
      <circle class="pine" cx="100" cy="74" r="28" />
      <circle class="paper" cx="100" cy="74" r="21.5" />
      <path class="tick" d="M100 56.500v3M100 88.500v3M82.5 74h3M114.5 74h3" />
      <path class="hand" d="M100 74V62m0 12 8 5" />
      <circle class="clay" cx="100" cy="74" r="2.6" />
    </g>

    <g v-else-if="scene === 'stats'">
      <path class="stem" d="M68 104V90M100 104V70M132 104V48" />
      <path class="leaf light" d="M68 94c-8 0-12-4-12-11 8 0 12 4 12 11zM68 90c0-7 4-11 11-11 0 7-4 11-11 11z" />
      <path class="leaf" d="M100 92c-9 0-14-5-14-13 9 0 14 5 14 13zM100 86c0-8 5-13 14-13 0 8-5 13-14 13z" />
      <path class="leaf light" d="M100 72c-7-5-8-12 0-20 8 8 7 15 0 20z" />
      <path class="leaf" d="M132 92c-9 0-14-5-14-13 9 0 14 5 14 13zM132 84c0-8 5-13 14-13 0 8-5 13-14 13zM132 70c-9 0-14-5-14-13 9 0 14 5 14 13z" />
      <path class="clay" d="M132 50c-9-1-13-6-12-14 4 0 6 1 8 3 0-4 1-7 4-10 3 3 4 6 4 10 2-2 4-3 8-3 1 8-3 13-12 14z" />
    </g>

    <g v-else-if="scene === 'search'">
      <rect class="trunk" x="96.5" y="30" width="7" height="74" rx="3" />
      <path class="clay" d="M76 38h44l10 9-10 9H76a3 3 0 0 1-3-3V41a3 3 0 0 1 3-3z" />
      <path class="pine" d="M126 62H82l-10 9 10 9h44a3 3 0 0 0 3-3V65a3 3 0 0 0-3-3z" />
      <path class="mark" d="M82 47h28M92 71h26" />
      <path class="leaf" d="M95 104c-9 0-13-5-13-12 9 0 13 5 13 12z" />
      <path class="leaf light" d="M106 104c0-6 4-10 11-10 0 7-4 10-11 10z" />
    </g>

    <g v-else-if="scene === 'archive'">
      <path class="gold" d="M68 66h64v34a4 4 0 0 1-4 4H72a4 4 0 0 1-4-4z" />
      <path class="deep" d="M68 66h64v7H68z" />
      <rect class="clay" x="63" y="52" width="74" height="16" rx="4" />
      <rect class="paper" x="88" y="79" width="24" height="10" rx="3" />
      <path class="leaf" d="M100 52c-12 0-18-6-18-15 11 0 18 5 18 15z" />
      <path class="leaf light" d="M101 52c0-9 5-14 15-14 0 9-5 14-15 14z" />
    </g>

    <g v-else-if="scene === 'categories'">
      <path class="stem" d="M69 84V70M100 84V58M131 84V70" />
      <path class="leaf" d="M69 76c-8-5-8-13 0-20 8 7 8 15 0 20z" />
      <path class="leaf light" d="M100 74c-10 0-15-5-15-14 10 0 15 5 15 14zM100 66c0-9 5-15 15-15 0 10-5 15-15 15z" />
      <path class="leaf" d="M131 78c-8 0-12-4-12-11 8 0 12 4 12 11zM131 72c0-8 4-12 12-12 0 8-4 12-12 12z" />
      <path class="clay" d="M57 84h24l-3 20H60z" /><path class="pine" d="M88 84h24l-3 20H91z" /><path class="gold" d="M119 84h24l-3 20h-18z" />
      <path class="rim" d="M57 84h24v5H57zM88 84h24v5H88zM119 84h24v5h-24z" />
    </g>

    <g v-else-if="scene === 'rewards'">
      <rect class="glass" x="72" y="46" width="56" height="58" rx="13" />
      <g class="coin">
        <ellipse cx="88" cy="96" rx="11" ry="5" /><ellipse cx="110" cy="96" rx="11" ry="5" />
        <ellipse cx="99" cy="89" rx="11" ry="5" />
      </g>
      <path class="shine" d="M79 61v22" />
      <rect class="pine" x="76" y="38" width="48" height="10" rx="4" />
      <g class="coin"><circle cx="100" cy="24" r="9" /><circle class="inner" cx="100" cy="24" r="5.5" /></g>
    </g>
    <g v-else-if="scene === 'done'">
      <path class="leg" d="M100 104V72" />
      <path class="leaf" d="M98 102c-10 0-15-5-15-14 10 0 15 5 15 14z" />
      <path class="leaf light" d="M102 102c0-8 5-13 14-13 0 8-5 13-14 13z" />
      <circle class="gold" cx="100" cy="50" r="27" />
      <circle class="pine" cx="100" cy="50" r="20.5" />
      <path class="check" d="m91 50.500 6.500 6.500 12-13" />
    </g>

    <g v-else>
      <path class="clay" d="M76 78h48l-5 26H81z" />
      <path class="rim" d="M76 78h48l-1.200 6H77.200z" />
      <path class="stem" d="M100 78V50" />
      <path class="leaf" d="M100 66c-15 0-23-8-23-21 15 0 23 8 23 21z" />
      <path class="leaf light" d="M100 54c0-15 8-24 24-25 0 16-9 25-24 25z" />
    </g>
  </svg>
</template>

<style scoped>
/* Illustration colours: they stay the same in every accent. */
.ak-empty-scene {
  --pine: #1c6351; --clay: #e07a45; --gold: #e9b44c; --paper: #fffaf0; --leaf: #3f9364; --leaf-light: #8cc56b; --trunk: #8a5a3c;
  display: block;
  overflow: visible;
}
[data-theme='dark'] .ak-empty-scene {
  --pine: #3f8a74; --clay: #d9764a; --gold: #d8a748; --paper: #f1ecdc; --leaf: #58a878; --leaf-light: #a8d77f; --trunk: #a06e4d;
}
.pine { fill: var(--pine); }
.clay { fill: var(--clay); }
.gold { fill: var(--gold); }
.paper { fill: var(--paper); }
.leaf { fill: var(--leaf); }
.light { fill: var(--leaf-light); }
.trunk { fill: var(--trunk); }
.deep, .rim { fill: #3a1d0c; fill-opacity: .16; }
.shade { fill: #0c2a23; fill-opacity: .13; }
.stem, .leg, .tick, .hand, .mark, .shine, .check { fill: none; stroke-linecap: round; }
.stem { stroke: var(--leaf); stroke-width: 3; }
.leg { stroke: var(--pine); stroke-width: 5; }
.tick { stroke: #1c6351; stroke-opacity: .4; stroke-width: 2; }
.hand { stroke: #143f35; stroke-width: 3.5; stroke-linejoin: round; }
.mark { stroke: #fffaf0; stroke-opacity: .6; stroke-width: 3; }
.check { stroke: #fffaf0; stroke-width: 5; stroke-linejoin: round; }
.glass { fill: var(--bg-elevated); fill-opacity: .6; stroke: var(--pine); stroke-opacity: .5; stroke-width: 2.5; }
.shine { stroke: #fff; stroke-opacity: .8; stroke-width: 3.5; }
.coin { fill: var(--gold); stroke: #b57f22; stroke-width: 1.5; }
.inner { fill: none; }
</style>

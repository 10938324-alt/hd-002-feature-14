<script setup>
import Leaderboard from './components/Leaderboard.vue';
import MarketHeader from './components/MarketHeader.vue';
import SkillDetail from './components/SkillDetail.vue';
import SkillFilters from './components/SkillFilters.vue';
import SkillForm from './components/SkillForm.vue';
import SkillList from './components/SkillList.vue';
import { useSkillMarket } from './composables/useSkillMarket';

const {
  filters,
  filteredSkills,
  marketStats,
  rankings,
  selectedSkill,
  selectedSkillId,
  addReview,
  createSkill,
  resetFilters,
  resetSkills,
  selectSkill,
  updateStatus,
} = useSkillMarket();
</script>

<template>
  <main class="app-shell">
    <MarketHeader :stats="marketStats" @reset-data="resetSkills" />

    <section class="workspace">
      <aside class="sidebar">
        <SkillForm @submit-skill="createSkill" />
        <Leaderboard :rankings="rankings" />
      </aside>

      <section class="market-column">
        <SkillFilters v-model:filters="filters" @reset="resetFilters" />
        <div class="content-grid">
          <SkillList :skills="filteredSkills" :selected-id="selectedSkillId" @select-skill="selectSkill" />
          <SkillDetail :skill="selectedSkill" @update-status="updateStatus" @add-review="addReview" />
        </div>
      </section>
    </section>
  </main>
</template>

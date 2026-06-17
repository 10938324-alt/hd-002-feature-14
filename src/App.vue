<script setup>
import { computed } from 'vue';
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
  currentUser,
  addReview,
  createSkill,
  getVisibleContact,
  isContactHidden,
  isSkillMatchedUser,
  isSkillOwner,
  resetFilters,
  resetSkills,
  selectSkill,
  updateStatus,
} = useSkillMarket();

const visibleContact = computed(() => getVisibleContact(selectedSkill.value));
const contactIsHidden = computed(() => isContactHidden(selectedSkill.value));
const isOwner = computed(() => isSkillOwner(selectedSkill.value));
const isMatchedUser = computed(() => isSkillMatchedUser(selectedSkill.value));
</script>

<template>
  <main class="app-shell">
    <MarketHeader :stats="marketStats" @reset-data="resetSkills" />

    <section class="workspace">
      <aside class="sidebar">
        <SkillForm :current-user="currentUser" @submit-skill="createSkill" />
        <Leaderboard :rankings="rankings" />
      </aside>

      <section class="market-column">
        <SkillFilters v-model:filters="filters" @reset="resetFilters" />
        <div class="content-grid">
          <SkillList :skills="filteredSkills" :selected-id="selectedSkillId" @select-skill="selectSkill" />
          <SkillDetail
            :skill="selectedSkill"
            :current-user="currentUser"
            :visible-contact="visibleContact"
            :is-contact-hidden="contactIsHidden"
            :is-owner="isOwner"
            :is-matched-user="isMatchedUser"
            @update-status="updateStatus"
            @add-review="addReview"
          />
        </div>
      </section>
    </section>
  </main>
</template>

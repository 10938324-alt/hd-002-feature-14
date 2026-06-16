<script setup>
import { getAverageRating, getPositiveRate, getRankingScore } from '../utils/skillMetrics';

defineProps({
  rankings: {
    type: Array,
    required: true,
  },
});
</script>

<template>
  <section class="panel leaderboard-panel">
    <div class="section-heading">
      <p class="eyebrow">达人榜</p>
      <h2>技能达人排行榜</h2>
    </div>
    <ol class="leaderboard-list">
      <li v-for="(skill, index) in rankings.slice(0, 6)" :key="skill.id">
        <span class="rank-index">{{ index + 1 }}</span>
        <div>
          <strong>{{ skill.ownerName }}</strong>
          <p>{{ skill.title }} · 完成 {{ skill.completedCount }} 次</p>
        </div>
        <span class="rank-score">{{ Math.round(getRankingScore(skill)) }}</span>
        <small>好评 {{ getPositiveRate(skill.reviews) }}% · {{ getAverageRating(skill.reviews) || '暂无' }} 星</small>
      </li>
    </ol>
  </section>
</template>

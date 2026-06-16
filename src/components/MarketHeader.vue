<script setup>
defineProps({
  stats: {
    type: Object,
    required: true,
  },
});

defineEmits(['reset-data']);
</script>

<template>
  <header class="market-header">
    <div>
      <p class="eyebrow">邻里互助 / 技能换技能</p>
      <h1>社区技能交换集市</h1>
      <p class="header-copy">
        发布你能提供的技能，找到想学习的人，自行协商交换时间地点。
      </p>
    </div>
    <div class="header-actions">
      <div class="stats-grid" aria-label="集市统计">
        <span><strong>{{ stats.total }}</strong> 技能</span>
        <span><strong>{{ stats.open }}</strong> 开放</span>
        <span><strong>{{ stats.completed }}</strong> 完成</span>
        <span><strong>{{ stats.reviews }}</strong> 评价</span>
      </div>
      <button class="ghost-button" type="button" @click="$emit('reset-data')">恢复示例数据</button>
    </div>
  </header>
</template>

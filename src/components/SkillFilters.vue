<script setup>
import { areas, skillCategories } from '../data/options';

defineProps({
  filters: {
    type: Object,
    required: true,
  },
});

defineEmits(['update:filters', 'reset']);

function updateFilter(filters, emit, key, value) {
  emit('update:filters', { ...filters, [key]: value });
}
</script>

<template>
  <section class="panel filters-panel" aria-label="技能筛选">
    <div>
      <label for="category-filter">技能类别</label>
      <select
        id="category-filter"
        :value="filters.category"
        @change="updateFilter(filters, $emit, 'category', $event.target.value)"
      >
        <option>全部</option>
        <option v-for="category in skillCategories" :key="category">{{ category }}</option>
      </select>
    </div>
    <div>
      <label for="area-filter">所在区域</label>
      <select id="area-filter" :value="filters.area" @change="updateFilter(filters, $emit, 'area', $event.target.value)">
        <option>全部</option>
        <option v-for="area in areas" :key="area">{{ area }}</option>
      </select>
    </div>
    <button class="secondary-button" type="button" @click="$emit('reset')">清空筛选</button>
  </section>
</template>

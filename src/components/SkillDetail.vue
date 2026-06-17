<script setup>
import { computed, reactive, watch } from 'vue';
import { statusOptions, contactVisibilityOptions } from '../data/options';
import { getAverageRating, getPositiveRate, getReputationScore, getStatusLabel } from '../utils/skillMetrics';

const props = defineProps({
  skill: {
    type: Object,
    default: null,
  },
  currentUser: {
    type: String,
    default: '',
  },
  visibleContact: {
    type: String,
    default: '',
  },
  isContactHidden: {
    type: Boolean,
    default: false,
  },
  isOwner: {
    type: Boolean,
    default: false,
  },
  isMatchedUser: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['update-status', 'add-review']);

const reviewForm = reactive({
  author: '',
  rating: 5,
  text: '',
});

watch(
  () => props.currentUser,
  (user) => {
    if (user && !reviewForm.author) {
      reviewForm.author = user;
    }
  },
  { immediate: true }
);

const averageRating = computed(() => (props.skill ? getAverageRating(props.skill.reviews) : 0));
const positiveRate = computed(() => (props.skill ? getPositiveRate(props.skill.reviews) : 0));
const reputation = computed(() => (props.skill ? getReputationScore(props.skill) : 0));

const visibilityLabel = computed(() => {
  if (!props.skill) return '';
  const option = contactVisibilityOptions.find((o) => o.value === props.skill.contactVisibility);
  return option ? option.label : '公开显示';
});

function submitReview() {
  if (!props.skill) return;
  emit('add-review', props.skill.id, { ...reviewForm, rating: Number(reviewForm.rating) });
  reviewForm.author = '';
  reviewForm.rating = 5;
  reviewForm.text = '';
}
</script>

<template>
  <section class="panel detail-panel">
    <div v-if="!skill" class="empty-state">选择一个技能查看详情。</div>

    <template v-else>
      <div class="detail-header">
        <div>
          <p class="eyebrow">{{ skill.category }} · {{ skill.area }}</p>
          <h2>{{ skill.title }}</h2>
          <p class="muted">
            发布人：{{ skill.ownerName }}
            <span v-if="isOwner" class="owner-badge">（我发布的）</span>
          </p>
          <p v-if="skill.matchedUserName" class="muted">
            匹配人：{{ skill.matchedUserName }}
            <span v-if="isMatchedUser" class="owner-badge">（我）</span>
          </p>
        </div>
        <span class="status-chip large" :class="skill.status">{{ getStatusLabel(skill.status, statusOptions) }}</span>
      </div>

      <div class="metric-row">
        <span><strong>{{ reputation }}</strong>信誉分</span>
        <span><strong>{{ skill.completedCount }}</strong>完成次数</span>
        <span><strong>{{ averageRating || '暂无' }}</strong>平均评分</span>
        <span><strong>{{ positiveRate }}%</strong>好评率</span>
      </div>

      <dl class="detail-list">
        <div>
          <dt>技能描述</dt>
          <dd>{{ skill.description }}</dd>
        </div>
        <div>
          <dt>希望学习</dt>
          <dd>{{ skill.wantedSkill }}</dd>
        </div>
        <div>
          <dt>可交换时段</dt>
          <dd>{{ skill.schedule }}</dd>
        </div>
        <div>
          <dt>
            联系方式
            <span class="visibility-tag">{{ visibilityLabel }}</span>
          </dt>
          <dd :class="{ 'contact-hidden': isContactHidden }">{{ visibleContact }}</dd>
        </div>
      </dl>

      <div class="status-control">
        <label for="status-select">交换状态</label>
        <select id="status-select" :value="skill.status" @change="$emit('update-status', skill.id, $event.target.value)">
          <option v-for="status in statusOptions" :key="status.value" :value="status.value">{{ status.label }}</option>
        </select>
      </div>

      <div class="reviews-block">
        <div class="section-heading compact">
          <p class="eyebrow">互评记录</p>
          <h3>完成后评价</h3>
        </div>

        <form class="review-form" @submit.prevent="submitReview">
          <input v-model.trim="reviewForm.author" required maxlength="16" placeholder="你的称呼" />
          <select v-model="reviewForm.rating" required>
            <option v-for="rating in [5, 4, 3, 2, 1]" :key="rating" :value="rating">{{ rating }} 星</option>
          </select>
          <input v-model.trim="reviewForm.text" required maxlength="80" placeholder="写下本次交换体验" />
          <button class="secondary-button" type="submit">提交评价</button>
        </form>

        <ul class="review-list">
          <li v-for="review in skill.reviews" :key="review.id">
            <div>
              <strong>{{ review.author }}</strong>
              <span>{{ review.createdAt }}</span>
            </div>
            <p>{{ '★'.repeat(review.rating) }}{{ '☆'.repeat(5 - review.rating) }} · {{ review.text }}</p>
          </li>
        </ul>
      </div>
    </template>
  </section>
</template>

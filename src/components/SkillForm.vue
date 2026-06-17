<script setup>
import { reactive, watch } from 'vue';
import { areas, skillCategories, contactVisibilityOptions, VISIBILITY_PUBLIC } from '../data/options';

const props = defineProps({
  currentUser: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['submit-skill']);

const form = reactive({
  ownerName: '',
  title: '',
  category: skillCategories[0],
  description: '',
  wantedSkill: '',
  schedule: '',
  area: areas[0],
  contact: '',
  contactVisibility: VISIBILITY_PUBLIC,
});

watch(
  () => props.currentUser,
  (user) => {
    if (user && !form.ownerName) {
      form.ownerName = user;
    }
  },
  { immediate: true }
);

function resetForm() {
  form.title = '';
  form.category = skillCategories[0];
  form.description = '';
  form.wantedSkill = '';
  form.schedule = '';
  form.area = areas[0];
  form.contact = '';
  form.contactVisibility = VISIBILITY_PUBLIC;
}

function submitForm() {
  emit('submit-skill', { ...form });
  resetForm();
}
</script>

<template>
  <section class="panel">
    <div class="section-heading">
      <p class="eyebrow">发布交换</p>
      <h2>登记你的技能</h2>
    </div>
    <form class="skill-form" @submit.prevent="submitForm">
      <div class="field-pair">
        <label>
          发布人
          <input v-model.trim="form.ownerName" required maxlength="18" placeholder="例如：王小禾" />
        </label>
        <label>
          技能名称
          <input v-model.trim="form.title" required maxlength="28" placeholder="例如：吉他入门" />
        </label>
      </div>

      <div class="field-pair">
        <label>
          类别
          <select v-model="form.category" required>
            <option v-for="category in skillCategories" :key="category">{{ category }}</option>
          </select>
        </label>
        <label>
          所在区域
          <select v-model="form.area" required>
            <option v-for="area in areas" :key="area">{{ area }}</option>
          </select>
        </label>
      </div>

      <label>
        技能描述
        <textarea v-model.trim="form.description" required rows="4" maxlength="180" placeholder="说明可提供的内容、适合人群和交换方式"></textarea>
      </label>

      <div class="field-pair">
        <label>
          希望学习
          <input v-model.trim="form.wantedSkill" required maxlength="30" placeholder="例如：烘焙、摄影" />
        </label>
        <label>
          可交换时段
          <input v-model.trim="form.schedule" required maxlength="40" placeholder="例如：周末下午" />
        </label>
      </div>

      <div class="field-pair">
        <label>
          联系方式
          <input v-model.trim="form.contact" required maxlength="40" placeholder="微信、电话或邮箱" />
        </label>
        <label>
          联系方式可见性
          <select v-model="form.contactVisibility" required>
            <option v-for="option in contactVisibilityOptions" :key="option.value" :value="option.value">{{ option.label }}</option>
          </select>
        </label>
      </div>

      <button class="primary-button" type="submit">发布技能</button>
    </form>
  </section>
</template>

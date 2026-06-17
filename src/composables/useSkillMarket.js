import { computed, ref, watch } from 'vue';
import {
  resetSkills as resetStoredSkills,
  loadSkills,
  saveSkills,
  loadCurrentUser,
  saveCurrentUser,
} from '../services/storageService';
import { getRankingScore } from '../utils/skillMetrics';
import { VISIBILITY_PUBLIC, VISIBILITY_MATCHED, VISIBILITY_COMPLETED } from '../data/options';

const emptyFilters = {
  category: '全部',
  area: '全部',
};

export function useSkillMarket() {
  const skills = ref(loadSkills());
  const selectedSkillId = ref(skills.value[0]?.id || '');
  const filters = ref({ ...emptyFilters });
  const currentUser = ref(loadCurrentUser());

  watch(
    skills,
    (nextSkills) => {
      saveSkills(nextSkills);
      if (nextSkills.length && !nextSkills.some((skill) => skill.id === selectedSkillId.value)) {
        selectedSkillId.value = nextSkills[0].id;
      }
    },
    { deep: true }
  );

  watch(currentUser, (nextUser) => {
    saveCurrentUser(nextUser);
  });

  const filteredSkills = computed(() => {
    return skills.value.filter((skill) => {
      const matchesCategory = filters.value.category === '全部' || skill.category === filters.value.category;
      const matchesArea = filters.value.area === '全部' || skill.area === filters.value.area;
      return matchesCategory && matchesArea;
    });
  });

  const selectedSkill = computed(() => {
    return skills.value.find((skill) => skill.id === selectedSkillId.value) || filteredSkills.value[0] || null;
  });

  const rankings = computed(() => {
    return [...skills.value].sort((first, second) => getRankingScore(second) - getRankingScore(first));
  });

  const marketStats = computed(() => {
    const completed = skills.value.reduce((sum, skill) => sum + skill.completedCount, 0);
    const open = skills.value.filter((skill) => skill.status === 'open').length;
    const reviews = skills.value.reduce((sum, skill) => sum + skill.reviews.length, 0);
    return { total: skills.value.length, completed, open, reviews };
  });

  function isSkillOwner(skill) {
    if (!skill || !currentUser.value) return false;
    return skill.ownerName === currentUser.value;
  }

  function isSkillMatchedUser(skill) {
    if (!skill || !currentUser.value) return false;
    return skill.matchedUserName === currentUser.value;
  }

  function canViewContact(skill) {
    if (!skill) return false;
    if (isSkillOwner(skill)) return true;

    const visibility = skill.contactVisibility || VISIBILITY_PUBLIC;
    if (visibility === VISIBILITY_PUBLIC) return true;

    if (visibility === VISIBILITY_MATCHED) {
      return isSkillMatchedUser(skill) && (skill.status === 'matched' || skill.status === 'completed');
    }

    if (visibility === VISIBILITY_COMPLETED) {
      return isSkillMatchedUser(skill) && skill.status === 'completed';
    }

    return true;
  }

  function getVisibleContact(skill) {
    if (!skill) return '';

    if (canViewContact(skill)) {
      return skill.contact;
    }

    const visibility = skill.contactVisibility || VISIBILITY_PUBLIC;

    if (visibility === VISIBILITY_MATCHED) {
      return '双方匹配后可查看联系方式';
    }

    if (visibility === VISIBILITY_COMPLETED) {
      return '交换完成后可查看联系方式';
    }

    return skill.contact;
  }

  function isContactHidden(skill) {
    if (!skill) return false;
    return !canViewContact(skill);
  }

  function selectSkill(skillId) {
    selectedSkillId.value = skillId;
  }

  function createSkill(payload) {
    if (payload.ownerName) {
      currentUser.value = payload.ownerName;
    }

    const skill = {
      ...payload,
      contactVisibility: payload.contactVisibility || VISIBILITY_PUBLIC,
      matchedUserName: '',
      id: `skill-${Date.now()}`,
      status: 'open',
      completedCount: 0,
      reviews: [],
      createdAt: new Date().toISOString(),
    };

    skills.value = [skill, ...skills.value];
    selectedSkillId.value = skill.id;
  }

  function updateStatus(skillId, status) {
    skills.value = skills.value.map((skill) => {
      if (skill.id !== skillId) return skill;
      const completedIncrement = status === 'completed' && skill.status !== 'completed' ? 1 : 0;
      let nextMatchedUserName = skill.matchedUserName;
      if (
        status === 'matched' &&
        skill.status !== 'matched' &&
        currentUser.value &&
        currentUser.value !== skill.ownerName &&
        !skill.matchedUserName
      ) {
        nextMatchedUserName = currentUser.value;
      }
      if (status === 'open') {
        nextMatchedUserName = '';
      }
      return {
        ...skill,
        status,
        matchedUserName: nextMatchedUserName,
        completedCount: skill.completedCount + completedIncrement,
      };
    });
  }

  function addReview(skillId, review) {
    skills.value = skills.value.map((skill) => {
      if (skill.id !== skillId) return skill;
      return {
        ...skill,
        reviews: [
          {
            ...review,
            id: `review-${Date.now()}`,
            createdAt: new Date().toISOString().slice(0, 10),
          },
          ...skill.reviews,
        ],
      };
    });
  }

  function resetFilters() {
    filters.value = { ...emptyFilters };
  }

  function resetSkills() {
    skills.value = resetStoredSkills();
    selectedSkillId.value = skills.value[0]?.id || '';
    resetFilters();
  }

  return {
    filters,
    filteredSkills,
    marketStats,
    rankings,
    selectedSkill,
    selectedSkillId,
    skills,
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
  };
}

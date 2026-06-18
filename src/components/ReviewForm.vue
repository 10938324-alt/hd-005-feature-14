<script setup>
import { reactive, computed } from 'vue';

const props = defineProps({
  label: {
    type: String,
    required: true
  },
  target: {
    type: String,
    default: 'owner',
    validator: (value) => ['owner', 'borrower'].includes(value)
  }
});

const emit = defineEmits(['submit']);

const isBorrowerReview = computed(() => props.target === 'borrower');

const form = reactive({
  rating: 5,
  reviewer: '',
  text: '',
  borrowerName: '',
  returnedOnTime: true,
  toolConditionGood: true
});

function submitReview() {
  if (!form.text.trim()) return;

  const payload = {
    rating: form.rating,
    reviewer: form.reviewer,
    text: form.text
  };

  if (isBorrowerReview.value) {
    payload.borrowerName = form.borrowerName;
    payload.returnedOnTime = form.returnedOnTime;
    payload.toolConditionGood = form.toolConditionGood;
  }

  emit('submit', payload);

  form.rating = 5;
  form.reviewer = '';
  form.text = '';
  form.borrowerName = '';
  form.returnedOnTime = true;
  form.toolConditionGood = true;
}
</script>

<template>
  <form class="review-form" @submit.prevent="submitReview">
    <h4>{{ label }}</h4>
    <div class="review-fields">
      <label>
        星级
        <select v-model.number="form.rating">
          <option v-for="star in [5, 4, 3, 2, 1]" :key="star" :value="star">{{ star }} 星</option>
        </select>
      </label>
      <label>
        评价人
        <input v-model="form.reviewer" placeholder="姓名或昵称" />
      </label>
    </div>
    <div v-if="isBorrowerReview" class="review-fields borrower-fields">
      <label class="full-width">
        借用者姓名
        <input v-model="form.borrowerName" placeholder="请填写借用者姓名以便统计信誉分" required />
      </label>
    </div>
    <div v-if="isBorrowerReview" class="review-checks">
      <label class="check-item">
        <input type="checkbox" v-model="form.returnedOnTime" />
        <span>按时归还</span>
      </label>
      <label class="check-item">
        <input type="checkbox" v-model="form.toolConditionGood" />
        <span>工具完好</span>
      </label>
    </div>
    <textarea v-model="form.text" required rows="3" placeholder="写下借用体验或归还情况"></textarea>
    <button class="secondary-button" type="submit">提交评价</button>
  </form>
</template>

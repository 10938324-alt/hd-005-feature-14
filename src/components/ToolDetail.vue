<script setup>
import { computed } from 'vue';
import { TOOL_STATUSES } from '../constants/toolOptions';
import { averageRating, favorableRate } from '../utils/ratings';
import ReviewForm from './ReviewForm.vue';

const props = defineProps({
  tool: {
    type: Object,
    default: null
  },
  getBorrowerReputation: {
    type: Function,
    default: () => null
  }
});

const emit = defineEmits(['status-change', 'review']);

const ownerAverage = computed(() => (props.tool ? averageRating(props.tool.ownerReviews) : 0));
const ownerGoodRate = computed(() => (props.tool ? favorableRate(props.tool.ownerReviews) : 0));

const uniqueBorrowers = computed(() => {
  if (!props.tool) return [];
  const map = new Map();
  props.tool.borrowerReviews.forEach((r) => {
    const name = r.borrowerName || r.reviewer;
    if (!name) return;
    if (!map.has(name)) {
      const rep = props.getBorrowerReputation(name);
      map.set(name, {
        name,
        reputation: rep,
        latestReview: r
      });
    }
  });
  return Array.from(map.values());
});

function scoreLevel(score) {
  if (score >= 85) return { label: '优秀', cls: 'level-excellent' };
  if (score >= 70) return { label: '良好', cls: 'level-good' };
  if (score >= 55) return { label: '一般', cls: 'level-normal' };
  if (score > 0) return { label: '待观察', cls: 'level-warning' };
  return { label: '暂无', cls: 'level-none' };
}

function submitReview(target, review) {
  emit('review', target, review);
}
</script>

<template>
  <aside class="panel detail-panel">
    <template v-if="tool">
      <div class="detail-photo">
        <img v-if="tool.photo" :src="tool.photo" :alt="tool.name" />
        <div v-else>{{ tool.name.slice(0, 2) }}</div>
      </div>

      <div class="detail-title">
        <div>
          <p>{{ tool.category }} · {{ tool.condition }}</p>
          <h2>{{ tool.name }}</h2>
        </div>
        <select :value="tool.status" @change="emit('status-change', $event.target.value)">
          <option v-for="status in TOOL_STATUSES" :key="status" :value="status">{{ status }}</option>
        </select>
      </div>

      <dl class="detail-grid">
        <div>
          <dt>存放位置</dt>
          <dd>{{ tool.location }}</dd>
        </div>
        <div>
          <dt>费用</dt>
          <dd>{{ tool.pricing }}</dd>
        </div>
        <div>
          <dt>可借用时段</dt>
          <dd>{{ tool.availability }}</dd>
        </div>
        <div>
          <dt>联系人方式</dt>
          <dd>{{ tool.contact }}</dd>
        </div>
      </dl>

      <div class="owner-summary">
        <div>
          <span>拥有者</span>
          <strong>{{ tool.ownerName }}</strong>
        </div>
        <div>
          <span>共享次数</span>
          <strong>{{ tool.shareCount }}</strong>
        </div>
        <div>
          <span>好评率</span>
          <strong>{{ ownerGoodRate || 0 }}%</strong>
        </div>
        <div>
          <span>均分</span>
          <strong>{{ ownerAverage || '暂无' }}</strong>
        </div>
      </div>

      <div class="reviews-block">
        <ReviewForm label="借用者评价工具拥有者" target="owner" @submit="submitReview('owner', $event)" />
        <ReviewForm label="工具拥有者评价借用者" target="borrower" @submit="submitReview('borrower', $event)" />
      </div>

      <div class="reviews-list">
        <h3>工具评价</h3>
        <article v-for="review in tool.ownerReviews" :key="review.id">
          <span>{{ '★'.repeat(review.rating) }}</span>
          <p>{{ review.text }}</p>
          <small>{{ review.reviewer }} · {{ review.createdAt }}</small>
        </article>
        <p v-if="!tool.ownerReviews.length" class="muted">暂无工具评价</p>

        <h3>借用者评价 <span class="sub-title">（含信誉分）</span></h3>

        <div v-if="uniqueBorrowers.length" class="borrower-reputation-overview">
          <div
            v-for="b in uniqueBorrowers"
            :key="b.name"
            class="borrower-card"
            :class="{ 'declining-alert': b.reputation?.declining }"
          >
            <div class="borrower-card-header">
              <div class="borrower-name-block">
                <strong>{{ b.name }}</strong>
                <span v-if="b.reputation?.declining" class="decline-badge">⚠ 连续下降</span>
              </div>
              <div v-if="b.reputation" class="reputation-score" :class="scoreLevel(b.reputation.currentScore).cls">
                <span class="score-num">{{ b.reputation.currentScore }}</span>
                <span class="score-label">{{ scoreLevel(b.reputation.currentScore).label }}</span>
              </div>
              <div v-else class="reputation-score level-none">
                <span class="score-num">—</span>
                <span class="score-label">暂无</span>
              </div>
            </div>

            <div v-if="b.reputation?.history?.length" class="reputation-trend">
              <div class="trend-header">
                <span>近三月趋势</span>
                <span class="trend-count">累计 {{ b.reputation.reviewCount }} 次借用</span>
              </div>
              <div class="trend-bars">
                <div
                  v-for="(item, idx) in b.reputation.history"
                  :key="item.month"
                  class="trend-bar-item"
                >
                  <div class="bar-wrapper">
                    <div
                      class="bar-fill"
                      :class="{
                        'bar-declining': b.reputation.declining && idx === b.reputation.history.length - 1,
                        'bar-none': item.count === 0
                      }"
                      :style="{ height: (item.count > 0 ? (item.score || 1) + '%' : '8%') }"
                    ></div>
                  </div>
                  <div class="bar-label">
                    <small>{{ item.label }}</small>
                    <b>{{ item.count > 0 ? item.score : '—' }}</b>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <article v-for="review in tool.borrowerReviews" :key="review.id" class="borrower-review-item">
          <div class="review-meta-row">
            <span>{{ '★'.repeat(review.rating) }}</span>
            <span class="review-tags">
              <span v-if="review.returnedOnTime" class="tag tag-ok">按时</span>
              <span v-else-if="review.returnedOnTime === false" class="tag tag-bad">逾期</span>
              <span v-if="review.toolConditionGood" class="tag tag-ok">完好</span>
              <span v-else-if="review.toolConditionGood === false" class="tag tag-bad">损坏</span>
            </span>
          </div>
          <p>{{ review.text }}</p>
          <small>
            借用者：<b>{{ review.borrowerName || '未填写' }}</b>
            · 评价人：{{ review.reviewer }}
            · {{ review.createdAt }}
          </small>
        </article>
        <p v-if="!tool.borrowerReviews.length" class="muted">暂无借用者评价</p>
      </div>
    </template>
    <div v-else class="empty-state">请选择一个工具查看详情</div>
  </aside>
</template>

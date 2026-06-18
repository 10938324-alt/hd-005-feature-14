export const TOOL_CATEGORIES = [
  '电动工具',
  '户外装备',
  '家居用品',
  '维修工具',
  '厨房电器',
  '影音设备',
  '其他'
];

export const TOOL_CONDITIONS = ['全新', '九成新', '良好', '有使用痕迹', '需谨慎使用'];

export const TOOL_STATUSES = ['可借用', '已借出', '维护中'];

export const INITIAL_TOOLS = [
  {
    id: 'tool-drill',
    name: '博世冲击电钻',
    category: '电动工具',
    condition: '良好',
    location: '海棠苑 3 号楼',
    pricing: '押金50元',
    availability: '周末 9:00-18:00',
    contact: '王师傅 13800001111',
    photo: '',
    status: '可借用',
    ownerName: '王建国',
    shareCount: 12,
    borrowerReviews: [
      { id: 'br-1', rating: 5, text: '沟通准时，工具归还干净。', reviewer: '王建国', borrowerName: '李女士', returnedOnTime: true, toolConditionGood: true, createdAt: '2026-05-18' },
      { id: 'br-2', rating: 4, text: '归还稍微晚了半天，但工具状态良好。', reviewer: '王建国', borrowerName: '陈先生', returnedOnTime: false, toolConditionGood: true, createdAt: '2026-06-02' },
      { id: 'br-3', rating: 5, text: '非常守时，工具完好无损。', reviewer: '王建国', borrowerName: '周阿姨', returnedOnTime: true, toolConditionGood: true, createdAt: '2026-06-10' }
    ],
    ownerReviews: [
      { id: 'or-1', rating: 5, text: '电钻很稳，钻墙效率高。', reviewer: '李女士', createdAt: '2026-05-12' },
      { id: 'or-2', rating: 4, text: '配件齐全，借还方便。', reviewer: '陈先生', createdAt: '2026-05-30' }
    ],
    createdAt: '2026-05-01T09:00:00.000Z'
  },
  {
    id: 'tool-ladder',
    name: '折叠人字梯',
    category: '家居用品',
    condition: '九成新',
    location: '梧桐里南区',
    pricing: '免费借用',
    availability: '工作日晚上或周日全天',
    contact: '赵女士 微信 zhao-tools',
    photo: '',
    status: '已借出',
    ownerName: '赵敏',
    shareCount: 18,
    borrowerReviews: [
      { id: 'br-4', rating: 5, text: '按时归还，梯子干净整洁。', reviewer: '赵敏', borrowerName: '李女士', returnedOnTime: true, toolConditionGood: true, createdAt: '2026-04-22' },
      { id: 'br-5', rating: 3, text: '归还延迟，有轻微划痕。', reviewer: '赵敏', borrowerName: '吴先生', returnedOnTime: false, toolConditionGood: false, createdAt: '2026-05-08' },
      { id: 'br-6', rating: 4, text: '准时，整体不错。', reviewer: '赵敏', borrowerName: '郑女士', returnedOnTime: true, toolConditionGood: true, createdAt: '2026-05-20' },
      { id: 'br-7', rating: 5, text: '非常好的借用者。', reviewer: '赵敏', borrowerName: '李女士', returnedOnTime: true, toolConditionGood: true, createdAt: '2026-06-05' }
    ],
    ownerReviews: [
      { id: 'or-3', rating: 5, text: '梯子很稳，搬运也方便。', reviewer: '周阿姨', createdAt: '2026-04-20' },
      { id: 'or-4', rating: 5, text: '邻里共享很省心。', reviewer: '刘先生', createdAt: '2026-05-06' }
    ],
    createdAt: '2026-04-10T14:30:00.000Z'
  },
  {
    id: 'tool-projector',
    name: '便携投影仪',
    category: '影音设备',
    condition: '良好',
    location: '星河湾东门',
    pricing: '日租10元',
    availability: '提前一天预约',
    contact: '林同学 18600002222',
    photo: '',
    status: '可借用',
    ownerName: '林晨',
    shareCount: 9,
    borrowerReviews: [
      { id: 'br-8', rating: 2, text: '归还延迟两天，遥控器丢失。', reviewer: '林晨', borrowerName: '吴先生', returnedOnTime: false, toolConditionGood: false, createdAt: '2026-04-15' },
      { id: 'br-9', rating: 4, text: '准时归还，稍有灰尘。', reviewer: '林晨', borrowerName: '陈先生', returnedOnTime: true, toolConditionGood: true, createdAt: '2026-05-28' }
    ],
    ownerReviews: [
      { id: 'or-5', rating: 4, text: '画面清楚，适合家庭观影。', reviewer: '孙先生', createdAt: '2026-05-25' }
    ],
    createdAt: '2026-05-15T19:20:00.000Z'
  }
];

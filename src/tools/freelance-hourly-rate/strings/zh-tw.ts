import type { RateStrings } from '../i18n';

const zhTw: RateStrings = {
	takeHome: '每年想實領的收入',
	takeHomeHint: '扣除所得稅後，相當於同等職位上班族的實領薪水',
	expenses: '每年營運費用',
	expensesHint: '軟體、設備、保險、記帳士、勞健保自付額、退休提撥……',
	taxRate: '獲利的稅率',
	taxHint: '所得稅加上自行負擔的勞健保等',
	hoursPerWeek: '每週工時',
	weeksOff: '每年休假週數',
	weeksOffHint: '特休、國定假日與病假',
	billablePct: '可計費時間比例',
	billableHint: '其餘時間用在行政、業務、請款與進修',
	buffer: '安全緩衝',
	bufferHint: '應付淡季與客戶延遲付款',
	hourly: '最低時薪',
	daily: '日薪（8 小時）',
	monthly: '每月需要的營收',
	hours: '每年可計費時數',
	summary: '要實領 {takeHome}，你每年需要 {revenue} 的營收，來自 {weeks} 個工作週中的 {hours} 個可計費小時。',
	impossible: '可計費時數為 0 時，任何費率都不夠。請提高工時、可計費比例或工作週數。',
	splitTitle: '每年營收的去向',
	partTakeHome: '實領收入',
	partTax: '稅金',
	partExpenses: '營運費用',
	partBuffer: '安全緩衝',
	billableTitle: '不同可計費比例下的時薪',
	billableCol: '可計費比例',
	hoursCol: '每年可計費時數',
	rateCol: '時薪',
}
;

export default zhTw;

import type { CompoundStrings } from '../i18n';

const zhTw: CompoundStrings = {
	principal: '初始本金',
	monthly: '每月投入',
	rate: '年利率',
	rateHint: '預期年報酬率或存款年利率',
	years: '投資年數',
	frequency: '複利頻率',
	frequencies: {
		annually: '每年',
		semiannually: '每半年',
		quarterly: '每季',
		monthly: '每月',
		daily: '每日',
	},
	advanced: '更多選項',
	timing: '每月投入的時間點',
	timingEnd: '每月月底',
	timingStart: '每月月初',
	growth: '每年調高投入金額',
	inflation: '通膨率',
	inflationHint: '用來換算「今天的購買力」',
	finalBalance: '未來總額',
	totalContributions: '投入本金合計',
	totalInterest: '累積利息',
	realBalance: '換算今天的購買力',
	summary: '實質年利率 {apy}。照這個利率，資金大約每 {double} 年翻一倍。',
	summaryNoGrowth: '利率為 0% 時，總額只會增加你投入的金額。',
	chartTitle: '每年總額',
	legendContrib: '投入本金',
	legendInterest: '利息',
	table: '逐年明細',
	year: '年',
	yearContrib: '投入',
	yearInterest: '利息',
	balance: '總額',
}
;

export default zhTw;

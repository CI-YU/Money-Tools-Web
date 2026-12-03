import type { CarStrings } from '../i18n';

const zhTw: CarStrings = {
	price: '車價',
	down: '頭期款',
	tradeIn: '舊車折抵',
	tradeInOwed: '舊車還沒繳完的貸款',
	tradeInOwedHint: '不足的部分會加進新的貸款',
	taxRate: '另計的稅金',
	taxHint: '以車價減折抵後計算。台灣車價通常已含稅，填 0 即可。',
	fees: '加進貸款的費用',
	feesHint: '領牌、手續費、經銷商費用',
	rate: '年利率',
	months: '貸款期數',
	monthsUnit: '個月',
	payment: '每月還款',
	financed: '貸款金額',
	totalInterest: '總利息',
	totalCost: '這台車的總成本',
	summary: '貸款金額 {financed}（含稅金 {tax} 與費用 {fees}）。分 {term} 還，利息 {interest}，這台車總共花 {total}。',
	negative: '注意：舊車還有 {amount} 的貸款沒繳完，會併入這筆新貸款。',
	termsTitle: '比較不同期數',
	termCol: '期數',
}
;

export default zhTw;

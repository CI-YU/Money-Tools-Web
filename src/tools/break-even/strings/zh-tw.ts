import type { BreakEvenStrings } from '../i18n';

const zhTw: BreakEvenStrings = {
	fixed: '每月固定成本',
	fixedHint: '房租、薪資、軟體、保險等不隨銷量變動的成本',
	price: '單價',
	priceHint: '每件商品、每位客戶、每堂課或每小時',
	variable: '每單位變動成本',
	variableHint: '材料、運費、金流手續費、佣金',
	target: '每月目標利潤',
	units: '每月損益兩平數量',
	revenue: '每月損益兩平營收',
	contribution: '每單位邊際貢獻',
	unitsTarget: '達成目標利潤的數量',
	summary: '每賣出一單位可貢獻 {contribution}（售價的 {margin}）來分攤固定成本。每月要賣 {units} 單位（{revenue}）才能打平，賣 {unitsTarget} 單位（{revenueTarget}）才能賺到 {target}。',
	impossible: '售價不夠支付變動成本，賣得越多虧得越多。請提高售價或降低變動成本。',
	chartTitle: '營收 vs 總成本',
	revenueLine: '營收',
	costLine: '總成本',
	unitsAxis: '數量',
	priceTitle: '不同售價的損益兩平點',
	priceCol: '售價',
	unitsCol: '損益兩平數量',
}
;

export default zhTw;

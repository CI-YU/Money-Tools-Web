import type { VatStrings } from '../i18n';

const zhTw: VatStrings = {
	amount: '金額',
	mode: '我要',
	add: '加上稅金（金額為未稅）',
	remove: '扣除稅金（金額為含稅）',
	country: '國家／稅率',
	custom: '自訂稅率',
	rate: '營業稅／VAT／GST 稅率',
	net: '未稅金額',
	tax: '稅額',
	gross: '含稅金額',
	formulaAdd: '含稅 = {net} × (1 + {rate}) = {gross}',
	formulaRemove: '未稅 = {gross} ÷ (1 + {rate}) = {net}',
	othersTitle: '同一金額在其他國家標準稅率下',
	countryCol: '國家',
	rateCol: '稅率',
	ratesNote: '標準稅率以 2026 年為準。許多國家對食品、書籍、交通等另有較低稅率，請以各國稅務機關公告為準。',
}
;

export default zhTw;

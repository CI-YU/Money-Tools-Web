import type { DtiStrings } from '../i18n';

const zhTw: DtiStrings = {
	income: '每月稅前收入',
	incomeHint: '稅前，包含家中所有有收入的人',
	housing: '房租或房貸月付',
	housingHint: '包含房屋稅、地價稅、保險與管理費',
	car: '車貸',
	student: '學貸',
	cards: '信用卡最低應繳',
	cardsHint: '最低應繳金額，不是卡債總額',
	other: '其他貸款',
	otherHint: '信貸、分期付款、其他固定還款',
	limit: '銀行的上限',
	limitHint: '台灣的銀行審核房貸時，常希望每月還款不超過收入的三分之一，最多約一半',
	dti: '負債收入比',
	housingRatio: '居住支出比',
	total: '每月債務還款',
	room: '距離上限還有',
	good: '遠低於 {limit} 的上限。每月還款再多 {room} 也還能過件，但不代表你應該這樣借。',
	ok: '低於 {limit} 的上限，每月還有 {room} 的空間。銀行通常會接受這個比例。',
	high: '接近 {limit} 的上限，每月只剩 {room} 的空間。先還掉一筆小額貸款或卡債，能提高過件機會。',
	over: '超過 {limit} 的上限，每月多出 {room}。申請前先還掉部分債務、加上共同借款人的收入，或降低借款金額。',
}
;

export default zhTw;

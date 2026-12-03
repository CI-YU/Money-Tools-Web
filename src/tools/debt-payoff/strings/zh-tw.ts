import type { DebtStrings } from '../i18n';

const zhTw: DebtStrings = {
	debts: '你的債務',
	name: '名稱',
	balance: '餘額',
	apr: '年利率',
	minPayment: '每月最低還款',
	remove: '移除',
	add: '新增一筆債務',
	newDebt: '債務',
	extra: '每月可以多還的金額',
	extraHint: '在所有最低還款之外',
	strategy: '顯示還款順序：',
	avalanche: '雪崩法（利率最高的先還）',
	snowball: '雪球法（餘額最小的先還）',
	minimumOnly: '只繳最低還款',
	debtFree: '還清所有債務需要',
	interest: '總利息',
	monthly: '每月還款合計',
	vsMinimum: '如果只繳最低還款，需要 {time}，利息要付 {interest}。',
	vsMinimumNever: '只繳最低還款永遠還不完，因為利息比還款還多。',
	compare: '{better}比{worse}少付 {amount} 的利息。',
	same: '這裡兩種方法的結果相同，因為還款順序一樣。',
	never: '永遠還不完：還款金額不夠付利息。',
	chartTitle: '剩餘債務合計',
	order: '還款順序',
	paidOff: '還清時間',
	monthsFromNow: '第 {n} 個月',
	invalidRow: '請檢查這筆債務的數字',
	noDebts: '請至少新增一筆債務。',
	defaultNames: ['信用卡', '車貸', '信貸'],
}
;

export default zhTw;

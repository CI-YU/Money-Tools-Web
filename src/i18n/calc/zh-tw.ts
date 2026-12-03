import type { CalcStrings } from '../calc';

/** 計算機共用文字（繁體中文）。 */
const zhTw: CalcStrings = {
	currency: '貨幣',
	copyLink: '複製這個結果的連結',
	copied: '已複製連結',
	reset: '重設',
	invalid: '請輸入 {min} 到 {max} 之間的數字。',
	staleNote: '請修正標示的欄位，結果才會更新。',
	restored: '已從這個瀏覽器還原你上次輸入的數值。',
	startOver: '重新開始',
	staleLabel: '尚未更新',
	more: '更多選項',
	changedCount: '已修改 {n} 項',
	removed: '已移除「{name}」。',
	undo: '復原',
	scenarios: '情境',
	conservative: '保守',
	balanced: '中性',
	optimistic: '樂觀',
	downloadCsv: '下載 CSV',
	years: '年',
	months: '個月',
	year: '年',
	month: '月',
	never: '永遠不會',
	duration: {
		year: { one: '{n} 年', other: '{n} 年' },
		month: { one: '{n} 個月', other: '{n} 個月' },
		join: ' ',
	},
};

export default zhTw;

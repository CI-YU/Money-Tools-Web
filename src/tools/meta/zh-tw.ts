import type { LocaleMeta } from '../registry';

/**
 * 繁體中文標題、描述與網址。網址沿用英文 slug（台灣使用者看得懂，也避免中文網址被編碼成 %E5…）。
 * 已發布的 slug 不要再改。
 */
const meta: LocaleMeta = {
	categories: {
		'personal-finance': 'personal-finance',
		freelance: 'freelance',
		tax: 'tax',
	},
	tools: {
		'compound-interest': {
			slug: 'compound-interest-calculator',
			title: '複利計算機：定期定額、複利頻率與通膨',
			name: '複利',
			description: '免費複利計算機，可設定每月定期定額、複利頻率與通膨，逐年看本金與利息如何成長。在瀏覽器中私密計算。',
		},
		'mortgage-overpayment': {
			slug: 'mortgage-overpayment-calculator',
			title: '房貸提前還款計算機',
			name: '房貸提前還款',
			description: '每月多還、每年多還或一次還一筆，看看能省下多少利息、提早幾年還清房貸。免費、私密，任何貨幣都適用。',
		},
		'rent-vs-buy': {
			slug: 'rent-vs-buy-calculator',
			title: '租屋還是買房計算機',
			name: '租屋 vs 買房',
			description: '該租還是該買？把房貸、稅費、維修、買賣成本與投資報酬都算進去，比較兩種選擇隨時間累積的淨資產。',
		},
		'mortgage-affordability': {
			slug: 'mortgage-affordability-calculator',
			title: '買房預算計算機：我買得起多少錢的房子？',
			name: '買房預算',
			description: '依收入、負債、頭期款與房貸利率，估算你買得起多少錢的房子，可用「月付不超過收入三分之一」或自訂上限。免費且私密。',
		},
		'investment-return': {
			slug: 'roi-calculator',
			title: '投資報酬率（ROI）與年化報酬率（CAGR）計算機',
			name: '投資報酬率',
			description: '輸入投入金額、目前價值與持有時間，算出任何投資的總報酬率（ROI）與年化報酬率（CAGR）。',
		},
		'refinance': {
			slug: 'refinance-calculator',
			title: '房貸轉貸計算機：轉貸划算嗎？',
			name: '轉貸',
			description: '比較目前的房貸或貸款與新利率：每月省多少、扣掉轉貸費用後幾個月回本，以及整個貸款期間總共省多少。',
		},
		'withdrawal': {
			slug: 'retirement-withdrawal-calculator',
			title: '退休提領計算機：我的錢夠用多久？',
			name: '存款能用多久',
			description: '每月提領金額隨通膨調整，看看存款能撐多久；或反過來算，想用 20 年或 30 年，每月最多能領多少。',
		},
		'budget': {
			slug: 'budget-calculator',
			title: '50/30/20 預算計算機',
			name: '50/30/20 預算',
			description: '用 50/30/20 法則或自訂比例，把每月實領薪水分成必要支出、想要支出與儲蓄，並看看儲蓄長期能累積多少。',
		},
		'net-worth': {
			slug: 'net-worth-calculator',
			title: '淨資產計算機',
			name: '淨資產',
			description: '把你擁有的資產與欠下的負債加總，算出淨資產、負債比，以及財富的組成。資料不會上傳。',
		},
		'debt-to-income': {
			slug: 'debt-to-income-ratio-calculator',
			title: '負債收入比計算機（DTI）',
			name: '負債收入比',
			description: '算出你的負債收入比與房貸收入比，看看離銀行的核貸上限還有多遠，每月還能再負擔多少還款。',
		},
		'pay-raise': {
			slug: 'pay-raise-calculator',
			title: '加薪計算機：這次加薪實際值多少？',
			name: '加薪',
			description: '看看加薪後的新年薪、每月與每小時多了多少，加薪幅度有沒有贏過通膨，以及五年後的薪水換算成今天的購買力。',
		},
		'fire': {
			slug: 'fire-calculator',
			title: 'FIRE 計算機：我什麼時候可以提早退休？',
			name: 'FIRE 提早退休',
			description: '依收入、支出、儲蓄與 4% 法則，算出你的 FIRE 目標金額，以及還要幾年才能達到財務自由。免費且私密。',
		},
		'debt-payoff': {
			slug: 'debt-payoff-calculator',
			title: '還債計算機：雪球法 vs 雪崩法',
			name: '還債規劃',
			description: '規劃還清信用卡與各種貸款的順序。比較雪球法與雪崩法，看看哪天能無債一身輕、能省下多少利息。',
		},
		'freelance-hourly-rate': {
			slug: 'hourly-rate-calculator',
			title: '接案時薪計算機：我該報價多少？',
			name: '接案時薪',
			description: '依目標實領收入、稅金、開銷、休假與可計費時數，算出接案者或自由工作者最低應該報的時薪與日薪。',
		},
		'loan-payment': {
			slug: 'loan-calculator',
			title: '貸款計算機：每月還款與攤還表',
			name: '貸款月付',
			description: '計算任何固定利率貸款的每月還款、總利息與攤還表，適用信貸、學貸或企業貸款。免費且私密。',
		},
		'car-loan': {
			slug: 'car-loan-calculator',
			title: '車貸計算機',
			name: '車貸',
			description: '把頭期款、舊車折抵、稅金與規費算進去，估算每月車貸，並並列比較 24 到 84 期的還款。',
		},
		'savings-goal': {
			slug: 'savings-goal-calculator',
			title: '存錢目標計算機',
			name: '存錢目標',
			description: '要達成目標，每個月需要存多少？把目前存款與利息算進去，並附逐月圖表。',
		},
		'salary-hourly': {
			slug: 'salary-to-hourly-calculator',
			title: '薪資換算計算機：年薪、月薪、時薪',
			name: '薪資換算',
			description: '在時薪、日薪、週薪、雙週薪、月薪與年薪之間換算。可調整每週工時與支薪週數，符合你的工作。',
		},
		'profit-margin': {
			slug: 'profit-margin-calculator',
			title: '毛利率與加價率計算機',
			name: '毛利率與加價率',
			description: '從成本與售價算出毛利率與加價率，或依目標毛利率反推售價。附毛利率與加價率對照表。',
		},
		'vat': {
			slug: 'vat-calculator',
			title: '營業稅與 VAT 計算機：含稅、未稅換算',
			name: '營業稅 / VAT',
			description: '以任何稅率加上或扣除營業稅、VAT 或 GST，內建台灣 5% 營業稅，以及英國、歐盟、日本、韓國、澳洲等國的標準稅率。',
		},
		'credit-card-payoff': {
			slug: 'credit-card-payoff-calculator',
			title: '信用卡還款計算機',
			name: '信用卡還款',
			description: '用固定月付或目標日期，看看還清信用卡要多久、要付多少循環利息，並和只繳最低應繳金額比較。',
		},
		'retirement': {
			slug: 'retirement-calculator',
			title: '退休金試算計算機',
			name: '退休儲蓄',
			description: '試算退休時能存到多少，以及每年可提供多少收入，同時顯示未來金額與換算成今天的購買力。',
		},
		'inflation': {
			slug: 'inflation-calculator',
			title: '通膨計算機：未來物價與購買力',
			name: '通膨',
			description: '看看今天的價格未來會變成多少、通膨如何侵蝕現金的購買力，以及扣除通膨後的實質報酬。',
		},
		'emergency-fund': {
			slug: 'emergency-fund-calculator',
			title: '緊急預備金計算機',
			name: '緊急預備金',
			description: '緊急預備金該存多少？加總每月必要開銷，選擇要準備幾個月，再看看要多久才能存到。',
		},
		'break-even': {
			slug: 'break-even-calculator',
			title: '損益兩平計算機',
			name: '損益兩平',
			description: '算出每個月需要賣出多少數量、多少營收才能打平固定與變動成本，以及要達成獲利目標需要多少銷售。',
		},
		'invoice-generator': {
			slug: 'invoice-generator',
			title: '免費發票／請款單產生器（PDF）',
			name: '請款單產生器',
			description: '在瀏覽器中製作專業的請款單並存成 PDF。可加入品項、稅金與折扣，免註冊、不上傳任何資料。',
		},
	},
};

export default meta;

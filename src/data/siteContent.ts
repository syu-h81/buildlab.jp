interface Service {
	number: string;
	label: string;
	title: string;
	text: string;
}

export const workFilters = ['All', 'Corporate', 'Service', 'Landing Page', 'WordPress', 'EC'] as const;
export type WorkFilter = (typeof workFilters)[number];

export interface Work {
	image: string;
	title: string;
	category: string;
	area: string;
	filter: Exclude<WorkFilter, 'All'>;
}

interface PricePlan {
	number: string;
	category: string;
	title: string;
	summaryTitle?: string;
	featured?: boolean;
	price: string;
	description: string;
	included: readonly string[];
	note?: string;
}

interface FlowStep {
	number: string;
	label: string;
	title: string;
	description: string;
	extra?: readonly string[];
	items?: readonly string[];
	note?: string;
}

interface FlowPhase {
	title: string;
	description: string;
	steps: readonly [FlowStep, FlowStep];
}

const cmsServiceTitle = 'CMS構築';

export const services: readonly Service[] = [
	{
		number: '01',
		label: 'Web Site',
		title: 'Webサイト制作',
		text: '企業や店舗の魅力がきちんと伝わるWebサイトを、企画・デザイン・コーディングまで一貫して制作します。',
	},
	{
		number: '02',
		label: 'Landing Page',
		title: 'LP制作',
		text: '商品やサービスの特徴を整理し、問い合わせや申し込みにつながるランディングページを制作します。',
	},
	{
		number: '03',
		label: 'WordPress / CMS',
		title: cmsServiceTitle,
		text: 'お知らせやブログ、実績などを、自社で無理なく更新できるWebサイトを構築します。',
	},
	{
		number: '04',
		label: 'Support',
		title: '運用・改善',
		text: '公開して終わりではなく、更新・修正・改善など、公開後のWeb運用も継続してサポートします。',
	},
];

export const works: readonly Work[] = [
	{
		image: '/m-holdings.png',
		title: 'M Holdings様｜コーポレートサイト',
		category: 'コーポレートサイト / 企業サイト / Web制作',
		area: '広島県 / 尾道市',
		filter: 'Corporate',
	},
	{
		image: '/AQ-RESIDENCE.png',
		title: 'AQ RESIDENCE様｜ブランドサイト',
		category: '住宅 / 不動産 / ブランドサイト',
		area: '広島県 / 福山市',
		filter: 'Corporate',
	},
	{
		image: '/kokoshiro.png',
		title: 'ここしろ様｜サービスサイト',
		category: '福祉 / 地域サービス / Web制作',
		area: '広島県 / 尾道市',
		filter: 'Service',
	},
	{
		image: '/hirock-lab.png',
		title: 'HIROCK LAB様｜メディアサイト',
		category: '研究 / 教育 / 情報発信サイト',
		area: '広島県',
		filter: 'WordPress',
	},
	{
		image: '/smile_sumai.png',
		title: 'スマイル住まい様｜サービスサイト',
		category: '住宅 / リフォーム / 集客サイト',
		area: '岡山県',
		filter: 'Landing Page',
	},
	{
		image: '/primekaji.png',
		title: 'プライム家事様｜サービスサイト',
		category: '暮らし / 家事代行 / サービスサイト',
		area: '関西地方',
		filter: 'Service',
	},
];

export const pricePlans: readonly PricePlan[] = [
	{
		number: '01',
		category: 'Landing Page',
		title: 'LP制作',
		price: '¥100,000〜',
		featured: true,
		description: '商品・サービス・キャンペーンなどの魅力を、1ページで分かりやすく伝えるWebページを制作します。',
		included: ['ヒアリング', '構成・情報設計', 'Webデザイン', 'コーディング', 'スマートフォン対応', 'お問い合わせフォーム', 'SEO基本設定', '公開作業'],
	},
	{
		number: '02',
		category: 'Website',
		title: 'Webサイト制作',
		price: '¥200,000〜',
		featured: true,
		description: '企業・店舗・サービスなどの魅力を伝えるWebサイトを、設計から公開まで一貫して制作します。',
		included: ['ヒアリング', 'サイト設計', '5ページ程度〜', 'Webデザイン', 'コーディング', 'スマートフォン対応', 'お問い合わせフォーム', 'SEO基本設定', 'アクセス解析設定', '公開作業'],
	},
	{
		number: '03',
		category: 'CMS / WordPress',
		title: 'CMS・WordPressサイト',
		summaryTitle: cmsServiceTitle,
		price: '¥250,000〜',
		featured: true,
		description: 'お知らせ・ブログ・実績などを、お客様自身で更新できるWebサイトを制作します。',
		included: ['Webサイト制作一式', 'WordPress / CMS構築', '投稿機能', '必要に応じたカスタム投稿', '管理画面設定', '更新方法のご案内'],
	},
	{
		number: '04',
		category: 'Renewal',
		title: 'Webサイトリニューアル',
		price: '¥200,000〜 / 要見積もり',
		description: '既存サイトの課題を整理し、情報設計・デザイン・使いやすさなどを見直します。',
		included: ['現状サイト調査', '情報設計の見直し', 'デザインリニューアル', 'コーディング', 'CMS移行', 'SEO・URL変更対応', '公開・移行作業'],
		note: '既存環境や移行内容によって作業量が変わるため、個別にお見積もりします。',
	},
];

export const priceEstimateNote = '※表示価格は目安です。ページ数・機能・素材の準備状況などを確認し、正式なお見積もりをご案内します。';

export const flowPhases: readonly FlowPhase[] = [
	{
		title: 'お問い合わせ・ヒアリング',
		description: '事業のこと、サイトの目的、今のお悩みを伺います。',
		steps: [
			{
				number: '01',
				label: 'CONTACT',
				title: 'お問い合わせ',
				description:
					'お問い合わせフォームより、現在のお悩みやご希望についてお気軽にご相談ください。',
				extra: ['相談無料', 'オンライン対応可能'],
			},
			{
				number: '02',
				label: 'HEARING',
				title: 'ヒアリング',
				description:
					'事業内容やWebサイトを制作する目的、現在抱えている課題などについてお話を伺います。',
				items: [
					'Webサイトの目的',
					'ターゲット',
					'現在の課題',
					'必要なページ・機能',
					'デザインイメージ',
					'ご予算',
					'希望公開時期',
				],
			},
		],
	},
	{
		title: 'ご提案・情報設計',
		description: '制作内容と費用をご提案し、必要な情報と導線を整理します。',
		steps: [
			{
				number: '03',
				label: 'PROPOSAL',
				title: 'ご提案・お見積もり',
				description:
					'ヒアリング内容をもとに、サイト構成・制作内容・スケジュール・お見積もりをご提案します。',
				note: '内容をご確認・ご納得いただいたうえで、契約・制作開始へ進みます。',
			},
			{
				number: '04',
				label: 'PLANNING',
				title: '企画・情報設計',
				description:
					'Webサイトの目的やターゲットをもとに、必要な情報とユーザー導線を整理します。',
				items: ['サイトマップ', 'ページ構成', 'コンテンツ整理', 'ワイヤーフレーム'],
				note: '見た目を作る前に、サイトの目的や情報設計をしっかり考えます。',
			},
		],
	},
	{
		title: 'デザイン・開発',
		description: '企業らしさが伝わるデザインを、使いやすいサイトに仕上げます。',
		steps: [
			{
				number: '05',
				label: 'DESIGN',
				title: 'デザイン',
				description:
					'情報設計をもとに、企業やサービスの魅力が伝わるデザインへ落とし込みます。',
				items: ['Color', 'Typography', 'Photography', 'UI Design'],
				note: 'デザインをご確認いただき、必要に応じて調整を行ってから次の工程へ進みます。',
			},
			{
				number: '06',
				label: 'DEVELOPMENT',
				title: 'コーディング・CMS構築',
				description:
					'完成したデザインをもとに、PC・スマートフォンに対応したWebサイトを構築します。',
				items: ['Responsive', 'Animation', 'WordPress / CMS', 'SEO', 'Performance'],
				note: '技術そのものより、「何を実現できるのか」を伝える設計を大切にします。',
			},
		],
	},
	{
		title: '公開・運用改善',
		description: '動作を確認して公開し、その後の更新や改善もサポートします。',
		steps: [
			{
				number: '07',
				label: 'LAUNCH',
				title: '確認・公開',
				description:
					'表示や動作、各種設定などを確認したうえでWebサイトを公開します。',
				items: [
					'PC・スマートフォンでの表示確認',
					'フォーム動作確認',
					'SEO基本設定',
					'アクセス解析設定',
				],
			},
			{
				number: '08',
				label: 'SUPPORT',
				title: '運用・改善',
				description:
					'Webサイトは公開して終わりではありません。更新や改善、アクセス状況などを確認しながら、公開後のWeb運用もサポートします。',
				note: '必要に応じて、Serviceページや運用支援のご案内もご提案します。',
			},
		],
	},
];

export const flowSteps = flowPhases.flatMap((phase) => phase.steps);

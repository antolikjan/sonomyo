// Config
// ------------
// Description: The configuration file for the website.

export interface Logo {
	src: string
	alt: string
}

export type Mode = 'auto' | 'light' | 'dark'

export interface Config {
	siteTitle: string
	siteDescription: string
	ogImage: string
	logo: Logo
	canonical: boolean
	noindex: boolean
	mode: Mode
	scrollAnimations: boolean
}

export const configData: Config = {
	siteTitle: 'SonoMyo | Myofunkční terapie Praha',
	siteDescription:
		'SonoMyo je praxe orální myofunkční terapie v Praze 9, která využívá ultrazvukový biofeedback k urychlení a zefektivnění terapie.',
	ogImage: '/favicon.svg',
	logo: {
		src: '/sonomyo_logo_en.svg',
		alt: 'Sonomyo'
	},
	canonical: true,
	noindex: false,
	mode: 'light',
	scrollAnimations: true
}

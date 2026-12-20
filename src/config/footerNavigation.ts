import { contactLinks } from './contactLinks'

// Footer Navigation
// ------------
// Description: The footer navigation data for the website.
export interface Logo {
	src: string
	alt: string
	text: string
}

export interface FooterAbout {
	title: string
	aboutText: string
	logo: Logo
}

export interface SubCategory {
	subCategory: string
	subCategoryLink: string
}

export interface FooterColumn {
	category: string
	subCategories: SubCategory[]
}

export interface SubFooter {
	copywriteText: string
}

export interface FooterData {
	'en' : {
		footerAbout: FooterAbout
		footerColumns: FooterColumn[]
		subFooter: SubFooter
	}, 
	'cs' : {
		footerAbout: FooterAbout
		footerColumns: FooterColumn[]
		subFooter: SubFooter
	}
}

export const footerNavigationData: FooterData = {

	'en' : {

		footerAbout: {
			title: 'SonoMyo.',
			aboutText:
				'SonoMyo is a myofunctional therapy practice in Prague specialising in ultrasound biofeedback to speed up and enhance the therapy progress.',
			logo: {
				src: '/favicon.svg',
				alt: 'SonoMyo – ultrasound guided myofunctional therapy',
				text: 'SonoMyo.'
			}
		},
		footerColumns: [
			{
				category: 'The practice',
				subCategories: [
					{
						subCategory: 'Services',
						subCategoryLink: '/myofunctional-therapy'
					},
					{
						subCategory: 'FAQ',
						subCategoryLink: '/faq'
					},
					{
						subCategory: 'Pricing',
						subCategoryLink: '/pricing'
					},
				]
			},
			{
				category: 'About',
				subCategories: [
					{
						subCategory: 'About',
						subCategoryLink: '/about'
					},
					{
						subCategory: 'News',
						subCategoryLink: '/blog'
					},
				]
			},
			{
				category: 'Get in touch',
				subCategories: [
					{
						subCategory: 'Contact form',
						subCategoryLink: '/contact'
					},
					{
						subCategory: contactLinks.phoneLabel,
						subCategoryLink: contactLinks.phone
					},
					{
						subCategory: 'Map',
						subCategoryLink: contactLinks.map
					},
				
				]
			}
		],
		subFooter: {
			copywriteText: '© Tanja Kocjančič Antolík 2025.'
		}
	},
	'cs' : {

		footerAbout: {
			title: 'SonoMyo.',
			aboutText:
				'SonoMyo je myofunkční terapeutická praxe v Praze, specializující se na ultrazvukem naváděný biofeedback pro zefektivnění průběhu terapie.',
			logo: {
				src: '/favicon.svg',
				alt: 'SonoMyo – ultrazvukem naváděná myofunkční terapie',
				text: 'SonoMyo.'
			}
		},
		footerColumns: [
			{
				category: 'Praxe',
				subCategories: [
					{
						subCategory: 'Služby',
						subCategoryLink: '/myofunctional-therapy'
					},
					{
						subCategory: 'FAQ',
						subCategoryLink: '/faq'
					},
					{
						subCategory: 'Ceník',
						subCategoryLink: '/pricing'
					},
				]
			},
			{
				category: 'Info',
				subCategories: [
					{
						subCategory: 'O mně',
						subCategoryLink: '/about'
					},
					{
						subCategory: 'Novinky',
						subCategoryLink: '/blog'
					},
				]
			},
			{
				category: 'Kontaktujte nás',
				subCategories: [
					{
						subCategory: 'Kontaktní formulář',
						subCategoryLink: '/contact'
					},
					{
						subCategory: contactLinks.phoneLabel,
						subCategoryLink: contactLinks.phone
					},
					{
						subCategory: 'Mapa',
						subCategoryLink: contactLinks.map
					},
				]
			}
		],
		subFooter: {
			copywriteText: '© Tanja Kocjančič Antolík 2025.'
		}
	}
}





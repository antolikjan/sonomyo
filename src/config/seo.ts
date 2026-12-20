// SEO texts
// ------------
// Page titles and meta descriptions for each page, in Czech and English.
// Titles: keep under ~60 characters. Descriptions: ~120-160 characters.
// Czech texts deliberately use the words people type into Google
// ("myofunkční terapie", "Praha", "logoped", ...).

import { contactLinks } from './contactLinks'

export type Lang = 'cs' | 'en'
type PageSeo = { title: string; description: string }

export const seoData: Record<string, Record<Lang, PageSeo>> = {
	home: {
		cs: {
			title: 'Myofunkční terapie Praha | SonoMyo – ultrazvukový biofeedback',
			description:
				'Orální myofunkční terapie v Praze 9 pro děti i dospělé: dýchání ústy, poloha jazyka, polykání, rovnátka, chrápání. Jako jediní v ČR s ultrazvukovým biofeedbackem.'
		},
		en: {
			title: 'Myofunctional Therapy Prague | SonoMyo – ultrasound biofeedback',
			description:
				'Oral myofunctional therapy in Prague for children and adults: mouth breathing, tongue posture, swallowing, braces. The only practice in Czechia using ultrasound biofeedback.'
		}
	},
	myofunctionalTherapy: {
		cs: {
			title: 'Orální myofunkční terapie pro děti a dospělé | Praha – SonoMyo',
			description:
				'Co je orální myofunkční terapie (OMT) a jak pomáhá při dýchání ústy, nesprávné poloze jazyka, tlaku jazyka na zuby a podpoře ortodontické léčby. Praxe v Praze 9.'
		},
		en: {
			title: 'Oral Myofunctional Therapy for Children & Adults | Prague – SonoMyo',
			description:
				'What oral myofunctional therapy (OMT) is and how it helps with mouth breathing, low tongue posture, tongue thrust and orthodontic support. Practice in Prague 9.'
		}
	},
	ultrasound: {
		cs: {
			title: 'Ultrazvukový biofeedback jazyka | Myofunkční terapie Praha – SonoMyo',
			description:
				'Ultrazvuk ukazuje pohyb jazyka v reálném čase a urychluje nácvik správné polohy jazyka a výslovnosti. Bezpečná, neinvazivní metoda pro děti od 5 let i dospělé.'
		},
		en: {
			title: 'Ultrasound Tongue Biofeedback | Myofunctional Therapy Prague – SonoMyo',
			description:
				'Ultrasound shows the tongue moving in real time, speeding up tongue posture and pronunciation training. Safe, non-invasive, for children from 5 years and adults.'
		}
	},
	pricing: {
		cs: {
			title: 'Ceník myofunkční terapie | SonoMyo Praha',
			description:
				'Ceny myofunkčního vyšetření, terapie a ultrazvukového biofeedbacku v praxi SonoMyo v Praze 9. Krátká online konzultace zdarma posoudí, zda je terapie pro vás.'
		},
		en: {
			title: 'Myofunctional Therapy Prices | SonoMyo Prague',
			description:
				'Prices for myofunctional assessment, therapy and ultrasound biofeedback sessions at SonoMyo in Prague 9, including a short online consultation.'
		}
	},
	faq: {
		cs: {
			title: 'Myofunkční terapie – časté otázky | SonoMyo Praha',
			description:
				'Odpovědi na časté otázky o orální myofunkční terapii, ultrazvukovém zobrazování jazyka, průběhu terapie a cenách v praxi SonoMyo v Praze.'
		},
		en: {
			title: 'Myofunctional Therapy FAQ | SonoMyo Prague',
			description:
				'Answers to common questions about oral myofunctional therapy, ultrasound tongue imaging, how therapy works and pricing at SonoMyo in Prague.'
		}
	},
	contact: {
		cs: {
			title: 'Kontakt a objednání | Myofunkční terapie Praha 9 – SonoMyo',
			description:
				'Objednejte se na myofunkční terapii v Praze 9 – Vysočanech (Zbuzkova 175/51). Telefon ' +
				contactLinks.phoneLabel +
				', e-mail nebo kontaktní formulář.'
		},
		en: {
			title: 'Contact & Booking | Myofunctional Therapy Prague 9 – SonoMyo',
			description:
				'Book myofunctional therapy in Prague 9 – Vysočany (Zbuzkova 175/51). Phone ' +
				contactLinks.phoneLabel +
				', e-mail or contact form. English-speaking therapist.'
		}
	},
	about: {
		cs: {
			title: 'Tanja Kocjančič Antolík, PhD – myofunkční terapeutka, Praha | SonoMyo',
			description:
				'Logopedka, certifikovaná myofunkční terapeutka a vědkyně s 20 lety výzkumu ultrazvukového biofeedbacku. Praxe SonoMyo v Praze.'
		},
		en: {
			title: 'Tanja Kocjančič Antolík, PhD – Myofunctional Therapist, Prague | SonoMyo',
			description:
				'Speech scientist and certified myofunctional therapist with 20 years of research in ultrasound biofeedback. SonoMyo practice in Prague.'
		}
	},
	blog: {
		cs: {
			title: 'Blog o myofunkční terapii a logopedii | SonoMyo',
			description:
				'Články, rady a novinky ze světa myofunkční terapie, logopedie a vědy o řeči. Jak má správně ležet jazyk, dýchání nosem a další.'
		},
		en: {
			title: 'Myofunctional Therapy & Speech Science Blog | SonoMyo',
			description:
				'News, tips and insights from the world of myofunctional therapy, speech therapy and speech science.'
		}
	},
	blogTags: {
		cs: {
			title: 'Témata blogu | SonoMyo',
			description: 'Přehled témat blogu SonoMyo o myofunkční terapii a logopedii.'
		},
		en: {
			title: 'Blog topics | SonoMyo',
			description: 'All topics of the SonoMyo blog on myofunctional therapy and speech science.'
		}
	},
	notFound: {
		cs: {
			title: 'Stránka nenalezena | SonoMyo',
			description: 'Tato stránka neexistuje. Pokračujte na úvodní stránku SonoMyo – myofunkční terapie Praha.'
		},
		en: {
			title: 'Page not found | SonoMyo',
			description: "This page doesn't exist. Continue to the SonoMyo home page – myofunctional therapy in Prague."
		}
	}
}

export const getSeo = (page: keyof typeof seoData, lang: Lang): PageSeo => seoData[page][lang]

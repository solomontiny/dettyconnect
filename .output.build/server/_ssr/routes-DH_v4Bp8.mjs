import { i as __toESM } from "../_runtime.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./createSsrRpc-CG9lTSgN.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-DOnPzx-h.mjs";
import { a as CardHeader, i as CardFooter, n as CardContent, o as CardTitle, t as Card } from "./card-CPqqG4vp.mjs";
import { t as Badge } from "./badge-CyvXBsP-.mjs";
import { t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { A as Flame, I as Crown, J as ArrowRight, K as Calendar, d as Sparkles, l as Star, m as Search, n as Users, s as Ticket, x as MapPin, y as Music } from "../_libs/lucide-react.mjs";
import { t as format } from "../_libs/date-fns.mjs";
import { n as AnimatePresence, t as motion } from "../_libs/framer-motion+[...].mjs";
import { i as getUpcomingEvents, n as getCategories, r as getFeaturedEvents } from "./routes-D-CBAKt8.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DH_v4Bp8.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var DEMO_EVENTS = [
	{
		id: "demo-1",
		name: "DETTY DECEMBER FEST — HYPE",
		slug: "detty-december-fest-hype",
		description: "The biggest Detty December festival experience. HYPE edition brings you the hottest Afrobeats artists, surprise guests, and non-stop energy. Lagos' premier December festival.",
		category: "Festival",
		banner_url: "/images/event-01-hype-18-dec-2026.jpg",
		starts_at: "2026-12-18T20:00:00.000Z",
		ends_at: "2026-12-18T23:59:00.000Z",
		venue: "Eko Convention Center",
		address: "Plot 1415, Adetokunbo Ademola St, Victoria Island",
		city: "Lagos",
		status: "published",
		is_featured: true,
		ticket_types: [
			{
				id: "t1",
				name: "Early Bird",
				price_ngn: 25e3,
				total_quantity: 100
			},
			{
				id: "t2",
				name: "Regular",
				price_ngn: 35e3,
				total_quantity: 200
			},
			{
				id: "t3",
				name: "VIP",
				price_ngn: 75e3,
				total_quantity: 50
			}
		]
	},
	{
		id: "demo-2",
		name: "DETTY DECEMBER FEST — DJ THINEZ",
		slug: "detty-december-fest-dj-thinez",
		description: "DJ Thinez takes over the decks for an unforgettable Detty December night. Expect the best of Amapiano, Afrobeats, and Afro-house until sunrise.",
		category: "Music",
		banner_url: "/images/event-02-dj-thinez-24-dec-2026.jpg",
		starts_at: "2026-12-24T22:00:00.000Z",
		ends_at: "2026-12-25T06:00:00.000Z",
		venue: "Lagos Oriental Hotel",
		address: "3 Lekki Rd, Lekki Phase 1",
		city: "Lagos",
		status: "published",
		is_featured: true,
		ticket_types: [{
			id: "t4",
			name: "General",
			price_ngn: 15e3,
			total_quantity: 300
		}, {
			id: "t5",
			name: "Premium",
			price_ngn: 3e4,
			total_quantity: 100
		}]
	},
	{
		id: "demo-3",
		name: "TONGBA CHRISTMAS — The Ultimate Christmas Owambé",
		slug: "tongba-christmas-owambe",
		description: "The ultimate Christmas Owambé experience. Premium food, drinks, live bands, and the best Christmas vibes in Lagos. Celebrate in style at Detty December Village.",
		category: "Festival",
		banner_url: "/images/event-03-tongba-christmas-25-dec-2026.jpg",
		starts_at: "2026-12-25T14:00:00.000Z",
		ends_at: "2026-12-25T23:59:00.000Z",
		venue: "Detty December Village",
		address: "Lagos, Nigeria",
		city: "Lagos",
		status: "published",
		is_featured: true,
		ticket_types: [{
			id: "t6",
			name: "Standard",
			price_ngn: 2e4,
			total_quantity: 150
		}, {
			id: "t7",
			name: "Couples",
			price_ngn: 35e3,
			total_quantity: 50
		}]
	},
	{
		id: "demo-4",
		name: "DECEMBER at Trademark Cebu",
		slug: "december-trademark-cebu",
		description: "Special December event at Trademark Cebu. Premium nightlife experience in Cebu. Location verified: Cebu, Philippines — not Lagos.",
		category: "Music",
		banner_url: "/images/event-04-trademark-cebu-28-dec.jpg",
		starts_at: "2026-12-28T22:00:00.000Z",
		ends_at: "2026-12-29T05:00:00.000Z",
		venue: "Trademark Cebu",
		address: "Cebu, Philippines",
		city: "Cebu",
		status: "published",
		is_featured: false,
		ticket_types: [{
			id: "t8",
			name: "Entry",
			price_ngn: 1e4,
			total_quantity: 100
		}]
	},
	{
		id: "demo-5",
		name: "Lagos Detty December Campaign",
		slug: "lagos-detty-december-campaign",
		description: "The official Lagos Detty December season campaign running December 18-30. Multiple venues, non-stop events, and the ultimate Lagos December experience.",
		category: "Festival",
		banner_url: "/images/event-05-lagos-dec-18-to-30-2026.jpg",
		starts_at: "2026-12-18T00:00:00.000Z",
		ends_at: "2026-12-30T23:59:00.000Z",
		venue: "Multiple venues across Lagos",
		address: "Lagos, Nigeria",
		city: "Lagos",
		status: "published",
		is_featured: false,
		ticket_types: [{
			id: "t9",
			name: "Season Pass",
			price_ngn: 5e4,
			total_quantity: 50
		}]
	},
	{
		id: "demo-6",
		name: "Startup Founders Mixer",
		slug: "startup-founders-mixer",
		description: "Connect with fellow founders, investors, and mentors in Lagos' growing startup ecosystem. Pitch practice and expert panels included.",
		category: "Business",
		banner_url: null,
		starts_at: new Date(Date.now() + 864e6).toISOString(),
		ends_at: null,
		venue: "CcHub",
		address: "294 Herbert Macaulay Way, Yaba",
		city: "Lagos",
		status: "published",
		is_featured: false,
		ticket_types: [{
			id: "t10",
			name: "Free Entry",
			price_ngn: 0,
			total_quantity: 80
		}]
	}
];
var DEMO_CATEGORIES = [
	"Music",
	"Festival",
	"Technology",
	"Food & Drink",
	"Business",
	"Networking",
	"Arts",
	"Sports"
];
function EventCard({ event }) {
	const minPrice = event.ticket_types.length > 0 ? Math.min(...event.ticket_types.map((t) => t.price_ngn)) : 0;
	const hasPaidTickets = event.ticket_types.some((t) => t.price_ngn > 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/events/$slug",
		params: { slug: event.slug },
		className: "group block",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "h-full overflow-hidden transition-all hover:shadow-lg",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative aspect-video overflow-hidden bg-muted",
					children: [
						event.banner_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: event.banner_url,
							alt: event.name,
							className: "w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-12 w-12 text-muted-foreground" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute top-2 left-2 flex gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								className: "bg-primary/90 text-primary-foreground",
								children: event.category
							}), event.is_featured && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
								className: "bg-amber-500 text-amber-500-foreground flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-3 w-3" }), " Featured"]
							})]
						}),
						hasPaidTickets && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute bottom-2 right-2 bg-background/90 backdrop-blur px-2 py-1 rounded-full text-xs font-medium",
							children: ["From ₦", minPrice.toLocaleString()]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					className: "p-4 pb-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-xs text-muted-foreground mb-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "h-3.5 w-3.5" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: format(new Date(event.starts_at), "EEE, MMM d, yyyy") }),
							event.ends_at && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "–" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: format(new Date(event.ends_at), "MMM d") })] })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-lg font-semibold line-clamp-1 group-hover:text-primary transition-colors",
						children: event.name
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "p-4 pt-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground line-clamp-2 mb-3",
						children: event.description
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-sm text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "truncate",
							children: [
								event.venue,
								", ",
								event.city
							]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardFooter, {
					className: "p-4 pt-0 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm font-medium text-primary",
						children: hasPaidTickets ? `From ₦${minPrice.toLocaleString()}` : "Free"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						size: "sm",
						className: "group-hover:bg-primary group-hover:text-primary-foreground",
						onClick: () => window.location.href = `/events/${event.slug}`,
						children: ["View Details", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "ml-1 h-3.5 w-3.5" })]
					})]
				})
			]
		})
	});
}
function HeroSection() {
	const heroImages = [
		"/images/hero-crowd-01.jpg",
		"/images/hero-crowd-02.jpg",
		"/images/hero-crowd-03.jpg"
	];
	const [currentIndex, setCurrentIndex] = (0, import_react.useState)(0);
	const [mounted, setMounted] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		heroImages.forEach((src) => {
			const img = new Image();
			img.src = src;
		});
	}, []);
	(0, import_react.useEffect)(() => {
		const interval = setInterval(() => {
			setCurrentIndex((prev) => (prev + 1) % heroImages.length);
		}, 6e3);
		return () => clearInterval(interval);
	}, []);
	const getKenBurnsStyle = (index) => {
		return {
			transform: `scale(1.08) translate(${index % 3 * 2 - 2}%, ${Math.floor(index / 3) * 2 - 1}%)`,
			transformOrigin: "center center"
		};
	};
	(0, import_react.useEffect)(() => {
		setMounted(true);
	}, []);
	const ssrBackgroundStyle = {
		backgroundImage: `url(${heroImages[0]})`,
		backgroundSize: "cover",
		backgroundPosition: "center",
		backgroundRepeat: "no-repeat"
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative overflow-hidden py-24 md:py-36 lg:py-44",
		"aria-label": "Hero",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 -z-20",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0",
					style: ssrBackgroundStyle,
					suppressHydrationWarning: true
				}), mounted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
					mode: "wait",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						initial: {
							opacity: 0,
							...getKenBurnsStyle(currentIndex)
						},
						animate: {
							opacity: 1,
							...getKenBurnsStyle(currentIndex)
						},
						exit: { opacity: 0 },
						transition: {
							opacity: {
								duration: 1.5,
								ease: [
									.25,
									.46,
									.45,
									.94
								]
							},
							transform: {
								duration: 8,
								ease: "linear"
							}
						},
						className: "absolute inset-0",
						style: {
							backgroundImage: `url(${heroImages[currentIndex]})`,
							backgroundSize: "cover",
							backgroundPosition: "center",
							backgroundRepeat: "no-repeat"
						},
						role: "img",
						"aria-label": `Event background ${currentIndex + 1} of ${heroImages.length}`
					}, currentIndex)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 -z-10 bg-gradient-to-b from-black/75 via-black/55 to-black/80",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.35)_100%)]",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 -z-10",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-3xl" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container mx-auto px-4 relative z-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-4xl mx-auto text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
							initial: {
								opacity: 0,
								y: 20,
								scale: .9
							},
							animate: {
								opacity: 1,
								y: 0,
								scale: 1
							},
							transition: {
								duration: .8,
								ease: [
									.25,
									.46,
									.45,
									.94
								]
							},
							className: "mb-8",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "inline-flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: "/dettyconnect-logo-reveal.gif",
									alt: "DETTYCONNECT",
									className: "h-16 md:h-20 w-auto max-w-xs md:max-w-sm opacity-90 drop-shadow-[0_0_20px_rgba(251,191,36,0.4)]",
									"aria-hidden": "true"
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
							initial: {
								opacity: 0,
								y: 20
							},
							animate: {
								opacity: 1,
								y: 0
							},
							transition: {
								duration: .6,
								delay: .1,
								ease: [
									.25,
									.46,
									.45,
									.94
								]
							},
							className: "mb-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
								className: "inline-flex items-center gap-2 bg-black/60 backdrop-blur-sm text-white border-white/20 px-4 py-2 text-sm font-medium",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
									animate: { scale: [
										1,
										1.1,
										1
									] },
									transition: {
										duration: 2,
										repeat: Infinity,
										ease: "easeInOut"
									},
									className: "flex h-4 w-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4 text-amber-400" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Now serving Lagos & beyond" })]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.h1, {
							initial: {
								opacity: 0,
								y: 30
							},
							animate: {
								opacity: 1,
								y: 0
							},
							transition: {
								duration: .7,
								delay: .2,
								ease: [
									.25,
									.46,
									.45,
									.94
								]
							},
							className: "font-display text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter text-white mb-8 leading-[1.05]",
							children: [
								"Lagos, What's the",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "relative text-amber-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "relative z-10",
										children: "Move"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute bottom-2 left-0 right-0 h-3 bg-amber-400/30 -z-10",
										"aria-hidden": "true"
									})]
								}),
								"?"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
							initial: {
								opacity: 0,
								y: 20
							},
							animate: {
								opacity: 1,
								y: 0
							},
							transition: {
								duration: .6,
								delay: .3,
								ease: [
									.25,
									.46,
									.45,
									.94
								]
							},
							className: "text-lg md:text-xl lg:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed font-light",
							children: "Discover the hottest events in Lagos. From Afrobeats concerts to tech conferences, food festivals to networking mixers — your next unforgettable experience starts here."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
							initial: {
								opacity: 0,
								y: 20
							},
							animate: {
								opacity: 1,
								y: 0
							},
							transition: {
								duration: .6,
								delay: .4,
								ease: [
									.25,
									.46,
									.45,
									.94
								]
							},
							className: "flex flex-col sm:flex-row items-center justify-center gap-4 mb-16",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "lg",
								className: "w-full sm:w-auto gap-3 text-lg px-10 py-4 shadow-lg hover:shadow-xl transition-all bg-white text-black hover:bg-white/90",
								onClick: () => window.location.href = "/discover",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-5 w-5" }), "Explore Events"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "lg",
								variant: "outline",
								className: "w-full sm:w-auto gap-3 text-lg px-10 py-4 border-2 border-white/30 hover:border-white/50 hover:bg-white/10 transition-all text-white",
								onClick: () => window.location.href = "/organizer/apply",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, { className: "h-5 w-5" }), "Host an Event"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
							initial: {
								opacity: 0,
								y: 20
							},
							animate: {
								opacity: 1,
								y: 0
							},
							transition: {
								duration: .6,
								delay: .5,
								ease: [
									.25,
									.46,
									.45,
									.94
								]
							},
							className: "flex items-center justify-center gap-2 mb-12",
							role: "tablist",
							"aria-label": "Hero slide indicators",
							children: heroImages.map((_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								role: "tab",
								"aria-selected": index === currentIndex,
								"aria-label": `Go to slide ${index + 1}`,
								onClick: () => setCurrentIndex(index),
								className: cn("w-2.5 h-2.5 rounded-full transition-all duration-500 ease-[0.25,0.46,0.45,0.94] focus:outline-none focus:ring-2 focus:ring-amber-400/50", index === currentIndex ? "bg-amber-400 w-8 shadow-lg shadow-amber-400/30" : "bg-white/40 hover:bg-white/60")
							}, index))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
							initial: {
								opacity: 0,
								y: 20
							},
							animate: {
								opacity: 1,
								y: 0
							},
							transition: {
								duration: .6,
								delay: .6,
								ease: [
									.25,
									.46,
									.45,
									.94
								]
							},
							className: "flex flex-wrap items-center justify-center gap-8 md:gap-12 text-sm text-white/70 border-t border-white/10 pt-8 max-w-2xl mx-auto",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Events this month" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Lagos venues" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Verified organizers" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Happening tonight" })]
								})
							]
						})
					]
				})
			})
		]
	});
}
function FeaturedEventsSection() {
	const { data: events, isLoading } = useQuery({
		queryKey: ["homepage-featured-events"],
		queryFn: () => getFeaturedEvents()
	});
	const featuredEvents = events ?? DEMO_EVENTS.filter((e) => e.is_featured);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-16",
		"aria-label": "Featured events",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container mx-auto px-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between mb-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl font-bold",
					children: "Featured Events"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/discover",
					search: { featured: "true" },
					className: "text-sm font-medium transition-colors hover:text-primary",
					children: "View all →"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
				children: featuredEvents.map((event) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventCard, { event }, event.id))
			})]
		})
	});
}
function UpcomingEventsSection() {
	const { data: events, isLoading } = useQuery({
		queryKey: ["homepage-upcoming-events"],
		queryFn: () => getUpcomingEvents()
	});
	const upcomingEvents = events ?? DEMO_EVENTS;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-16",
		"aria-label": "Upcoming events",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container mx-auto px-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl font-bold",
						children: "Upcoming Events"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						role: "group",
						"aria-label": "Filter by category",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "sm",
							className: "border border-primary text-primary hover:bg-primary/10",
							onClick: () => window.location.href = "/discover",
							children: "All"
						}), DEMO_CATEGORIES.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "sm",
							className: "border border-primary text-primary hover:bg-primary/10",
							onClick: () => window.location.href = `/discover?category=${encodeURIComponent(category)}`,
							children: category
						}, category))]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6",
					children: upcomingEvents.map((event) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventCard, { event }, event.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-center mt-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						size: "lg",
						className: "gap-2",
						onClick: () => window.location.href = "/discover",
						children: ["View All Events", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
					})
				})
			]
		})
	});
}
function CategoriesSection() {
	const categoryIcons = {
		Music,
		"Food & Drink": Users,
		Technology: Sparkles,
		Arts: Star,
		Sports: Users,
		Business: Users,
		Networking: Users,
		Festival: Music
	};
	const { data: categories } = useQuery({
		queryKey: ["homepage-categories"],
		queryFn: () => getCategories()
	});
	const liveCategories = categories && categories.length > 0 ? categories : DEMO_CATEGORIES;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-16",
		"aria-label": "Event categories",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container mx-auto px-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center mb-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl font-bold",
					children: "Browse by Category"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground mt-2",
					children: "Find events that match your vibe"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 md:grid-cols-4 gap-4",
				children: liveCategories.map((category) => {
					const Icon = categoryIcons[category] || Sparkles;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: `/discover?category=${encodeURIComponent(category)}`,
						className: "group relative aspect-square rounded-xl overflow-hidden bg-muted border transition-all hover:shadow-lg",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute inset-0 flex items-center justify-center p-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-12 w-12 text-muted-foreground/50 group-hover:text-primary transition-colors" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-black/50" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute bottom-0 left-0 right-0 p-4 text-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-medium text-foreground",
									children: category
								})
							})
						]
					}, category);
				})
			})]
		})
	});
}
function CTASection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "py-16 bg-background relative overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "absolute inset-0",
			"aria-hidden": "true",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container mx-auto px-4 relative",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-3xl mx-auto text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl md:text-4xl font-bold mb-4",
						children: "Ready to Host Your Own Event?"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-lg text-muted-foreground/80 mb-8",
						children: "Join thousands of organizers using DETTYCONNECT to sell tickets, manage attendees, and grow their events."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "lg",
						variant: "secondary",
						className: "gap-2 text-lg px-8 py-3",
						onClick: () => window.location.href = "/organizer/apply",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-5 w-5" }), "Become an Organizer"]
					})
				]
			})
		})]
	});
}
function Index() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroSection, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeaturedEventsSection, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UpcomingEventsSection, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoriesSection, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CTASection, {})
		]
	});
}
//#endregion
export { Index as component };

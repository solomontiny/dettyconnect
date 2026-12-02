import { nr as object, or as string } from "../_libs/@better-auth/core+[...].mjs";
import { S as useSearch, b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-DOnPzx-h.mjs";
import { a as CardHeader, i as CardFooter, n as CardContent, o as CardTitle, t as Card } from "./card-CPqqG4vp.mjs";
import { t as Badge } from "./badge-CyvXBsP-.mjs";
import { t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { J as ArrowRight, K as Calendar, U as ChevronDown, l as Star, m as Search, s as Ticket, t as X, x as MapPin } from "../_libs/lucide-react.mjs";
import { t as format } from "../_libs/date-fns.mjs";
import { t as Input } from "./input-1rD9kMTY.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-C9o3mmYM.mjs";
import { i as getEvents, n as getCategories, r as getCities } from "./discover-nBgq3Fxi.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/discover-BYgwsdsw.js
var import_jsx_runtime = require_jsx_runtime();
object({
	q: string().optional(),
	category: string().optional(),
	date_from: string().optional(),
	date_to: string().optional(),
	city: string().optional(),
	featured: string().optional(),
	page: string().optional(),
	limit: string().optional()
});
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
							className: "w-full h-full object-cover transition-transform duration-300 group-hover:scale-105",
							loading: "lazy"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-full h-full flex items-center justify-center bg-gray-800",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, { className: "h-12 w-12 text-muted-foreground" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute top-2 left-2 flex gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								className: "bg-primary/90 text-primary-foreground",
								children: event.category
							}), event.is_featured && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
								className: "bg-primary/50 text-primary flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-3 w-3" }), " Featured"]
							})]
						}),
						hasPaidTickets && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute bottom-2 right-2 bg-gray-800/80 rounded-full text-xs font-medium",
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
function DiscoverFiltersPanel({ categories, cities, onClearFilters, hasActiveFilters }) {
	const search = useSearch({ from: "/discover" });
	const navigate = useNavigate();
	const updateSearch = (key, value) => {
		const newSearch = { ...search };
		if (value) newSearch[key] = value;
		else delete newSearch[key];
		delete newSearch.page;
		navigate({ search: newSearch });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-card border rounded-xl p-4 md:p-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between mb-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-semibold",
				children: "Filters"
			}), hasActiveFilters && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "ghost",
				size: "sm",
				onClick: onClearFilters,
				className: "gap-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" }), "Clear all"]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					htmlFor: "search",
					className: "block text-sm font-medium mb-2",
					children: "Search"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "search",
						placeholder: "Search events...",
						value: search["q"] ?? "",
						onChange: (e) => updateSearch("q", e.target.value || void 0),
						className: "pl-10"
					})]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					htmlFor: "category",
					className: "block text-sm font-medium mb-2",
					children: "Category"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
					value: search["category"] ?? "",
					onValueChange: (v) => updateSearch("category", v || void 0),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
						id: "category",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "All categories" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: "",
						children: "All categories"
					}), categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: cat,
						children: cat
					}, cat))] })]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					htmlFor: "city",
					className: "block text-sm font-medium mb-2",
					children: "City"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
					value: search["city"] ?? "",
					onValueChange: (v) => updateSearch("city", v || void 0),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
						id: "city",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "All cities" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: "",
						children: "All cities"
					}), cities.map((city) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: city,
						children: city
					}, city))] })]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "date_from",
						className: "block text-sm font-medium mb-2",
						children: "From Date"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "date_from",
						type: "date",
						value: search["date_from"] ?? "",
						onChange: (e) => updateSearch("date_from", e.target.value || void 0),
						className: "text-sm"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "date_to",
						className: "block text-sm font-medium mb-2",
						children: "To Date"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "date_to",
						type: "date",
						value: search["date_to"] ?? "",
						onChange: (e) => updateSearch("date_to", e.target.value || void 0),
						className: "text-sm"
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-2 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: search["featured"] === "true",
							onChange: (e) => updateSearch("featured", e.target.checked ? "true" : void 0),
							className: "rounded border-input"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm",
							children: "Featured only"
						})]
					})
				})
			]
		})]
	});
}
function DiscoverResults({ events, totalCount, page, totalPages, isLoading }) {
	const search = useSearch({ from: "/discover" });
	const navigate = useNavigate();
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6",
		children: [...Array(8)].map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "animate-pulse",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "aspect-video bg-muted" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
				className: "p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 bg-muted rounded w-3/4 mb-2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-6 bg-muted rounded w-1/2" })]
			})]
		}, i))
	});
	if (events.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "text-center py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, { className: "h-16 w-16 text-muted-foreground/50 mx-auto mb-4" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-xl font-semibold mb-2",
				children: "No events found"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted-foreground mb-6",
				children: "Try adjusting your filters or search terms"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				onClick: () => navigate({ search: {} }),
				className: "gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), "Clear all filters"]
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6",
		children: events.map((event) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventCard, { event }, event.id))
	}), totalPages > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-center gap-2 mt-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				size: "sm",
				disabled: page === 1,
				onClick: () => navigate({ search: {
					...search,
					page: String(page - 1)
				} }),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 rotate-180" }), "Previous"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "text-sm text-muted-foreground px-4",
				children: [
					"Page ",
					page,
					" of ",
					totalPages
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				size: "sm",
				disabled: page === totalPages,
				onClick: () => navigate({ search: {
					...search,
					page: String(page + 1)
				} }),
				children: ["Next", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4" })]
			})
		]
	})] });
}
function DiscoverPage() {
	const search = useSearch({ from: "/discover" });
	const navigate = useNavigate();
	const { data: categories, isLoading: categoriesLoading } = useQuery({
		queryKey: ["categories"],
		queryFn: () => getCategories()
	});
	const { data: cities, isLoading: citiesLoading } = useQuery({
		queryKey: ["cities"],
		queryFn: () => getCities()
	});
	const { data: eventsData, isLoading: eventsLoading } = useQuery({
		queryKey: ["events", search],
		queryFn: () => getEvents({ data: search })
	});
	const hasActiveFilters = Object.keys(search).some((key) => key !== "page" && key !== "limit" && search[key]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "container mx-auto px-4 py-8 md:py-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-3xl md:text-4xl font-bold",
				children: "Discover Events"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted-foreground mt-2",
				children: "Find your next experience in Lagos and beyond"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col lg:flex-row gap-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "lg:w-64 flex-shrink-0 hidden lg:block",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DiscoverFiltersPanel, {
					categories: categories ?? [],
					cities: cities ?? [],
					onClearFilters: () => navigate({ search: {} }),
					hasActiveFilters
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex-1 min-w-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DiscoverResults, {
					events: eventsData?.events ?? [],
					totalCount: eventsData?.totalCount ?? 0,
					page: eventsData?.page ?? 1,
					totalPages: eventsData?.totalPages ?? 1,
					isLoading: eventsLoading
				})
			})]
		})]
	});
}
//#endregion
export { DiscoverPage as component };

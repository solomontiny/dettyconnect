import { i as __toESM } from "./_runtime.mjs";
import { C as useParams, b as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./_ssr/createSsrRpc-CG9lTSgN.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "./_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./_ssr/button-DOnPzx-h.mjs";
import { a as CardHeader, n as CardContent, o as CardTitle, t as Card } from "./_ssr/card-CPqqG4vp.mjs";
import { t as Badge } from "./_ssr/badge-CyvXBsP-.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { t as Toaster$1 } from "./_ssr/sonner-DoFKumIW.mjs";
import { t as Separator } from "./_ssr/separator-CQoQwTfK.mjs";
import { t as useQuery } from "./_libs/tanstack__react-query.mjs";
import { B as CircleCheckBig, J as ArrowRight, K as Calendar, R as Clock, V as CircleAlert, d as Sparkles, l as Star, s as Ticket, x as MapPin } from "./_libs/lucide-react.mjs";
import { t as format } from "./_libs/date-fns.mjs";
import { n as createOrder, r as getEventBySlug } from "./_slug-Dy0RGaby.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-DkKKkWTn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function TicketSelector({ event, ticketTypes }) {
	const [selectedTicket, setSelectedTicket] = (0, import_react.useState)(null);
	const [quantities, setQuantities] = (0, import_react.useState)({});
	const availableTickets = ticketTypes.filter((t) => {
		const now = /* @__PURE__ */ new Date();
		const salesStart = t.sales_start_at ? new Date(t.sales_start_at) : null;
		const salesEnd = t.sales_end_at ? new Date(t.sales_end_at) : null;
		if (salesStart && salesStart > now) return false;
		if (salesEnd && salesEnd < now) return false;
		return t.total_quantity - t.reserved_quantity - t.sold_quantity > 0;
	});
	if (availableTickets.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "border-primary/20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
			className: "pt-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center py-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "h-12 w-12 text-primary/30 mx-auto mb-4" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-lg font-semibold",
						children: "No tickets available"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground mt-1",
						children: "This event is either sold out or ticket sales haven't started yet."
					})
				]
			})
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "h-full overflow-hidden transition-all hover:shadow-xl group",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative aspect-[4/3] overflow-hidden bg-muted",
				children: [
					event.banner_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: event.banner_url,
						alt: event.name,
						className: "w-full h-full object-cover transition-transform duration-300 hover:scale-105",
						loading: "lazy"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-full h-full flex items-center justify-center bg-gray-100",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-12 w-12 text-muted-foreground" })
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
					event.ticket_types.some((t) => t.price_ngn > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute bottom-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-full text-xs font-medium",
						children: ["From ₦", Math.min(...event.ticket_types.map((t) => t.price_ngn)).toLocaleString()]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
				className: "border-b border-border pb-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
					className: "text-lg",
					children: "Select Tickets"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "pt-0 space-y-4",
				children: [availableTickets.map((ticket) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border rounded-lg p-4 transition-all hover:border-primary/50",
					onClick: () => setSelectedTicket(ticket.id),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: cn("w-5 h-5 rounded border-2 flex items-center justify-center transition-colors", "border-primary bg-primary text-primary-foreground", selectedTicket === ticket.id ? "border-primary bg-primary text-primary-foreground" : "border-border"),
							children: selectedTicket === ticket.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "h-3.5 w-3.5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium",
							children: ticket.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground",
							children: [ticket.price_ngn === 0 ? "Free" : `₦${ticket.price_ngn.toLocaleString()}`, ticket.total_quantity > 0 && ` • ${ticket.total_quantity - ticket.reserved_quantity - ticket.sold_quantity} left`]
						})] })]
					})
				}, ticket.id)), selectedTicket && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border-t pt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "w-full",
						size: "lg",
						onClick: async () => {
							if (!availableTickets.find((t) => t.id === selectedTicket)) return;
							try {
								const result = await createOrder({
									eventId: event.id,
									ticketTypeId: selectedTicket,
									quantity: 1
								});
								toast.success("Order created! Redirecting to payment...");
								window.location.href = `/checkout/${result.orderId}`;
							} catch (error) {
								toast.error(error instanceof Error ? error.message : "Failed to create order");
							}
						},
						disabled: false,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, { className: "mr-2 h-4 w-4" }), " Continue to Payment"]
					})
				})]
			})
		]
	});
}
function EventDetailPage() {
	const { slug } = useParams({
		from: "/events/$slug",
		strict: true
	});
	const { data: event, isLoading, error } = useQuery({
		queryKey: ["event", slug],
		queryFn: () => getEventBySlug(slug),
		enabled: !!slug
	});
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "container mx-auto px-4 py-12 md:py-16",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "aspect-[4/3] md:aspect-[16/9] rounded-xl bg-gray-100 overflow-hidden mx-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-64 bg-gray-100" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 lg:grid-cols-3 gap-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-2 space-y-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-6 bg-gray-100 rounded w-1/3" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 bg-gray-100 rounded" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 bg-gray-100 rounded w-1/2" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 bg-gray-100 rounded w-3/4" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-64 bg-gray-100 rounded" })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-64 bg-gray-100 rounded" })
					})]
				})
			})]
		})
	});
	if (error || !event) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "container mx-auto px-4 py-16 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "h-16 w-16 text-primary/30 mx-auto mb-4" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-bold text-primary",
				children: "Event Not Found"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted-foreground mb-6",
				children: "The event you're looking for doesn't exist or has been removed."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/discover",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					className: "gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" }), " Browse Events"]
				})
			})
		]
	});
	const now = /* @__PURE__ */ new Date();
	const startsAt = new Date(event.starts_at);
	const endsAt = event.ends_at ? new Date(event.ends_at) : null;
	const isUpcoming = startsAt > now;
	const isOngoing = startsAt <= now && (!endsAt || endsAt > now);
	const statusLabel = isUpcoming ? "Upcoming" : isOngoing ? "Live Now" : "Ended";
	const statusColor = isUpcoming ? "bg-primary/20 text-primary" : isOngoing ? "bg-primary/20 text-primary" : "bg-gray-100 text-muted-foreground";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative aspect-[4/3] md:aspect-[16/9] max-h-[500px] overflow-hidden",
				children: [
					event.banner_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: event.banner_url,
						alt: event.name,
						className: "w-full h-full object-cover"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-full h-full flex items-center justify-center bg-gray-100",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, { className: "h-24 w-24 text-muted-foreground/50" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute inset-0 bg-black/40",
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute bottom-0 left-0 right-0 p-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container mx-auto px-4 max-w-5xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2 mb-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										className: statusColor,
										variant: "secondary",
										children: statusLabel
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: "secondary",
										children: event.category
									}),
									event.is_featured && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
										className: "bg-primary/20 text-primary flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-3 w-3" }), " Featured"]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-3xl md:text-4xl font-bold text-foreground",
								children: event.name
							})]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container mx-auto px-4 py-12 md:py-16",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-w-5xl mx-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 lg:grid-cols-3 gap-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lg:col-span-2 space-y-8",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2 mb-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
											className: statusColor,
											variant: "secondary",
											children: statusLabel
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
											variant: "secondary",
											children: event.category
										}),
										event.is_featured && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
											className: "bg-primary/20 text-primary flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-3 w-3" }), " Featured"]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "font-display text-3xl md:text-4xl font-bold text-foreground",
									children: event.name
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 gap-4 border-y border-border py-6 sm:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
											className: "mt-0.5 h-4 w-4 shrink-0 text-foreground",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground",
												children: "Date & Time"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1 text-sm font-medium text-foreground",
												children: format(startsAt, "EEEE, MMMM d, yyyy")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
													className: "h-3.5 w-3.5",
													"aria-hidden": "true"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [format(startsAt, "h:mm a"), endsAt ? ` – ${format(endsAt, "h:mm a")}` : ""] })]
											})
										] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
											className: "mt-0.5 h-4 w-4 shrink-0 text-foreground",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground",
												children: "Venue"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1 text-sm font-medium text-foreground",
												children: event.venue
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-0.5 text-sm text-muted-foreground",
												children: event.address ? `${event.address}, ${event.city}` : event.city
											})
										] })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl font-bold tracking-tight text-foreground",
									children: "About this event"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 max-w-prose whitespace-pre-line text-base leading-relaxed text-muted-foreground",
									children: event.description
								})] }),
								event.organizers && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground",
										children: "Presented By"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 flex items-center gap-2 text-base font-semibold text-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: event.organizers.business_name }), event.organizers.verification_status === "verified" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, {
											className: "h-4 w-4 text-foreground",
											"aria-label": "Verified organizer"
										})]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: `mailto:${event.organizers.contact_email}`,
										className: "text-sm font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground",
										children: "Contact organizer"
									})]
								})] })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "lg:col-span-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TicketSelector, {
								event,
								ticketTypes: event.ticket_types
							})
						})]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, { position: "bottom-right" })
		]
	});
}
//#endregion
export { EventDetailPage as component };

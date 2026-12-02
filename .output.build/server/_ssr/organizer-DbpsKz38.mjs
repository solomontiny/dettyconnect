import { i as __toESM } from "../_runtime.mjs";
import { t as cn } from "./createSsrRpc-CG9lTSgN.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-DOnPzx-h.mjs";
import { n as CardContent, t as Card } from "./card-CPqqG4vp.mjs";
import { t as Badge } from "./badge-CyvXBsP-.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Toaster$1 } from "./sonner-DoFKumIW.mjs";
import { a as DialogOverlay$1, c as DialogTrigger$1, i as DialogDescription$1, n as DialogClose, o as DialogPortal$1, r as DialogContent$1, s as DialogTitle$1, t as Dialog$1 } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { F as DollarSign, M as Eye, a as TrendingUp, j as FileText, o as Trash2, s as Ticket, t as X, u as SquarePen, v as Plus } from "../_libs/lucide-react.mjs";
import { t as format } from "../_libs/date-fns.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-D-BwA7hN.mjs";
import { t as Input } from "./input-1rD9kMTY.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-C9o3mmYM.mjs";
import { n as AnimatePresence, t as motion } from "../_libs/framer-motion+[...].mjs";
import { t as Label } from "./label-DSqXcFuN.mjs";
import { t as Textarea } from "./textarea-CZtHGQDF.mjs";
import { a as getOrganizerStatsFn, i as getOrganizerEventsFn, n as createEventFn, o as updateEventFn, r as deleteEventFn } from "./organizer-Yb73LRWs.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/organizer-DbpsKz38.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Dialog = Dialog$1;
var DialogTrigger = DialogTrigger$1;
var DialogPortal = DialogPortal$1;
var DialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
	ref,
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props
}));
DialogOverlay.displayName = DialogOverlay$1.displayName;
var DialogContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
DialogContent.displayName = DialogContent$1.displayName;
var DialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className),
	...props
});
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
DialogFooter.displayName = "DialogFooter";
var DialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
	ref,
	className: cn("text-lg font-semibold leading-none tracking-tight", className),
	...props
}));
DialogTitle.displayName = DialogTitle$1.displayName;
var DialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
DialogDescription.displayName = DialogDescription$1.displayName;
function OrganizerDashboard() {
	const { data: events, isLoading: eventsLoading } = useQuery({
		queryKey: ["organizer-events"],
		queryFn: () => getOrganizerEventsFn()
	});
	const { data: stats, isLoading: statsLoading } = useQuery({
		queryKey: ["organizer-stats"],
		queryFn: () => getOrganizerStatsFn()
	});
	const [activeTab, setActiveTab] = (0, import_react.useState)("events");
	const [createDialogOpen, setCreateDialogOpen] = (0, import_react.useState)(false);
	const [editingEvent, setEditingEvent] = (0, import_react.useState)(null);
	const [formData, setFormData] = (0, import_react.useState)({
		name: "",
		description: "",
		category: "",
		starts_at: "",
		ends_at: "",
		venue: "",
		address: "",
		city: "Lagos"
	});
	const categories = [
		"Music",
		"Food & Drink",
		"Technology",
		"Arts",
		"Sports",
		"Business",
		"Networking",
		"Festival"
	];
	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			if (editingEvent) {
				await updateEventFn({ data: {
					id: editingEvent.id,
					...formData
				} });
				toast.success("Event updated!");
			} else {
				await createEventFn({ data: formData });
				toast.success("Event created! Add ticket types next.");
			}
			setCreateDialogOpen(false);
			setEditingEvent(null);
			setFormData({
				name: "",
				description: "",
				category: "",
				starts_at: "",
				ends_at: "",
				venue: "",
				address: "",
				city: "Lagos"
			});
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Failed to save event");
		}
	};
	const handleEdit = (event) => {
		setEditingEvent(event);
		setFormData({
			name: event.name,
			description: event.description,
			category: event.category,
			starts_at: event.starts_at.slice(0, 16),
			ends_at: event.ends_at?.slice(0, 16) || "",
			venue: event.venue,
			address: event.address,
			city: event.city
		});
		setCreateDialogOpen(true);
	};
	const handleDelete = async (id) => {
		if (!confirm("Are you sure you want to delete this event?")) return;
		try {
			await deleteEventFn({ data: { id } });
			toast.success("Event deleted");
		} catch (error) {
			toast.error("Failed to delete event");
		}
	};
	const statusConfig = {
		draft: {
			variant: "outline",
			label: "Draft"
		},
		pending: {
			variant: "secondary",
			label: "Pending Review"
		},
		published: {
			variant: "default",
			label: "Published"
		},
		cancelled: {
			variant: "destructive",
			label: "Cancelled"
		},
		rejected: {
			variant: "destructive",
			label: "Rejected"
		}
	};
	function StatsSkeleton() {
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8",
			children: [...Array(4)].map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "animate-pulse",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
					className: "pt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 bg-muted rounded w-1/2 mb-2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-8 bg-muted rounded w-3/4" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-10 w-10 bg-muted rounded" })]
					})
				})
			}, i))
		});
	}
	if (statsLoading || eventsLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "container mx-auto px-4 py-8 md:py-12",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: {
				opacity: 0,
				y: 20
			},
			animate: {
				opacity: 1,
				y: 0
			},
			transition: {
				duration: .4,
				ease: [
					.25,
					.46,
					.45,
					.94
				]
			},
			className: "space-y-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl md:text-3xl font-bold",
					children: "Organizer Dashboard"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground mt-1",
					children: "Manage your events and track performance"
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatsSkeleton, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-64 bg-muted rounded" })
			]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "container mx-auto px-4 py-8 md:py-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: {
				opacity: 0,
				y: 20
			},
			animate: {
				opacity: 1,
				y: 0
			},
			transition: {
				duration: .4,
				ease: [
					.25,
					.46,
					.45,
					.94
				]
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-2xl md:text-3xl font-bold truncate",
							children: "Organizer Dashboard"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground mt-1 truncate",
							children: "Manage your events and track performance"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
						open: createDialogOpen,
						onOpenChange: setCreateDialogOpen,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								className: "gap-2 w-full sm:w-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: "Create Event"
								})]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
							className: "max-w-[90vw] sm:max-w-2xl max-h-[90vh] overflow-y-auto",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: editingEvent ? "Edit Event" : "Create New Event" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleSubmit,
								className: "space-y-4 p-4 sm:p-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "name",
											children: "Event Name"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "name",
											value: formData.name,
											onChange: (e) => setFormData({
												...formData,
												name: e.target.value
											}),
											required: true,
											placeholder: "e.g., Afrobeats Festival Lagos"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "description",
											children: "Description"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
											id: "description",
											className: "min-h-[100px] sm:min-h-[120px]",
											value: formData.description,
											onChange: (e) => setFormData({
												...formData,
												description: e.target.value
											}),
											required: true,
											placeholder: "Describe your event..."
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "category",
											children: "Category"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
											value: formData.category,
											onValueChange: (v) => setFormData({
												...formData,
												category: v
											}),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select category" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
												value: c,
												children: c
											}, c)) })]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "starts_at",
												children: "Start Date & Time"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "starts_at",
												type: "datetime-local",
												value: formData.starts_at,
												onChange: (e) => setFormData({
													...formData,
													starts_at: e.target.value
												}),
												required: true
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "ends_at",
												children: "End Date & Time"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "ends_at",
												type: "datetime-local",
												value: formData.ends_at,
												onChange: (e) => setFormData({
													...formData,
													ends_at: e.target.value
												})
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "venue",
											children: "Venue"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "venue",
											value: formData.venue,
											onChange: (e) => setFormData({
												...formData,
												venue: e.target.value
											}),
											required: true,
											placeholder: "e.g., Eko Convention Center"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "address",
												children: "Address"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "address",
												value: formData.address,
												onChange: (e) => setFormData({
													...formData,
													address: e.target.value
												}),
												placeholder: "e.g., Plot 1415, Adetokunbo Ademola St, Victoria Island"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "city",
												children: "City"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "city",
												value: formData.city,
												onChange: (e) => setFormData({
													...formData,
													city: e.target.value
												}),
												placeholder: "Lagos"
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
										className: "flex-col sm:flex-row gap-3 w-full",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "button",
											variant: "outline",
											className: "w-full sm:w-auto",
											onClick: () => {
												setCreateDialogOpen(false);
												setEditingEvent(null);
											},
											children: "Cancel"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "submit",
											disabled: eventsLoading,
											className: "w-full sm:w-auto",
											children: editingEvent ? "Update Event" : "Create Event"
										})]
									})
								]
							})]
						})]
					})]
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
						duration: .4,
						delay: .1,
						ease: [
							.25,
							.46,
							.45,
							.94
						]
					},
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "transition-shadow hover:shadow-lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
								className: "pt-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground truncate",
											children: "Total Events"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-2xl md:text-3xl font-bold truncate",
											children: stats?.totalEvents ?? 0
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-8 w-8 md:h-10 md:w-10 text-muted-foreground/50 flex-shrink-0" })]
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "transition-shadow hover:shadow-lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
								className: "pt-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground truncate",
											children: "Published"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-2xl md:text-3xl font-bold truncate",
											children: stats?.publishedEvents ?? 0
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-8 w-8 md:h-10 md:w-10 text-muted-foreground/50 flex-shrink-0" })]
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "transition-shadow hover:shadow-lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
								className: "pt-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground truncate",
											children: "Tickets Sold"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-2xl md:text-3xl font-bold truncate",
											children: stats?.totalTickets ?? 0
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, { className: "h-8 w-8 md:h-10 md:w-10 text-primary/50 flex-shrink-0" })]
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "transition-shadow hover:shadow-lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
								className: "pt-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground truncate",
											children: "Revenue"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-2xl md:text-3xl font-bold truncate",
											children: ["₦", (stats?.totalRevenue ?? 0).toLocaleString()]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DollarSign, { className: "h-8 w-8 md:h-10 md:w-10 text-primary/50 flex-shrink-0" })]
								})
							})
						})
					]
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
						duration: .4,
						delay: .2,
						ease: [
							.25,
							.46,
							.45,
							.94
						]
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
						defaultValue: "events",
						onValueChange: setActiveTab,
						className: "w-full",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
							className: "grid w-full grid-cols-3",
							"aria-label": "Dashboard sections",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "events",
									className: "data-[state=active]:bg-primary data-[state=active]:text-primary-foreground",
									children: "My Events"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "tickets",
									className: "data-[state=active]:bg-primary data-[state=active]:text-primary-foreground",
									children: "Tickets"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "analytics",
									className: "data-[state=active]:bg-primary data-[state=active]:text-primary-foreground",
									children: "Analytics"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AnimatePresence, {
							mode: "wait",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
									value: "events",
									className: "mt-6",
									children: events && events.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-3",
										children: events.map((event, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
											initial: {
												opacity: 0,
												y: 20
											},
											animate: {
												opacity: 1,
												y: 0
											},
											exit: {
												opacity: 0,
												y: -20
											},
											transition: {
												duration: .3,
												delay: index * .05,
												ease: [
													.25,
													.46,
													.45,
													.94
												]
											},
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventCard, {
												event,
												config: statusConfig[event.status] ?? {
													variant: "outline",
													label: event.status
												},
												onEdit: handleEdit,
												onDelete: handleDelete
											})
										}, event.id))
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
										icon: FileText,
										title: "No events yet",
										description: "Create your first event to start selling tickets",
										actionLabel: "Create Event",
										onAction: () => setCreateDialogOpen(true)
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
									value: "tickets",
									className: "mt-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
										icon: Ticket,
										title: "Ticket Management",
										description: "Select an event from the Events tab to manage its ticket types"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
									value: "analytics",
									className: "mt-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
										icon: TrendingUp,
										title: "Analytics",
										description: "Detailed analytics coming soon"
									})
								})
							]
						})]
					})
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, { position: "bottom-right" })]
	});
}
function EventCard({ event, config, onEdit, onDelete }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "transition-shadow hover:shadow-lg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
			className: "pt-4 pb-4 pr-4 pl-4 sm:pt-6 sm:pb-6 sm:pr-6 sm:pl-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 sm:gap-4 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-14 h-14 sm:w-16 sm:h-16 bg-muted rounded-lg overflow-hidden flex-shrink-0",
						children: event.banner_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: event.banner_url,
							alt: event.name,
							className: "w-full h-full object-cover transition-transform duration-300 hover:scale-105",
							loading: "lazy"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-full h-full flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-7 w-7 sm:h-8 sm:w-8 text-muted-foreground" })
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-semibold truncate sm:truncate sm:max-w-[280px]",
									children: event.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									variant: config.variant,
									className: "whitespace-nowrap shrink-0",
									children: config.label
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground truncate",
								children: format(new Date(event.starts_at), "EEE, MMM d, yyyy h:mm a")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted-foreground truncate",
								children: [
									event.venue,
									", ",
									event.city
								]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 text-sm text-muted-foreground w-full sm:w-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 flex-wrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, {
								className: "h-3.5 w-3.5 flex-shrink-0",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "whitespace-nowrap",
								children: [event._count.tickets, " tickets"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 flex-wrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DollarSign, {
								className: "h-3.5 w-3.5 flex-shrink-0",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "whitespace-nowrap",
								children: ["₦", event.revenue.toLocaleString()]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 flex-wrap sm:justify-end w-full sm:w-auto",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "ghost",
								size: "sm",
								className: "gap-1.5 whitespace-nowrap",
								onClick: () => onEdit(event),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquarePen, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: "Edit"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "ghost",
								size: "sm",
								className: "gap-1.5 whitespace-nowrap text-destructive",
								onClick: () => onDelete(event.id),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: "Delete"
								})]
							})]
						})
					]
				})]
			})
		})
	});
}
function EmptyState({ icon: Icon, title, description, actionLabel, onAction }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "text-center py-12 sm:py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-12 w-12 sm:h-16 sm:w-16 text-muted-foreground/50 mx-auto mb-4" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-lg sm:text-xl font-semibold mb-2",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted-foreground mb-6 max-w-xs mx-auto",
				children: description
			}),
			actionLabel && onAction && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: onAction,
				className: "gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), actionLabel]
			})
		]
	});
}
//#endregion
export { OrganizerDashboard as component };

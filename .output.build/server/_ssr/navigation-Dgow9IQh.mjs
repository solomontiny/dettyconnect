import { i as __toESM } from "../_runtime.mjs";
import { b as Link, g as Outlet, p as useLocation } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as cn } from "./createSsrRpc-Bo2h_nEM.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { a as DialogOverlay, c as DialogTrigger, i as DialogDescription, n as DialogClose, o as DialogPortal, r as DialogContent, s as DialogTitle, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { C as LogOut, D as Linkedin, O as LayoutDashboard, b as Menu, i as Twitter, k as Instagram, m as Search, n as Users, q as ArrowUpRight, r as User, s as Ticket, t as X, w as LogIn } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/navigation-Dgow9IQh.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Sheet = Dialog;
var SheetTrigger = DialogTrigger;
var SheetPortal = DialogPortal;
var SheetOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props,
	ref
}));
SheetOverlay.displayName = DialogOverlay.displayName;
var sheetVariants = cva("fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500 data-[state=open]:animate-in data-[state=closed]:animate-out", {
	variants: { side: {
		top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
		bottom: "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
		left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
		right: "inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm"
	} },
	defaultVariants: { side: "right" }
});
var SheetContent = import_react.forwardRef(({ side = "right", className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
	ref,
	className: cn(sheetVariants({ side }), className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	}), children]
})] }));
SheetContent.displayName = DialogContent.displayName;
var SheetHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-2 text-center sm:text-left", className),
	...props
});
SheetHeader.displayName = "SheetHeader";
var SheetFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
SheetFooter.displayName = "SheetFooter";
var SheetTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
	ref,
	className: cn("text-lg font-semibold text-foreground", className),
	...props
}));
SheetTitle.displayName = DialogTitle.displayName;
var SheetDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
SheetDescription.displayName = DialogDescription.displayName;
function BrandLogo({ className }) {
	const [useAnimatedLogo, setUseAnimatedLogo] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const img = new Image();
		img.src = "/dettyconnect-logo-reveal.gif";
		img.onload = () => setUseAnimatedLogo(true);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: useAnimatedLogo ? "/dettyconnect-logo-reveal.gif" : "/DETTYCONNECT-logo-transparent.png",
		alt: "DETTYCONNECT",
		className: cn("h-10 w-auto md:h-12 lg:h-14 object-contain", className),
		width: 240,
		height: 120,
		suppressHydrationWarning: true
	});
}
function Navigation() {
	const [user, setUser] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [mounted, setMounted] = (0, import_react.useState)(false);
	const [mobileMenuOpen, setMobileMenuOpen] = (0, import_react.useState)(false);
	const location = useLocation();
	(0, import_react.useEffect)(() => {
		setMounted(true);
		checkAuth();
	}, []);
	(0, import_react.useEffect)(() => {
		setMobileMenuOpen(false);
	}, [location.pathname, location.search]);
	async function checkAuth() {
		try {
			const baseUrl = typeof window !== "undefined" ? `${window.location.origin}/api/auth/get-session` : "/api/auth/get-session";
			const response = await fetch(baseUrl, {
				credentials: "include",
				headers: { Accept: "application/json" }
			});
			const session = response.ok ? await response.json() : null;
			if (session?.session && session?.user) {
				const dbUser = session.user;
				const userId = dbUser.id;
				const profile = await (await fetch(`/api/user/profile`, { headers: { "Content-Type": "application/json" } })).json();
				const role = (await (await fetch(`/api/user/roles`, { headers: { "Content-Type": "application/json" } })).json())?.roles?.[0] ?? null;
				setUser({
					id: userId,
					email: dbUser.email ?? "",
					full_name: profile?.full_name ?? dbUser.email ?? "User",
					role
				});
			}
		} catch (error) {
			console.error("Auth check failed:", error);
		} finally {
			setLoading(false);
		}
	}
	async function signOut() {
		const baseUrl = typeof window !== "undefined" ? `${window.location.origin}/api/auth/sign-out` : "/api/auth/sign-out";
		await fetch(baseUrl, {
			method: "POST",
			credentials: "include",
			headers: { "Content-Type": "application/json" }
		});
		setUser(null);
		setMobileMenuOpen(false);
	}
	const navLinks = [
		{
			href: "/",
			label: "Events"
		},
		{
			href: "/discover",
			label: "Discover"
		},
		{
			href: "/organizer/apply",
			label: "Host an Event"
		}
	];
	const authLinks = user ? [
		{
			href: "/account",
			label: "My Tickets",
			icon: Ticket
		},
		...user.role === "organizer" || user.role === "admin" ? [{
			href: "/organizer",
			label: "Organizer",
			icon: Users
		}] : [],
		{
			label: "Sign out",
			icon: LogOut,
			onClick: signOut
		}
	] : [{
		href: "/login",
		label: "Sign in",
		icon: LogIn
	}, {
		href: "/signup",
		label: "Get Started",
		icon: User,
		variant: "default"
	}];
	const renderAuthArea = () => {
		if (!mounted) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "hidden sm:flex items-center gap-2.5",
			"aria-hidden": "true",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-9 w-16 animate-pulse rounded-sm bg-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-9 w-24 animate-pulse rounded-sm bg-secondary" })]
		});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "hidden sm:flex sm:items-center sm:gap-2",
			children: authLinks.map((item) => {
				const Icon = item.icon;
				if (!item.href) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: item.onClick,
					className: "dc-interactive inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-sm px-3 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						className: "h-4 w-4",
						"aria-hidden": true
					}), item.label]
				}, item.label);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: item.href,
					className: cn("dc-interactive inline-flex h-9 items-center gap-1.5 rounded-sm text-sm font-medium", item.variant === "default" ? "bg-foreground px-4 text-background hover:bg-foreground/90" : "px-3 text-muted-foreground hover:bg-secondary hover:text-foreground"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						className: "h-4 w-4",
						"aria-hidden": true
					}), item.label]
				}, item.label);
			})
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-sm",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
			className: "dc-container flex h-16 md:h-[72px] items-center justify-between gap-6",
			"aria-label": "Main navigation",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-8 lg:gap-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "flex shrink-0 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 rounded-xs",
					"aria-label": "DETTYCONNECT Home",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, {})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hidden md:flex md:items-center md:gap-7",
					children: navLinks.map((link) => {
						const isActive = location.pathname === link.href;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: link.href,
							className: cn("relative py-1 text-sm font-medium transition-colors duration-200", isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"),
							children: [link.label, isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute inset-x-0 -bottom-[2px] h-[1.5px] bg-foreground",
								"aria-hidden": "true"
							})]
						}, link.href);
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/discover",
						className: "hidden lg:inline-flex items-center gap-2 border border-border bg-secondary/60 px-3.5 py-2 text-xs font-medium text-muted-foreground transition-colors duration-200 hover:border-foreground/30 hover:text-foreground rounded-sm",
						"aria-label": "Search Lagos events",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
							className: "h-3.5 w-3.5",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Search events, venues..." })]
					}),
					renderAuthArea(),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
						open: mobileMenuOpen,
						onOpenChange: setMobileMenuOpen,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "md:hidden inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border text-foreground transition-colors hover:bg-secondary cursor-pointer",
								"aria-label": mobileMenuOpen ? "Close menu" : "Open menu",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {
									className: "h-5 w-5",
									"aria-hidden": "true"
								})
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
							side: "right",
							className: "w-[88vw] max-w-sm border-l border-border bg-background p-6 flex flex-col",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetHeader, {
								className: "border-b border-border pb-4 text-left",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
									className: "flex items-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, { className: "h-7" })
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-1 flex-col justify-between py-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground",
											children: "Browse"
										}),
										navLinks.map((link) => {
											const isActive = location.pathname === link.href;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
												to: link.href,
												onClick: () => setMobileMenuOpen(false),
												className: cn("flex items-center justify-between rounded-sm px-3 py-3 text-base font-medium transition-colors", isActive ? "bg-foreground text-background" : "text-foreground hover:bg-secondary"),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: link.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
													className: "h-4 w-4 opacity-60",
													"aria-hidden": "true"
												})]
											}, link.href);
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
											to: "/discover",
											onClick: () => setMobileMenuOpen(false),
											className: "flex items-center gap-3 rounded-sm px-3 py-3 text-base font-medium text-muted-foreground hover:bg-secondary hover:text-foreground",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
												className: "h-4 w-4",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Search events" })]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border-t border-border pt-6 space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "px-3 pb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground",
										children: "Account"
									}), authLinks.map((item) => {
										const Icon = item.icon;
										if (!item.href) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: item.onClick,
											className: "flex w-full cursor-pointer items-center gap-3 rounded-sm px-3 py-3 text-left text-base font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
												className: "h-4 w-4",
												"aria-hidden": true
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label })]
										}, item.label);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
											to: item.href,
											onClick: () => setMobileMenuOpen(false),
											className: cn("flex items-center gap-3 rounded-sm px-3 py-3 text-base font-medium transition-colors", item.variant === "default" ? "bg-foreground text-background hover:bg-foreground/90" : "text-foreground hover:bg-secondary"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
												className: "h-4 w-4",
												"aria-hidden": true
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label })]
										}, item.label);
									})]
								})]
							})]
						})]
					})
				]
			})]
		})
	});
}
function RootLayout() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen flex-col bg-background text-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigation, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex-1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-border bg-secondary/45 py-16 md:py-20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "dc-container",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-14 lg:gap-12",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lg:col-span-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/",
									className: "inline-flex items-center mb-5",
									"aria-label": "DETTYCONNECT Home",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, { className: "h-9" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm leading-relaxed text-muted-foreground max-w-xs",
									children: "Lagos' curated event discovery and ticketing platform. From Afrobeats concerts to rooftop sundowners and founder mixers."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
								"aria-label": "Quick links",
								className: "lg:col-span-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-sans text-xs font-semibold uppercase tracking-[0.14em] text-foreground mb-4",
									children: "Explore"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/discover",
											className: "text-sm text-muted-foreground hover:text-foreground transition-colors",
											children: "All Events"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/discover",
											search: { featured: "true" },
											className: "text-sm text-muted-foreground hover:text-foreground transition-colors",
											children: "Featured Events"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/discover",
											search: { city: "Lagos" },
											className: "text-sm text-muted-foreground hover:text-foreground transition-colors",
											children: "Lagos Moves"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/discover",
											search: { category: "Music" },
											className: "text-sm text-muted-foreground hover:text-foreground transition-colors",
											children: "Concerts & Music"
										}) })
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
								"aria-label": "Organizer links",
								className: "lg:col-span-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-sans text-xs font-semibold uppercase tracking-[0.14em] text-foreground mb-4",
									children: "For Organizers"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/organizer/apply",
											className: "text-sm text-muted-foreground hover:text-foreground transition-colors",
											children: "Host an Event"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/organizer",
											className: "text-sm text-muted-foreground hover:text-foreground transition-colors",
											children: "Organizer Dashboard"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/organizer/checkin",
											className: "text-sm text-muted-foreground hover:text-foreground transition-colors",
											children: "Check-in App"
										}) })
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
								"aria-label": "Support links",
								className: "lg:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-sans text-xs font-semibold uppercase tracking-[0.14em] text-foreground mb-4",
									children: "Account"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/login",
											className: "text-sm text-muted-foreground hover:text-foreground transition-colors",
											children: "Sign In"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/signup",
											className: "text-sm text-muted-foreground hover:text-foreground transition-colors",
											children: "Create Account"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/account",
											className: "text-sm text-muted-foreground hover:text-foreground transition-colors",
											children: "My Tickets"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "mailto:support@dettyconnect.com",
											className: "text-sm text-muted-foreground hover:text-foreground transition-colors",
											children: "Support"
										}) })
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
								"aria-label": "Admin links",
								className: "lg:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-sans text-xs font-semibold uppercase tracking-[0.14em] text-foreground mb-4",
									children: "Platform"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "space-y-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/admin",
										className: "text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutDashboard, {
											className: "h-3.5 w-3.5",
											"aria-hidden": "true"
										}), "Admin Portal"]
									}) })
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-14 pt-8 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								"© ",
								(/* @__PURE__ */ new Date()).getFullYear(),
								" DETTYCONNECT. Lagos, What's the Move?"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "https://twitter.com/DettyConnect",
									target: "_blank",
									rel: "noopener noreferrer",
									className: "text-muted-foreground hover:text-foreground transition-colors",
									"aria-label": "Twitter",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Twitter, {
										className: "h-4 w-4",
										"aria-hidden": "true"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "https://instagram.com/dettyconnect",
									target: "_blank",
									rel: "noopener noreferrer",
									className: "text-muted-foreground hover:text-foreground transition-colors",
									"aria-label": "Instagram",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, {
										className: "h-4 w-4",
										"aria-hidden": "true"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "https://linkedin.com/company/dettyconnect",
									target: "_blank",
									rel: "noopener noreferrer",
									className: "text-muted-foreground hover:text-foreground transition-colors",
									"aria-label": "LinkedIn",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Linkedin, {
										className: "h-4 w-4",
										"aria-hidden": "true"
									})
								})
							]
						})]
					})]
				})
			})
		]
	});
}
//#endregion
export { RootLayout as n, BrandLogo as t };

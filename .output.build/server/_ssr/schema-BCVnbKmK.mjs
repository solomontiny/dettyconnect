import { D as text, P as boolean, S as uuid, T as timestamp, _ as primaryKey, j as integer, lt as pgEnum, y as pgTable } from "../_libs/@better-auth/drizzle-adapter+[...].mjs";
import { n as index, r as uniqueIndex } from "../_libs/drizzle-orm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/schema-BCVnbKmK.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var schema_exports = /* @__PURE__ */ __exportAll({
	account: () => account,
	appRoleEnum: () => appRoleEnum,
	checkinResultEnum: () => checkinResultEnum,
	eventStatusEnum: () => eventStatusEnum,
	events: () => events,
	orderItems: () => orderItems,
	orders: () => orders,
	organizerVerificationEnum: () => organizerVerificationEnum,
	organizers: () => organizers,
	paymentStatusEnum: () => paymentStatusEnum,
	payments: () => payments,
	profiles: () => profiles,
	savedEvents: () => savedEvents,
	session: () => session,
	ticketStatusEnum: () => ticketStatusEnum,
	ticketTypes: () => ticketTypes,
	tickets: () => tickets,
	user: () => user,
	userProfileMap: () => userProfileMap,
	userRoles: () => userRoles,
	verification: () => verification
});
var user = pgTable("user", {
	id: text("id").primaryKey(),
	name: text("name").notNull(),
	email: text("email").notNull().unique(),
	emailVerified: boolean("email_verified").default(false).notNull(),
	image: text("image"),
	createdAt: timestamp("created_at").defaultNow().notNull(),
	updatedAt: timestamp("updated_at").defaultNow().notNull()
});
var session = pgTable("session", {
	id: text("id").primaryKey(),
	expiresAt: timestamp("expires_at").notNull(),
	token: text("token").notNull().unique(),
	createdAt: timestamp("created_at").defaultNow().notNull(),
	updatedAt: timestamp("updated_at").defaultNow().notNull(),
	ipAddress: text("ip_address"),
	userAgent: text("user_agent"),
	userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" })
});
var account = pgTable("account", {
	id: text("id").primaryKey(),
	accountId: text("account_id").notNull(),
	providerId: text("provider_id").notNull(),
	userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
	accessToken: text("access_token"),
	refreshToken: text("refresh_token"),
	idToken: text("id_token"),
	accessTokenExpiresAt: timestamp("access_token_expires_at"),
	refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
	scope: text("scope"),
	password: text("password"),
	createdAt: timestamp("created_at").defaultNow().notNull(),
	updatedAt: timestamp("updated_at").defaultNow().notNull()
});
var verification = pgTable("verification", {
	id: text("id").primaryKey(),
	identifier: text("identifier").notNull(),
	value: text("value").notNull(),
	expiresAt: timestamp("expires_at").notNull(),
	createdAt: timestamp("created_at").defaultNow().notNull(),
	updatedAt: timestamp("updated_at").defaultNow().notNull()
});
var appRoleEnum = pgEnum("app_role", [
	"customer",
	"organizer",
	"admin",
	"staff"
]);
var eventStatusEnum = pgEnum("event_status", [
	"draft",
	"pending",
	"published",
	"cancelled",
	"rejected"
]);
var paymentStatusEnum = pgEnum("payment_status", [
	"pending",
	"paid",
	"failed",
	"expired",
	"refunded"
]);
var ticketStatusEnum = pgEnum("ticket_status", [
	"pending_payment",
	"valid",
	"used",
	"cancelled"
]);
var checkinResultEnum = pgEnum("checkin_result", [
	"valid",
	"already_used",
	"invalid"
]);
var organizerVerificationEnum = pgEnum("organizer_verification", [
	"pending",
	"verified",
	"suspended"
]);
var profiles = pgTable("profiles", {
	id: uuid("id").primaryKey(),
	fullName: text("full_name").notNull().default(""),
	phone: text("phone"),
	avatarUrl: text("avatar_url"),
	updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
});
var userRoles = pgTable("user_roles", {
	id: uuid("id").defaultRandom().primaryKey(),
	userId: uuid("user_id").notNull().references(() => profiles.id, { onDelete: "cascade" }),
	role: appRoleEnum("role").notNull().default("customer"),
	createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (t) => ({ uniqueUserRole: uniqueIndex("unique_user_role").on(t.userId, t.role) }));
var organizers = pgTable("organizers", {
	id: uuid("id").defaultRandom().primaryKey(),
	userId: uuid("user_id").notNull().unique().references(() => profiles.id, { onDelete: "cascade" }),
	businessName: text("business_name").notNull(),
	contactEmail: text("contact_email").notNull(),
	phone: text("phone"),
	verificationStatus: organizerVerificationEnum("verification_status").notNull().default("pending"),
	updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
});
var events = pgTable("events", {
	id: uuid("id").defaultRandom().primaryKey(),
	organizerId: uuid("organizer_id").notNull().references(() => organizers.id, { onDelete: "cascade" }),
	name: text("name").notNull(),
	slug: text("slug").notNull().unique(),
	description: text("description").notNull().default(""),
	category: text("category").notNull(),
	bannerUrl: text("banner_url"),
	startsAt: timestamp("starts_at", { withTimezone: true }).notNull(),
	endsAt: timestamp("ends_at", { withTimezone: true }),
	venue: text("venue").notNull(),
	address: text("address").notNull().default(""),
	city: text("city").notNull().default("Lagos"),
	status: eventStatusEnum("status").notNull().default("pending"),
	isFeatured: boolean("is_featured").notNull().default(false),
	updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (t) => ({
	statusStartsAtIdx: index("events_status_starts_at_idx").on(t.status, t.startsAt),
	organizerIdIdx: index("events_organizer_id_idx").on(t.organizerId)
}));
var ticketTypes = pgTable("ticket_types", {
	id: uuid("id").defaultRandom().primaryKey(),
	eventId: uuid("event_id").notNull().references(() => events.id, { onDelete: "cascade" }),
	name: text("name").notNull(),
	priceNgn: integer("price_ngn").notNull().default(0),
	totalQuantity: integer("total_quantity").notNull().default(0),
	maxPerCustomer: integer("max_per_customer").notNull().default(5),
	salesStartAt: timestamp("sales_start_at", { withTimezone: true }),
	salesEndAt: timestamp("sales_end_at", { withTimezone: true }),
	reservedQuantity: integer("reserved_quantity").notNull().default(0),
	soldQuantity: integer("sold_quantity").notNull().default(0),
	updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (t) => ({ eventIdIdx: index("ticket_types_event_id_idx").on(t.eventId) }));
var savedEvents = pgTable("saved_events", {
	userId: uuid("user_id").notNull().references(() => profiles.id, { onDelete: "cascade" }),
	eventId: uuid("event_id").notNull().references(() => events.id, { onDelete: "cascade" }),
	createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (t) => ({ pk: primaryKey({ columns: [t.userId, t.eventId] }) }));
var orders = pgTable("orders", {
	id: uuid("id").defaultRandom().primaryKey(),
	userId: uuid("user_id").notNull().references(() => profiles.id, { onDelete: "cascade" }),
	eventId: uuid("event_id").notNull().references(() => events.id),
	quantity: integer("quantity").notNull(),
	amountNgn: integer("amount_ngn").notNull(),
	transactionReference: text("transaction_reference").notNull().unique(),
	paymentStatus: paymentStatusEnum("payment_status").notNull().default("pending"),
	createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (t) => ({
	userIdCreatedAtIdx: index("orders_user_id_created_at_idx").on(t.userId, t.createdAt),
	eventIdIdx: index("orders_event_id_idx").on(t.eventId)
}));
var orderItems = pgTable("order_items", {
	id: uuid("id").defaultRandom().primaryKey(),
	orderId: uuid("order_id").notNull().references(() => orders.id, { onDelete: "cascade" }),
	ticketTypeId: uuid("ticket_type_id").notNull().references(() => ticketTypes.id),
	quantity: integer("quantity").notNull(),
	unitPriceNgn: integer("unit_price_ngn").notNull(),
	createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
});
var payments = pgTable("payments", {
	id: uuid("id").defaultRandom().primaryKey(),
	orderId: uuid("order_id").notNull().unique().references(() => orders.id, { onDelete: "cascade" }),
	provider: text("provider").notNull().default("paystack"),
	providerReference: text("provider_reference").unique(),
	status: text("status").notNull().default("pending"),
	verifiedAt: timestamp("verified_at", { withTimezone: true }),
	updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
});
var tickets = pgTable("tickets", {
	id: uuid("id").defaultRandom().primaryKey(),
	orderId: uuid("order_id").notNull().references(() => orders.id, { onDelete: "cascade" }),
	userId: uuid("user_id").notNull().references(() => profiles.id, { onDelete: "cascade" }),
	eventId: uuid("event_id").notNull().references(() => events.id),
	ticketTypeId: uuid("ticket_type_id").notNull().references(() => ticketTypes.id, { onDelete: "cascade" }),
	status: ticketStatusEnum("status").notNull().default("pending_payment"),
	qrCode: text("qr_code").notNull().unique(),
	checkedInAt: timestamp("checked_in_at", { withTimezone: true }),
	createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (t) => ({
	orderIdIdx: index("tickets_order_id_idx").on(t.orderId),
	userIdIdx: index("tickets_user_id_idx").on(t.userId),
	eventIdIdx: index("tickets_event_id_idx").on(t.eventId),
	qrCodeIdx: uniqueIndex("tickets_qr_code_idx").on(t.qrCode)
}));
var userProfileMap = pgTable("user_profile_map", {
	userId: text("user_id").notNull().unique(),
	profileId: uuid("profile_id").notNull().unique().references(() => profiles.id, { onDelete: "cascade" }),
	createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (t) => ({ pk: primaryKey({ columns: [t.userId] }) }));
//#endregion
export { schema_exports as n, __exportAll as t };

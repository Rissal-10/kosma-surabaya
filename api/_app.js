var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc2) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc2 = __getOwnPropDesc(from, key)) || desc2.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/app.ts
var app_exports = {};
__export(app_exports, {
  app: () => app,
  default: () => app_default
});
module.exports = __toCommonJS(app_exports);
var import_express = __toESM(require("express"), 1);
var import_zod = require("zod");

// src/db/places.ts
var import_drizzle_orm2 = require("drizzle-orm");

// src/db/index.ts
var import_node_postgres = require("drizzle-orm/node-postgres");
var import_pg = require("pg");

// src/db/schema.ts
var schema_exports = {};
__export(schema_exports, {
  campuses: () => campuses,
  editSuggestions: () => editSuggestions,
  editSuggestionsRelations: () => editSuggestionsRelations,
  foodDetails: () => foodDetails,
  kosDetails: () => kosDetails,
  placePhotos: () => placePhotos,
  placePhotosRelations: () => placePhotosRelations,
  places: () => places,
  placesRelations: () => placesRelations,
  reports: () => reports,
  reportsRelations: () => reportsRelations,
  reviews: () => reviews,
  reviewsRelations: () => reviewsRelations,
  users: () => users
});
var import_drizzle_orm = require("drizzle-orm");
var import_pg_core = require("drizzle-orm/pg-core");
var users = (0, import_pg_core.pgTable)("users", {
  id: (0, import_pg_core.serial)("id").primaryKey(),
  uid: (0, import_pg_core.text)("uid").notNull().unique(),
  email: (0, import_pg_core.text)("email").notNull(),
  name: (0, import_pg_core.text)("name").notNull(),
  role: (0, import_pg_core.text)("role").notNull().default("user"),
  // 'user' | 'admin'
  isVerifiedStudent: (0, import_pg_core.boolean)("is_verified_student").notNull().default(false),
  createdAt: (0, import_pg_core.timestamp)("created_at").defaultNow().notNull()
});
var campuses = (0, import_pg_core.pgTable)("campuses", {
  id: (0, import_pg_core.serial)("id").primaryKey(),
  code: (0, import_pg_core.text)("code").notNull().unique(),
  name: (0, import_pg_core.text)("name").notNull(),
  shortName: (0, import_pg_core.text)("short_name").notNull(),
  area: (0, import_pg_core.text)("area").notNull(),
  lat: (0, import_pg_core.doublePrecision)("lat").notNull(),
  lng: (0, import_pg_core.doublePrecision)("lng").notNull()
});
var places = (0, import_pg_core.pgTable)(
  "places",
  {
    id: (0, import_pg_core.uuid)("id").defaultRandom().primaryKey(),
    type: (0, import_pg_core.text)("type").notNull(),
    // 'kos' | 'food'
    name: (0, import_pg_core.text)("name").notNull(),
    address: (0, import_pg_core.text)("address").notNull(),
    area: (0, import_pg_core.text)("area").notNull(),
    description: (0, import_pg_core.text)("description").notNull().default(""),
    lat: (0, import_pg_core.doublePrecision)("lat").notNull(),
    lng: (0, import_pg_core.doublePrecision)("lng").notNull(),
    priceMin: (0, import_pg_core.integer)("price_min").notNull(),
    priceMax: (0, import_pg_core.integer)("price_max").notNull(),
    contactWa: (0, import_pg_core.text)("contact_wa"),
    status: (0, import_pg_core.text)("status").notNull().default("pending"),
    // 'pending' | 'approved' | 'rejected'
    rejectionReason: (0, import_pg_core.text)("rejection_reason"),
    createdByUid: (0, import_pg_core.text)("created_by_uid").references(() => users.uid, {
      onDelete: "set null"
    }),
    lastVerifiedAt: (0, import_pg_core.timestamp)("last_verified_at").defaultNow().notNull(),
    createdAt: (0, import_pg_core.timestamp)("created_at").defaultNow().notNull()
  },
  (table) => [
    (0, import_pg_core.index)("places_lat_lng_idx").on(table.lat, table.lng),
    (0, import_pg_core.index)("places_status_type_idx").on(table.status, table.type)
  ]
);
var kosDetails = (0, import_pg_core.pgTable)("kos_details", {
  placeId: (0, import_pg_core.uuid)("place_id").primaryKey().references(() => places.id, { onDelete: "cascade" }),
  gender: (0, import_pg_core.text)("gender").notNull(),
  // 'putra' | 'putri' | 'campur'
  facilities: (0, import_pg_core.text)("facilities").array().notNull(),
  roomsAvailable: (0, import_pg_core.integer)("rooms_available").notNull().default(1)
});
var foodDetails = (0, import_pg_core.pgTable)("food_details", {
  placeId: (0, import_pg_core.uuid)("place_id").primaryKey().references(() => places.id, { onDelete: "cascade" }),
  category: (0, import_pg_core.text)("category").notNull(),
  // 'nasi' | 'mie' | 'penyetan' | 'soto_rawon' | 'kopi_warkop' | 'warteg'
  isHalal: (0, import_pg_core.boolean)("is_halal").notNull().default(true),
  openHours: (0, import_pg_core.text)("open_hours").notNull().default("08:00 - 21:00"),
  signatureMenu: (0, import_pg_core.text)("signature_menu").notNull().default("")
});
var placePhotos = (0, import_pg_core.pgTable)("place_photos", {
  id: (0, import_pg_core.uuid)("id").defaultRandom().primaryKey(),
  placeId: (0, import_pg_core.uuid)("place_id").notNull().references(() => places.id, { onDelete: "cascade" }),
  url: (0, import_pg_core.text)("url").notNull(),
  sortOrder: (0, import_pg_core.integer)("sort_order").notNull().default(0)
});
var reviews = (0, import_pg_core.pgTable)(
  "reviews",
  {
    id: (0, import_pg_core.uuid)("id").defaultRandom().primaryKey(),
    placeId: (0, import_pg_core.uuid)("place_id").notNull().references(() => places.id, { onDelete: "cascade" }),
    userUid: (0, import_pg_core.text)("user_uid").notNull().references(() => users.uid, { onDelete: "cascade" }),
    authorName: (0, import_pg_core.text)("author_name").notNull(),
    isVerifiedStudent: (0, import_pg_core.boolean)("is_verified_student").notNull().default(false),
    rating: (0, import_pg_core.integer)("rating").notNull(),
    comment: (0, import_pg_core.text)("comment").notNull(),
    createdAt: (0, import_pg_core.timestamp)("created_at").defaultNow().notNull()
  },
  (table) => [
    (0, import_pg_core.uniqueIndex)("reviews_place_user_unique").on(table.placeId, table.userUid)
  ]
);
var reports = (0, import_pg_core.pgTable)("reports", {
  id: (0, import_pg_core.uuid)("id").defaultRandom().primaryKey(),
  placeId: (0, import_pg_core.uuid)("place_id").notNull().references(() => places.id, { onDelete: "cascade" }),
  reporterUid: (0, import_pg_core.text)("reporter_uid").references(() => users.uid, {
    onDelete: "set null"
  }),
  reporterName: (0, import_pg_core.text)("reporter_name").notNull().default("Mahasiswa"),
  reason: (0, import_pg_core.text)("reason").notNull(),
  details: (0, import_pg_core.text)("details").notNull().default(""),
  resolved: (0, import_pg_core.boolean)("resolved").notNull().default(false),
  createdAt: (0, import_pg_core.timestamp)("created_at").defaultNow().notNull()
});
var editSuggestions = (0, import_pg_core.pgTable)("edit_suggestions", {
  id: (0, import_pg_core.uuid)("id").defaultRandom().primaryKey(),
  placeId: (0, import_pg_core.uuid)("place_id").notNull().references(() => places.id, { onDelete: "cascade" }),
  userUid: (0, import_pg_core.text)("user_uid").references(() => users.uid, {
    onDelete: "set null"
  }),
  authorName: (0, import_pg_core.text)("author_name").notNull().default("Kontributor"),
  proposedPriceMin: (0, import_pg_core.integer)("proposed_price_min"),
  proposedPriceMax: (0, import_pg_core.integer)("proposed_price_max"),
  proposedContactWa: (0, import_pg_core.text)("proposed_contact_wa"),
  proposedNote: (0, import_pg_core.text)("proposed_note").notNull(),
  status: (0, import_pg_core.text)("status").notNull().default("pending"),
  // 'pending' | 'applied' | 'rejected'
  createdAt: (0, import_pg_core.timestamp)("created_at").defaultNow().notNull()
});
var placesRelations = (0, import_drizzle_orm.relations)(places, ({ one, many }) => ({
  kosDetail: one(kosDetails, {
    fields: [places.id],
    references: [kosDetails.placeId]
  }),
  foodDetail: one(foodDetails, {
    fields: [places.id],
    references: [foodDetails.placeId]
  }),
  photos: many(placePhotos),
  reviews: many(reviews),
  reports: many(reports),
  editSuggestions: many(editSuggestions)
}));
var placePhotosRelations = (0, import_drizzle_orm.relations)(placePhotos, ({ one }) => ({
  place: one(places, {
    fields: [placePhotos.placeId],
    references: [places.id]
  })
}));
var reviewsRelations = (0, import_drizzle_orm.relations)(reviews, ({ one }) => ({
  place: one(places, {
    fields: [reviews.placeId],
    references: [places.id]
  })
}));
var reportsRelations = (0, import_drizzle_orm.relations)(reports, ({ one }) => ({
  place: one(places, {
    fields: [reports.placeId],
    references: [places.id]
  })
}));
var editSuggestionsRelations = (0, import_drizzle_orm.relations)(editSuggestions, ({ one }) => ({
  place: one(places, {
    fields: [editSuggestions.placeId],
    references: [places.id]
  })
}));

// src/db/index.ts
var createPool = () => {
  if (!global._postgresPool) {
    const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL;
    if (connectionString) {
      const isLocal = connectionString.includes("localhost") || connectionString.includes("127.0.0.1");
      global._postgresPool = new import_pg.Pool({
        connectionString,
        ssl: isLocal ? false : { rejectUnauthorized: false },
        max: 10,
        connectionTimeoutMillis: 15e3
      });
    } else {
      global._postgresPool = new import_pg.Pool({
        host: process.env.SQL_HOST,
        user: process.env.SQL_USER,
        password: process.env.SQL_PASSWORD,
        database: process.env.SQL_DB_NAME,
        max: 10,
        connectionTimeoutMillis: 15e3
      });
    }
    global._postgresPool.on("error", (err) => {
      console.error("Unexpected error on idle SQL pool client:", err);
    });
  }
  return global._postgresPool;
};
var pool = createPool();
var db = (0, import_node_postgres.drizzle)(pool, { schema: schema_exports });

// src/db/places.ts
async function listCampuses() {
  try {
    const rows = await db.select().from(campuses).orderBy(campuses.id);
    return rows;
  } catch (error) {
    console.error("listCampuses failed:", error);
    throw new Error("Gagal memuat daftar kampus.", { cause: error });
  }
}
async function hydratePlaces(placeRows) {
  if (placeRows.length === 0) return [];
  const ids = placeRows.map((p) => p.id);
  const [kosRows, foodRows, photoRows, reviewStats] = await Promise.all([
    db.select().from(kosDetails).where((0, import_drizzle_orm2.inArray)(kosDetails.placeId, ids)),
    db.select().from(foodDetails).where((0, import_drizzle_orm2.inArray)(foodDetails.placeId, ids)),
    db.select().from(placePhotos).where((0, import_drizzle_orm2.inArray)(placePhotos.placeId, ids)).orderBy(placePhotos.sortOrder),
    db.select({
      placeId: reviews.placeId,
      avgRating: import_drizzle_orm2.sql`coalesce(avg(${reviews.rating})::float, 0)`,
      reviewCount: import_drizzle_orm2.sql`count(${reviews.id})::int`
    }).from(reviews).where((0, import_drizzle_orm2.inArray)(reviews.placeId, ids)).groupBy(reviews.placeId)
  ]);
  const kosMap = new Map(kosRows.map((k) => [k.placeId, k]));
  const foodMap = new Map(foodRows.map((f) => [f.placeId, f]));
  const photosMap = /* @__PURE__ */ new Map();
  for (const ph of photoRows) {
    const arr = photosMap.get(ph.placeId) ?? [];
    arr.push({ id: ph.id, url: ph.url, sortOrder: ph.sortOrder });
    photosMap.set(ph.placeId, arr);
  }
  const statsMap = new Map(
    reviewStats.map((s) => [
      s.placeId,
      {
        avgRating: Number((s.avgRating ?? 0).toFixed(1)),
        reviewCount: Number(s.reviewCount ?? 0)
      }
    ])
  );
  return placeRows.map((p) => {
    const kd = kosMap.get(p.id);
    const fd = foodMap.get(p.id);
    const stat = statsMap.get(p.id) ?? { avgRating: 0, reviewCount: 0 };
    return {
      id: p.id,
      type: p.type,
      name: p.name,
      address: p.address,
      area: p.area,
      description: p.description,
      lat: p.lat,
      lng: p.lng,
      priceMin: p.priceMin,
      priceMax: p.priceMax,
      contactWa: p.contactWa,
      status: p.status,
      rejectionReason: p.rejectionReason,
      createdByUid: p.createdByUid,
      lastVerifiedAt: p.lastVerifiedAt.toISOString(),
      createdAt: p.createdAt.toISOString(),
      kosDetail: kd ? {
        gender: kd.gender,
        facilities: kd.facilities ?? [],
        roomsAvailable: kd.roomsAvailable
      } : null,
      foodDetail: fd ? {
        category: fd.category,
        isHalal: fd.isHalal,
        openHours: fd.openHours,
        signatureMenu: fd.signatureMenu
      } : null,
      photos: photosMap.get(p.id) ?? [],
      avgRating: stat.avgRating,
      reviewCount: stat.reviewCount
    };
  });
}
async function listApprovedPlaces() {
  try {
    const rows = await db.select().from(places).where((0, import_drizzle_orm2.eq)(places.status, "approved")).orderBy((0, import_drizzle_orm2.desc)(places.createdAt));
    return await hydratePlaces(rows);
  } catch (error) {
    console.error("listApprovedPlaces failed:", error);
    throw new Error("Gagal memuat daftar tempat.", { cause: error });
  }
}
async function listUserSubmissions(userUid) {
  try {
    const rows = await db.select().from(places).where((0, import_drizzle_orm2.eq)(places.createdByUid, userUid)).orderBy((0, import_drizzle_orm2.desc)(places.createdAt));
    return await hydratePlaces(rows);
  } catch (error) {
    console.error("listUserSubmissions failed:", error);
    throw new Error("Gagal memuat kiriman Anda.", { cause: error });
  }
}
async function countUserSubmissionsToday(userUid) {
  try {
    const since = new Date(Date.now() - 24 * 60 * 60 * 1e3);
    const rows = await db.select({ count: import_drizzle_orm2.sql`count(*)::int` }).from(places).where((0, import_drizzle_orm2.and)((0, import_drizzle_orm2.eq)(places.createdByUid, userUid), (0, import_drizzle_orm2.gte)(places.createdAt, since)));
    return rows[0]?.count ?? 0;
  } catch (error) {
    console.error("countUserSubmissionsToday failed:", error);
    throw new Error("Gagal mengecek batas kiriman harian.", { cause: error });
  }
}
async function getPlaceDetailById(placeId, requesterUid, isAdmin = false) {
  try {
    const rows = await db.select().from(places).where((0, import_drizzle_orm2.eq)(places.id, placeId)).limit(1);
    const placeRow = rows[0];
    if (!placeRow) return null;
    if (placeRow.status !== "approved" && !isAdmin && placeRow.createdByUid !== requesterUid) {
      return null;
    }
    const [hydrated] = await hydratePlaces([placeRow]);
    const reviewRows = await db.select().from(reviews).where((0, import_drizzle_orm2.eq)(reviews.placeId, placeId)).orderBy((0, import_drizzle_orm2.desc)(reviews.createdAt));
    return {
      ...hydrated,
      reviews: reviewRows.map((r) => ({
        id: r.id,
        placeId: r.placeId,
        userUid: r.userUid,
        authorName: r.authorName,
        isVerifiedStudent: r.isVerifiedStudent,
        rating: r.rating,
        comment: r.comment,
        createdAt: r.createdAt.toISOString()
      }))
    };
  } catch (error) {
    console.error("getPlaceDetailById failed:", error);
    throw new Error("Gagal memuat detail tempat.", { cause: error });
  }
}
async function createPlaceSubmission(input) {
  try {
    const [inserted] = await db.insert(places).values({
      type: input.type,
      name: input.name,
      address: input.address,
      area: input.area,
      description: input.description,
      lat: input.lat,
      lng: input.lng,
      priceMin: input.priceMin,
      priceMax: input.priceMax,
      contactWa: input.contactWa,
      status: input.status,
      createdByUid: input.createdByUid,
      lastVerifiedAt: /* @__PURE__ */ new Date()
    }).returning();
    if (input.type === "kos" && input.kosDetail) {
      await db.insert(kosDetails).values({
        placeId: inserted.id,
        gender: input.kosDetail.gender,
        facilities: input.kosDetail.facilities,
        roomsAvailable: input.kosDetail.roomsAvailable
      });
    } else if (input.type === "food" && input.foodDetail) {
      await db.insert(foodDetails).values({
        placeId: inserted.id,
        category: input.foodDetail.category,
        isHalal: input.foodDetail.isHalal,
        openHours: input.foodDetail.openHours,
        signatureMenu: input.foodDetail.signatureMenu
      });
    }
    if (input.photos.length > 0) {
      await db.insert(placePhotos).values(
        input.photos.slice(0, 5).map((url, idx) => ({
          placeId: inserted.id,
          url,
          sortOrder: idx
        }))
      );
    }
    const [hydrated] = await hydratePlaces([inserted]);
    return hydrated;
  } catch (error) {
    console.error("createPlaceSubmission failed:", error);
    throw new Error("Gagal menyimpan kiriman tempat baru.", { cause: error });
  }
}
async function upsertPlaceReview(params) {
  try {
    const [saved] = await db.insert(reviews).values({
      placeId: params.placeId,
      userUid: params.userUid,
      authorName: params.authorName,
      isVerifiedStudent: params.isVerifiedStudent,
      rating: params.rating,
      comment: params.comment
    }).onConflictDoUpdate({
      target: [reviews.placeId, reviews.userUid],
      set: {
        rating: params.rating,
        comment: params.comment,
        authorName: params.authorName,
        isVerifiedStudent: params.isVerifiedStudent,
        createdAt: /* @__PURE__ */ new Date()
      }
    }).returning();
    return {
      id: saved.id,
      placeId: saved.placeId,
      userUid: saved.userUid,
      authorName: saved.authorName,
      isVerifiedStudent: saved.isVerifiedStudent,
      rating: saved.rating,
      comment: saved.comment,
      createdAt: saved.createdAt.toISOString()
    };
  } catch (error) {
    console.error("upsertPlaceReview failed:", error);
    throw new Error("Gagal menyimpan ulasan Anda.", { cause: error });
  }
}
async function createPlaceReport(params) {
  try {
    const [saved] = await db.insert(reports).values({
      placeId: params.placeId,
      reporterUid: params.reporterUid,
      reporterName: params.reporterName,
      reason: params.reason,
      details: params.details
    }).returning();
    return saved;
  } catch (error) {
    console.error("createPlaceReport failed:", error);
    throw new Error("Gagal mengirim laporan.", { cause: error });
  }
}
async function createEditSuggestion(params) {
  try {
    const [saved] = await db.insert(editSuggestions).values({
      placeId: params.placeId,
      userUid: params.userUid,
      authorName: params.authorName,
      proposedPriceMin: params.proposedPriceMin,
      proposedPriceMax: params.proposedPriceMax,
      proposedContactWa: params.proposedContactWa,
      proposedNote: params.proposedNote
    }).returning();
    return saved;
  } catch (error) {
    console.error("createEditSuggestion failed:", error);
    throw new Error("Gagal mengirim usulan perubahan.", { cause: error });
  }
}
async function getAdminQueue() {
  try {
    const [allPlaceRows, reportRows, editRows, reviewTotalRows, contributorRows] = await Promise.all([
      db.select().from(places).orderBy((0, import_drizzle_orm2.desc)(places.createdAt)),
      db.select({
        id: reports.id,
        placeId: reports.placeId,
        placeName: places.name,
        placeType: places.type,
        reporterName: reports.reporterName,
        reason: reports.reason,
        details: reports.details,
        resolved: reports.resolved,
        createdAt: reports.createdAt
      }).from(reports).innerJoin(places, (0, import_drizzle_orm2.eq)(reports.placeId, places.id)).orderBy(reports.resolved, (0, import_drizzle_orm2.desc)(reports.createdAt)),
      db.select({
        id: editSuggestions.id,
        placeId: editSuggestions.placeId,
        placeName: places.name,
        placeType: places.type,
        authorName: editSuggestions.authorName,
        proposedPriceMin: editSuggestions.proposedPriceMin,
        proposedPriceMax: editSuggestions.proposedPriceMax,
        proposedContactWa: editSuggestions.proposedContactWa,
        proposedNote: editSuggestions.proposedNote,
        status: editSuggestions.status,
        createdAt: editSuggestions.createdAt
      }).from(editSuggestions).innerJoin(places, (0, import_drizzle_orm2.eq)(editSuggestions.placeId, places.id)).orderBy((0, import_drizzle_orm2.desc)(editSuggestions.createdAt)),
      db.select({ count: import_drizzle_orm2.sql`count(*)::int` }).from(reviews),
      db.select({
        count: import_drizzle_orm2.sql`count(distinct ${places.createdByUid})::int`
      }).from(places)
    ]);
    const allPlaces = await hydratePlaces(allPlaceRows);
    const pendingPlaces = allPlaces.filter((p) => p.status === "pending");
    const approvedPlaces = allPlaces.filter((p) => p.status === "approved");
    const rejectedCount = allPlaces.filter((p) => p.status === "rejected").length;
    const ninetyDaysMs = 90 * 24 * 60 * 60 * 1e3;
    const nowMs = Date.now();
    const stalePlacesCount = approvedPlaces.filter(
      (p) => nowMs - new Date(p.lastVerifiedAt).getTime() > ninetyDaysMs
    ).length;
    const formattedReports = reportRows.map((r) => ({
      id: r.id,
      placeId: r.placeId,
      placeName: r.placeName,
      placeType: r.placeType,
      reporterName: r.reporterName,
      reason: r.reason,
      details: r.details,
      resolved: r.resolved,
      createdAt: r.createdAt.toISOString()
    }));
    const formattedEdits = editRows.map((e) => ({
      id: e.id,
      placeId: e.placeId,
      placeName: e.placeName,
      placeType: e.placeType,
      authorName: e.authorName,
      proposedPriceMin: e.proposedPriceMin,
      proposedPriceMax: e.proposedPriceMax,
      proposedContactWa: e.proposedContactWa,
      proposedNote: e.proposedNote,
      status: e.status,
      createdAt: e.createdAt.toISOString()
    }));
    return {
      pendingPlaces,
      allPlaces,
      approvedCount: approvedPlaces.length,
      rejectedCount,
      stalePlacesCount,
      totalReviewsCount: reviewTotalRows[0]?.count ?? 0,
      totalContributorsCount: contributorRows[0]?.count ?? 0,
      reports: formattedReports,
      editSuggestions: formattedEdits
    };
  } catch (error) {
    console.error("getAdminQueue failed:", error);
    throw new Error("Gagal memuat antrean moderasi.", { cause: error });
  }
}
async function moderatePlace(params) {
  try {
    const updatePayload = {};
    if (params.status) updatePayload.status = params.status;
    if (params.rejectionReason !== void 0) {
      updatePayload.rejectionReason = params.rejectionReason;
    }
    if (params.name !== void 0) updatePayload.name = params.name;
    if (params.address !== void 0) updatePayload.address = params.address;
    if (params.priceMin !== void 0) updatePayload.priceMin = params.priceMin;
    if (params.priceMax !== void 0) updatePayload.priceMax = params.priceMax;
    if (params.contactWa !== void 0) updatePayload.contactWa = params.contactWa;
    if (params.verifyNow || params.status === "approved") {
      updatePayload.lastVerifiedAt = /* @__PURE__ */ new Date();
    }
    const [updated] = await db.update(places).set(updatePayload).where((0, import_drizzle_orm2.eq)(places.id, params.placeId)).returning();
    if (!updated) return null;
    const [hydrated] = await hydratePlaces([updated]);
    return hydrated;
  } catch (error) {
    console.error("moderatePlace failed:", error);
    throw new Error("Gagal memperbarui status tempat.", { cause: error });
  }
}
async function deletePlaceById(placeId) {
  try {
    const deleted = await db.delete(places).where((0, import_drizzle_orm2.eq)(places.id, placeId)).returning({ id: places.id });
    return deleted.length > 0;
  } catch (error) {
    console.error("deletePlaceById failed:", error);
    throw new Error("Gagal menghapus listing.", { cause: error });
  }
}
async function resolveReport(reportId, resolved) {
  try {
    const [updated] = await db.update(reports).set({ resolved }).where((0, import_drizzle_orm2.eq)(reports.id, reportId)).returning();
    return updated ?? null;
  } catch (error) {
    console.error("resolveReport failed:", error);
    throw new Error("Gagal memperbarui status laporan.", { cause: error });
  }
}
async function handleEditSuggestion(editId, action) {
  try {
    const rows = await db.select().from(editSuggestions).where((0, import_drizzle_orm2.eq)(editSuggestions.id, editId)).limit(1);
    const suggestion = rows[0];
    if (!suggestion) return null;
    if (action === "apply") {
      const placePatch = {
        lastVerifiedAt: /* @__PURE__ */ new Date()
      };
      if (suggestion.proposedPriceMin !== null) {
        placePatch.priceMin = suggestion.proposedPriceMin;
      }
      if (suggestion.proposedPriceMax !== null) {
        placePatch.priceMax = suggestion.proposedPriceMax;
      }
      if (suggestion.proposedContactWa !== null) {
        placePatch.contactWa = suggestion.proposedContactWa;
      }
      await db.update(places).set(placePatch).where((0, import_drizzle_orm2.eq)(places.id, suggestion.placeId));
    }
    const [updated] = await db.update(editSuggestions).set({ status: action === "apply" ? "applied" : "rejected" }).where((0, import_drizzle_orm2.eq)(editSuggestions.id, editId)).returning();
    return updated;
  } catch (error) {
    console.error("handleEditSuggestion failed:", error);
    throw new Error("Gagal memproses usulan perubahan.", { cause: error });
  }
}

// src/lib/firebase-admin.ts
var import_app = require("firebase-admin/app");
var import_auth = require("firebase-admin/auth");
var DEFAULT_PROJECT_ID = "extended-anagram-pbpf3";
if (!(0, import_app.getApps)().length) {
  const projectId = process.env.FIREBASE_PROJECT_ID || process.env.VITE_FIREBASE_PROJECT_ID || DEFAULT_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (clientEmail && privateKey) {
    (0, import_app.initializeApp)({
      credential: (0, import_app.cert)({ projectId, clientEmail, privateKey })
    });
  } else {
    (0, import_app.initializeApp)({ projectId });
  }
}
var adminAuth = (0, import_auth.getAuth)();

// src/db/users.ts
var import_drizzle_orm3 = require("drizzle-orm");
var ADMIN_EMAILS = /* @__PURE__ */ new Set([
  "muhrizaldhanidarmawan@gmail.com"
]);
function isStudentEmail(email) {
  const normalized = email.trim().toLowerCase();
  return normalized.endsWith(".ac.id") || normalized.includes(".ac.id");
}
function isAdminEmail(email) {
  return ADMIN_EMAILS.has(email.trim().toLowerCase());
}
async function getOrCreateUser(uid, email, name) {
  const safeEmail = email.trim().toLowerCase();
  const displayName = name && name.trim() || safeEmail.split("@")[0] || "Mahasiswa";
  const role = isAdminEmail(safeEmail) ? "admin" : "user";
  const isVerifiedStudent = isStudentEmail(safeEmail);
  try {
    const result = await db.insert(users).values({
      uid,
      email: safeEmail,
      name: displayName,
      role,
      isVerifiedStudent
    }).onConflictDoUpdate({
      target: users.uid,
      set: {
        email: safeEmail,
        name: displayName,
        isVerifiedStudent,
        ...role === "admin" ? { role: "admin" } : {}
      }
    }).returning();
    return result[0];
  } catch (error) {
    console.error("Failed to upsert user:", error);
    throw new Error("Gagal menyinkronkan profil pengguna.", { cause: error });
  }
}

// src/middleware/auth.ts
async function resolveBearerUser(req) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }
  const token = authHeader.slice("Bearer ".length).trim();
  if (!token) return null;
  const decoded = await adminAuth.verifyIdToken(token);
  req.decodedToken = decoded;
  const email = decoded.email || `${decoded.uid}@users.kosmakan.sby`;
  const name = decoded.name || email.split("@")[0];
  const synced = await getOrCreateUser(decoded.uid, email, name);
  req.appUser = synced;
  return synced;
}
var requireAuth = async (req, res, next) => {
  try {
    const user = await resolveBearerUser(req);
    if (!user) {
      return res.status(401).json({ error: "Silakan login dengan Google terlebih dahulu." });
    }
    return next();
  } catch (error) {
    console.error("Firebase token verification failed:", error);
    return res.status(401).json({ error: "Sesi login tidak valid atau kedaluwarsa." });
  }
};
var optionalAuth = async (req, _res, next) => {
  try {
    await resolveBearerUser(req);
  } catch {
  }
  return next();
};
var requireAdmin = async (req, res, next) => {
  try {
    const user = req.appUser ?? await resolveBearerUser(req);
    if (!user) {
      return res.status(401).json({ error: "Silakan login terlebih dahulu." });
    }
    if (user.role !== "admin") {
      return res.status(403).json({ error: "Akses khusus moderator/admin." });
    }
    return next();
  } catch (error) {
    console.error("Admin verification failed:", error);
    return res.status(401).json({ error: "Verifikasi admin gagal." });
  }
};

// src/utils/geo.ts
var EARTH_RADIUS_M = 6371e3;
function haversineMeters(lat1, lng1, lat2, lng2) {
  const toRad = (deg) => deg * Math.PI / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(EARTH_RADIUS_M * c);
}
function estimateTravelMinutes(meters) {
  const roadMeters = Math.max(50, meters * 1.25);
  const walkingMinutes = Math.max(1, Math.round(roadMeters / 75));
  const drivingMinutes = Math.max(1, Math.round(roadMeters / 400));
  return { walkingMinutes, drivingMinutes };
}
function sanitizeWhatsAppNumber(rawPhone) {
  if (!rawPhone) return null;
  const digits = rawPhone.replace(/\D/g, "");
  if (digits.length < 9 || digits.length > 15) return null;
  if (digits.startsWith("0")) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith("8")) {
    return `62${digits}`;
  }
  return digits;
}
function buildGoogleMapsDirectionsUrl(originLat, originLng, destLat, destLng) {
  return `https://www.google.com/maps/dir/?api=1&origin=${originLat},${originLng}&destination=${destLat},${destLng}&travelmode=two-wheeler`;
}
function isSafePhotoUrl(url) {
  const trimmed = url.trim();
  if (trimmed.startsWith("/src/assets/images/")) return true;
  if (/^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(trimmed) && trimmed.length <= 25e5) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

// src/app.ts
var DAILY_SUBMISSION_LIMIT = 5;
var UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
var routeCache = /* @__PURE__ */ new Map();
var createPlaceSchema = import_zod.z.object({
  type: import_zod.z.enum(["kos", "food"]),
  name: import_zod.z.string().trim().min(3, "Nama tempat minimal 3 karakter").max(120),
  address: import_zod.z.string().trim().min(5, "Alamat lengkap minimal 5 karakter").max(240),
  area: import_zod.z.string().trim().min(2, "Area/kelurahan wajib diisi").max(80),
  description: import_zod.z.string().trim().max(600).default(""),
  lat: import_zod.z.number().min(-7.55, "Koordinat di luar area Surabaya").max(-7.1),
  lng: import_zod.z.number().min(112.55, "Koordinat di luar area Surabaya").max(112.95),
  priceMin: import_zod.z.number().int().min(1e3, "Harga minimal tidak valid").max(2e7),
  priceMax: import_zod.z.number().int().min(1e3, "Harga maksimal tidak valid").max(25e6),
  contactWa: import_zod.z.string().trim().max(30).nullable().optional(),
  photos: import_zod.z.array(import_zod.z.string()).max(5, "Maksimal 5 foto").default([]),
  autoApprove: import_zod.z.boolean().optional(),
  kosDetail: import_zod.z.object({
    gender: import_zod.z.enum(["putra", "putri", "campur"]),
    facilities: import_zod.z.array(import_zod.z.string().max(40)).max(12).default([]),
    roomsAvailable: import_zod.z.number().int().min(0).max(200).default(1)
  }).optional(),
  foodDetail: import_zod.z.object({
    category: import_zod.z.enum(["nasi", "mie", "penyetan", "soto_rawon", "kopi_warkop", "warteg"]),
    isHalal: import_zod.z.boolean().default(true),
    openHours: import_zod.z.string().trim().min(3).max(60).default("08:00 - 21:00"),
    signatureMenu: import_zod.z.string().trim().max(160).default("")
  }).optional()
}).refine((val) => val.priceMax >= val.priceMin, {
  message: "Harga maksimal harus lebih besar atau sama dengan harga minimal",
  path: ["priceMax"]
});
var reviewSchema = import_zod.z.object({
  rating: import_zod.z.number().int().min(1).max(5),
  comment: import_zod.z.string().trim().min(5, "Komentar minimal 5 karakter").max(500)
});
var reportSchema = import_zod.z.object({
  reason: import_zod.z.string().trim().min(3, "Pilih alasan laporan").max(100),
  details: import_zod.z.string().trim().max(400).default(""),
  reporterName: import_zod.z.string().trim().max(80).optional()
});
var editSuggestionSchema = import_zod.z.object({
  proposedPriceMin: import_zod.z.number().int().min(1e3).max(2e7).nullable().optional(),
  proposedPriceMax: import_zod.z.number().int().min(1e3).max(25e6).nullable().optional(),
  proposedContactWa: import_zod.z.string().trim().max(30).nullable().optional(),
  proposedNote: import_zod.z.string().trim().min(5, "Jelaskan perubahan yang diusulkan").max(400)
});
var moderatePlaceSchema = import_zod.z.object({
  status: import_zod.z.enum(["pending", "approved", "rejected"]).optional(),
  rejectionReason: import_zod.z.string().trim().max(300).nullable().optional(),
  name: import_zod.z.string().trim().min(3).max(120).optional(),
  address: import_zod.z.string().trim().min(5).max(240).optional(),
  priceMin: import_zod.z.number().int().min(1e3).max(2e7).optional(),
  priceMax: import_zod.z.number().int().min(1e3).max(25e6).optional(),
  contactWa: import_zod.z.string().trim().max(30).nullable().optional(),
  verifyNow: import_zod.z.boolean().optional()
});
var app = (0, import_express.default)();
app.use(import_express.default.json({ limit: "8mb" }));
app.get("/api/campuses", async (_req, res) => {
  try {
    const data = await listCampuses();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message || "Gagal memuat daftar kampus." });
  }
});
app.get("/api/auth/me", requireAuth, (req, res) => {
  res.json({ user: req.appUser });
});
app.get("/api/places", async (_req, res) => {
  try {
    const data = await listApprovedPlaces();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message || "Gagal memuat daftar tempat." });
  }
});
app.get("/api/my-submissions", requireAuth, async (req, res) => {
  try {
    const data = await listUserSubmissions(req.appUser.uid);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message || "Gagal memuat kiriman Anda." });
  }
});
app.get("/api/places/:id", optionalAuth, async (req, res) => {
  const id = req.params.id;
  if (!UUID_REGEX.test(id)) {
    return res.status(400).json({ error: "ID tempat tidak valid." });
  }
  try {
    const detail = await getPlaceDetailById(
      id,
      req.appUser?.uid,
      req.appUser?.role === "admin"
    );
    if (!detail) {
      return res.status(404).json({ error: "Tempat tidak ditemukan." });
    }
    return res.json(detail);
  } catch (error) {
    return res.status(500).json({ error: error.message || "Gagal memuat detail tempat." });
  }
});
app.post("/api/places", requireAuth, async (req, res) => {
  const parsed = createPlaceSchema.safeParse(req.body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return res.status(400).json({
      error: firstIssue?.message || "Data formulir belum lengkap."
    });
  }
  const body = parsed.data;
  const safePhotos = body.photos.filter(isSafePhotoUrl).slice(0, 5);
  const sanitizedWa = sanitizeWhatsAppNumber(body.contactWa);
  if (body.type === "kos" && !body.kosDetail) {
    return res.status(400).json({ error: "Detail kos (tipe & fasilitas) wajib diisi." });
  }
  if (body.type === "food" && !body.foodDetail) {
    return res.status(400).json({ error: "Detail tempat makan wajib diisi." });
  }
  try {
    if (req.appUser.role !== "admin") {
      const countToday = await countUserSubmissionsToday(req.appUser.uid);
      if (countToday >= DAILY_SUBMISSION_LIMIT) {
        return res.status(429).json({
          error: `Batas maksimal ${DAILY_SUBMISSION_LIMIT} kiriman per hari telah tercapai. Coba lagi besok.`
        });
      }
    }
    const isAdminAutoApprove = req.appUser.role === "admin" && Boolean(body.autoApprove);
    const created = await createPlaceSubmission({
      type: body.type,
      name: body.name,
      address: body.address,
      area: body.area,
      description: body.description,
      lat: body.lat,
      lng: body.lng,
      priceMin: body.priceMin,
      priceMax: body.priceMax,
      contactWa: sanitizedWa,
      createdByUid: req.appUser.uid,
      status: isAdminAutoApprove ? "approved" : "pending",
      photos: safePhotos,
      kosDetail: body.kosDetail,
      foodDetail: body.foodDetail
    });
    return res.status(201).json({
      place: created,
      message: isAdminAutoApprove ? "Listing berhasil ditambahkan dan langsung tayang di peta." : "Kiriman berhasil dikirim dan menunggu moderasi admin."
    });
  } catch (error) {
    return res.status(500).json({ error: error.message || "Gagal menyimpan kiriman." });
  }
});
app.post("/api/places/:id/reviews", requireAuth, async (req, res) => {
  const id = req.params.id;
  if (!UUID_REGEX.test(id)) {
    return res.status(400).json({ error: "ID tempat tidak valid." });
  }
  const parsed = reviewSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: parsed.error.issues[0]?.message || "Ulasan tidak valid."
    });
  }
  try {
    const review = await upsertPlaceReview({
      placeId: id,
      userUid: req.appUser.uid,
      authorName: req.appUser.name,
      isVerifiedStudent: req.appUser.isVerifiedStudent,
      rating: parsed.data.rating,
      comment: parsed.data.comment
    });
    return res.status(201).json({ review });
  } catch (error) {
    return res.status(500).json({ error: error.message || "Gagal menyimpan ulasan." });
  }
});
app.post("/api/places/:id/reports", optionalAuth, async (req, res) => {
  const id = req.params.id;
  if (!UUID_REGEX.test(id)) {
    return res.status(400).json({ error: "ID tempat tidak valid." });
  }
  const parsed = reportSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: parsed.error.issues[0]?.message || "Laporan belum lengkap."
    });
  }
  try {
    const saved = await createPlaceReport({
      placeId: id,
      reporterUid: req.appUser?.uid ?? null,
      reporterName: req.appUser?.name || parsed.data.reporterName || "Mahasiswa",
      reason: parsed.data.reason,
      details: parsed.data.details
    });
    return res.status(201).json({
      report: saved,
      message: "Laporan diterima. Terima kasih membantu menjaga keakuratan data."
    });
  } catch (error) {
    return res.status(500).json({ error: error.message || "Gagal mengirim laporan." });
  }
});
app.post("/api/places/:id/edits", requireAuth, async (req, res) => {
  const id = req.params.id;
  if (!UUID_REGEX.test(id)) {
    return res.status(400).json({ error: "ID tempat tidak valid." });
  }
  const parsed = editSuggestionSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: parsed.error.issues[0]?.message || "Usulan perubahan belum lengkap."
    });
  }
  try {
    const saved = await createEditSuggestion({
      placeId: id,
      userUid: req.appUser.uid,
      authorName: req.appUser.name,
      proposedPriceMin: parsed.data.proposedPriceMin ?? null,
      proposedPriceMax: parsed.data.proposedPriceMax ?? null,
      proposedContactWa: sanitizeWhatsAppNumber(parsed.data.proposedContactWa),
      proposedNote: parsed.data.proposedNote
    });
    return res.status(201).json({
      editSuggestion: saved,
      message: "Usulan perubahan berhasil dikirim untuk ditinjau moderator."
    });
  } catch (error) {
    return res.status(500).json({ error: error.message || "Gagal mengirim usulan perubahan." });
  }
});
app.get("/api/route", async (req, res) => {
  const fromLat = Number(req.query.fromLat);
  const fromLng = Number(req.query.fromLng);
  const toLat = Number(req.query.toLat);
  const toLng = Number(req.query.toLng);
  const coordsValid = [fromLat, fromLng, toLat, toLng].every(Number.isFinite) && fromLat >= -8 && fromLat <= -6.8 && toLat >= -8 && toLat <= -6.8 && fromLng >= 112 && fromLng <= 113.5 && toLng >= 112 && toLng <= 113.5;
  if (!coordsValid) {
    return res.status(400).json({ error: "Koordinat rute tidak valid." });
  }
  const cacheKey = `${fromLat.toFixed(4)},${fromLng.toFixed(4)}->${toLat.toFixed(4)},${toLng.toFixed(4)}`;
  const cached = routeCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return res.json(cached.data);
  }
  const googleMapsUrl = buildGoogleMapsDirectionsUrl(fromLat, fromLng, toLat, toLng);
  const fallbackMeters = haversineMeters(fromLat, fromLng, toLat, toLng);
  const fallbackEstimate = estimateTravelMinutes(fallbackMeters);
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3500);
    const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${fromLng},${fromLat};${toLng},${toLat}?overview=full&geometries=geojson`;
    const response = await fetch(osrmUrl, {
      signal: controller.signal,
      headers: { "User-Agent": "KosMakanSby/1.0" }
    });
    clearTimeout(timeout);
    if (response.ok) {
      const json = await response.json();
      const route = json?.routes?.[0];
      if (route && Array.isArray(route.geometry?.coordinates)) {
        const distanceMeters = Math.round(route.distance);
        const drivingMinutes = Math.max(1, Math.round(route.duration / 60));
        const walkingMinutes = Math.max(1, Math.round(distanceMeters / 75));
        const result = {
          distanceMeters,
          walkingMinutes,
          drivingMinutes,
          geometry: route.geometry.coordinates,
          source: "osrm",
          googleMapsUrl
        };
        if (routeCache.size > 200) routeCache.clear();
        routeCache.set(cacheKey, { data: result, expiresAt: Date.now() + 1e3 * 60 * 30 });
        return res.json(result);
      }
    }
  } catch {
  }
  const midLat = (fromLat + toLat) / 2 + (toLng - fromLng) * 0.08;
  const midLng = (fromLng + toLng) / 2 - (toLat - fromLat) * 0.08;
  const fallbackResult = {
    distanceMeters: Math.round(fallbackMeters * 1.2),
    walkingMinutes: fallbackEstimate.walkingMinutes,
    drivingMinutes: fallbackEstimate.drivingMinutes,
    geometry: [
      [fromLng, fromLat],
      [midLng, midLat],
      [toLng, toLat]
    ],
    source: "estimate",
    googleMapsUrl
  };
  return res.json(fallbackResult);
});
app.get("/api/admin/queue", requireAuth, requireAdmin, async (_req, res) => {
  try {
    const queue = await getAdminQueue();
    res.json(queue);
  } catch (error) {
    res.status(500).json({ error: error.message || "Gagal memuat antrean moderasi." });
  }
});
app.patch("/api/admin/places/:id", requireAuth, requireAdmin, async (req, res) => {
  const id = req.params.id;
  if (!UUID_REGEX.test(id)) {
    return res.status(400).json({ error: "ID tempat tidak valid." });
  }
  const parsed = moderatePlaceSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: parsed.error.issues[0]?.message || "Perubahan tidak valid."
    });
  }
  try {
    const updated = await moderatePlace({
      placeId: id,
      ...parsed.data,
      contactWa: parsed.data.contactWa !== void 0 ? sanitizeWhatsAppNumber(parsed.data.contactWa) : void 0
    });
    if (!updated) {
      return res.status(404).json({ error: "Listing tidak ditemukan." });
    }
    return res.json({ place: updated });
  } catch (error) {
    return res.status(500).json({ error: error.message || "Gagal memperbarui listing." });
  }
});
app.delete("/api/admin/places/:id", requireAuth, requireAdmin, async (req, res) => {
  const id = req.params.id;
  if (!UUID_REGEX.test(id)) {
    return res.status(400).json({ error: "ID tempat tidak valid." });
  }
  try {
    const ok = await deletePlaceById(id);
    if (!ok) return res.status(404).json({ error: "Listing tidak ditemukan." });
    return res.json({ deleted: true });
  } catch (error) {
    return res.status(500).json({ error: error.message || "Gagal menghapus listing." });
  }
});
app.patch("/api/admin/reports/:id", requireAuth, requireAdmin, async (req, res) => {
  const id = req.params.id;
  if (!UUID_REGEX.test(id)) {
    return res.status(400).json({ error: "ID laporan tidak valid." });
  }
  const resolved = Boolean(req.body?.resolved);
  try {
    const updated = await resolveReport(id, resolved);
    if (!updated) return res.status(404).json({ error: "Laporan tidak ditemukan." });
    return res.json({ report: updated });
  } catch (error) {
    return res.status(500).json({ error: error.message || "Gagal memperbarui laporan." });
  }
});
app.patch("/api/admin/edits/:id", requireAuth, requireAdmin, async (req, res) => {
  const id = req.params.id;
  if (!UUID_REGEX.test(id)) {
    return res.status(400).json({ error: "ID usulan tidak valid." });
  }
  const action = req.body?.action;
  if (action !== "apply" && action !== "reject") {
    return res.status(400).json({ error: "Aksi harus apply atau reject." });
  }
  try {
    const updated = await handleEditSuggestion(id, action);
    if (!updated) return res.status(404).json({ error: "Usulan perubahan tidak ditemukan." });
    return res.json({ editSuggestion: updated });
  } catch (error) {
    return res.status(500).json({ error: error.message || "Gagal memproses usulan perubahan." });
  }
});
var app_default = app;
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  app
});

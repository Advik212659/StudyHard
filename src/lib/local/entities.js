// Entity API backed by localStorage, shaped like the calls the pages already
// make: list({ sort, limit }), filter(query, options), count(query), create,
// bulkCreate, update, delete. Records are scoped to the signed-in student.

import { getSessionId, mutate, nowIso, readDb, uid } from "./storage";
import { matches, sortRows } from "./query";

const COLLECTION_BY_ENTITY = {
  StudyTask: "tasks",
  Note: "notes",
  Flashcard: "flashcards",
  MockTest: "mockTests",
  ChatMessage: "chatMessages",
  StudySession: "studySessions",
  Subscription: "subscriptions",
};

function requireOwner() {
  const id = getSessionId();
  if (!id) {
    const error = new Error("Please sign in to continue.");
    error.status = 401;
    throw error;
  }
  return id;
}

function toPage(rows, options = {}) {
  const opts = typeof options === "string" ? { sort: options } : options || {};
  const limit = Number.isFinite(opts.limit) ? opts.limit : 200;
  const sorted = sortRows(rows, opts.sort);
  return { items: sorted.slice(0, limit), has_more: sorted.length > limit, next_cursor: null };
}

function ownedRows(entityName) {
  const collection = COLLECTION_BY_ENTITY[entityName];
  const owner = getSessionId();
  const rows = readDb()[collection] || [];
  if (!owner) return [];
  return rows.filter((row) => row.created_by_id === owner);
}

function makeEntity(entityName) {
  const collection = COLLECTION_BY_ENTITY[entityName];

  return {
    async list(options = {}) {
      return toPage(ownedRows(entityName), options);
    },

    async filter(query = {}, options = {}) {
      return toPage(ownedRows(entityName).filter((row) => matches(row, query)), options);
    },

    async count(query = {}) {
      return ownedRows(entityName).filter((row) => matches(row, query)).length;
    },

    async get(id) {
      const row = ownedRows(entityName).find((item) => item.id === id);
      if (!row) {
        const error = new Error("Record not found");
        error.status = 404;
        throw error;
      }
      return row;
    },

    async create(data = {}) {
      const owner = requireOwner();
      const row = { id: uid(collection), created_date: nowIso(), updated_date: nowIso(), ...data, created_by_id: owner };
      mutate((db) => {
        db[collection] = [row, ...(db[collection] || [])];
      });
      return row;
    },

    async bulkCreate(items = []) {
      const owner = requireOwner();
      const rows = items.map((data) => ({
        id: uid(collection),
        created_date: nowIso(),
        updated_date: nowIso(),
        ...data,
        created_by_id: owner,
      }));
      mutate((db) => {
        db[collection] = [...rows, ...(db[collection] || [])];
      });
      return rows;
    },

    async update(id, patch = {}) {
      const owner = requireOwner();
      let updated = null;
      mutate((db) => {
        db[collection] = (db[collection] || []).map((row) => {
          if (row.id !== id || row.created_by_id !== owner) return row;
          updated = { ...row, ...patch, id: row.id, created_by_id: owner, updated_date: nowIso() };
          return updated;
        });
      });
      if (!updated) {
        const error = new Error("Record not found");
        error.status = 404;
        throw error;
      }
      return updated;
    },

    async delete(id) {
      const owner = requireOwner();
      mutate((db) => {
        db[collection] = (db[collection] || []).filter((row) => !(row.id === id && row.created_by_id === owner));
      });
      return { success: true };
    },

    async deleteMany(query = {}) {
      const owner = requireOwner();
      let deleted = 0;
      mutate((db) => {
        db[collection] = (db[collection] || []).filter((row) => {
          const hit = row.created_by_id === owner && matches(row, query);
          if (hit) deleted += 1;
          return !hit;
        });
      });
      return { success: true, deleted };
    },
  };
}

export const entityApi = Object.keys(COLLECTION_BY_ENTITY).reduce((api, name) => {
  api[name] = makeEntity(name);
  return api;
}, {});
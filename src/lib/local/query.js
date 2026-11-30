// Tiny in-browser query engine so pages can keep using filter/list/count with
// the same query shape they used before: equality, $in/$nin, $gt/$gte/$lt/$lte,
// $ne, $exists, $regex and $or/$and.

function isOperatorObject(value) {
  return (
    value !== null &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    Object.keys(value).some((key) => key.startsWith("$"))
  );
}

function compareOperator(op, value, target) {
  switch (op) {
    case "$gt":
      return value > target;
    case "$gte":
      return value >= target;
    case "$lt":
      return value < target;
    case "$lte":
      return value <= target;
    case "$ne":
      return value !== target;
    case "$in":
      return Array.isArray(target) && target.includes(value);
    case "$nin":
      return Array.isArray(target) && !target.includes(value);
    case "$exists":
      return target ? value !== undefined : value === undefined;
    case "$regex":
      try {
        return new RegExp(target, "i").test(String(value ?? ""));
      } catch (err) {
        return false;
      }
    default:
      return true;
  }
}

export function matches(row, query = {}) {
  return Object.entries(query || {}).every(([key, condition]) => {
    if (key === "$or") return Array.isArray(condition) && condition.some((part) => matches(row, part));
    if (key === "$and") return Array.isArray(condition) && condition.every((part) => matches(row, part));
    const value = row?.[key];
    if (isOperatorObject(condition)) {
      return Object.entries(condition).every(([op, target]) => compareOperator(op, value, target));
    }
    if (Array.isArray(value)) return value.includes(condition);
    return value === condition;
  });
}

export function sortRows(rows, sort) {
  if (!sort) return [...rows];
  const desc = String(sort).startsWith("-");
  const field = desc ? String(sort).slice(1) : String(sort);
  return [...rows].sort((a, b) => {
    const av = a?.[field];
    const bv = b?.[field];
    if (av === bv) return 0;
    if (av === undefined || av === null) return 1;
    if (bv === undefined || bv === null) return -1;
    const result = av > bv ? 1 : -1;
    return desc ? -result : result;
  });
}
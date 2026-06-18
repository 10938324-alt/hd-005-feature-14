import { INITIAL_TOOLS } from '../constants/toolOptions';

const STORAGE_KEY = 'community-tool-board:v1';
const BORROWER_REPUTATION_KEY = 'community-tool-board:borrower-reputation:v1';

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function normalizeTools(value) {
  return Array.isArray(value) ? value : clone(INITIAL_TOOLS);
}

function normalizeReputationMap(value) {
  return value && typeof value === 'object' ? value : {};
}

export function loadTools() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? normalizeTools(JSON.parse(raw)) : clone(INITIAL_TOOLS);
  } catch {
    return clone(INITIAL_TOOLS);
  }
}

export function saveTools(tools) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizeTools(tools)));
}

export function resetTools() {
  const tools = clone(INITIAL_TOOLS);
  saveTools(tools);
  return tools;
}

export function loadBorrowerReputations() {
  try {
    const raw = localStorage.getItem(BORROWER_REPUTATION_KEY);
    return raw ? normalizeReputationMap(JSON.parse(raw)) : {};
  } catch {
    return {};
  }
}

export function saveBorrowerReputations(reputationMap) {
  localStorage.setItem(
    BORROWER_REPUTATION_KEY,
    JSON.stringify(normalizeReputationMap(reputationMap))
  );
}

export function resetBorrowerReputations() {
  saveBorrowerReputations({});
  return {};
}

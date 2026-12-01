import { occasions, templates } from '../data.js';

const STORAGE_KEY = 'wishora-cards-v1';
const themes = new Set(['rose', 'lavender', 'peach', 'cream', 'blue', 'gold', 'lilac', 'mint', 'festival']);
const fonts = new Set(['serif', 'script', 'sans']);
const alignments = new Set(['left', 'center', 'right']);
const animations = new Set(['confetti', 'hearts', 'stars', 'petals']);
const occasionNames = new Set(occasions.map(({ name }) => name));
const templateIds = new Set(templates.map(({ id }) => id));

export class CardStorageError extends Error {
  constructor(message, options) {
    super(message, options);
    this.name = 'CardStorageError';
  }
}

export function normalizeCardData(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new CardStorageError('Card details are not in a valid format.');
  }

  const recipient = typeof value.recipient === 'string' ? value.recipient.trim() : '';
  const sender = typeof value.sender === 'string' ? value.sender.trim() : '';
  const title = typeof value.title === 'string' ? value.title.trim() : '';
  const message = typeof value.message === 'string' ? value.message.trim() : '';

  if (!recipient || recipient.length > 80) throw new CardStorageError('Add a recipient name of 1–80 characters.');
  if (sender.length > 80) throw new CardStorageError('The sender name must be 80 characters or fewer.');
  if (title.length > 100) throw new CardStorageError('The card title must be 100 characters or fewer.');
  if (!message || message.length > 1200) throw new CardStorageError('Add a message of 1–1,200 characters.');
  if (!occasionNames.has(value.occasion)) throw new CardStorageError('Choose a valid card occasion.');
  if (!templateIds.has(value.template)) throw new CardStorageError('Choose a valid card design.');
  if (!themes.has(value.theme)) throw new CardStorageError('Choose a valid color palette.');
  if (!fonts.has(value.font)) throw new CardStorageError('Choose a valid type style.');

  const fontSize = Number(value.fontSize);
  if (!Number.isInteger(fontSize) || fontSize < 14 || fontSize > 30) {
    throw new CardStorageError('The message size must be between 14 and 30.');
  }
  if (!alignments.has(value.alignment)) throw new CardStorageError('Choose a valid message alignment.');
  if (!animations.has(value.animation)) throw new CardStorageError('Choose a valid opening effect.');

  return {
    recipient,
    sender,
    title,
    message,
    occasion: value.occasion,
    template: value.template,
    theme: value.theme,
    font: value.font,
    fontSize,
    alignment: value.alignment,
    animation: value.animation
  };
}

function createId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

function normalizeStoredCard(value) {
  if (!value || typeof value._id !== 'string' || !value._id) {
    throw new CardStorageError('A saved card is missing its ID.');
  }
  const createdAt = new Date(value.createdAt);
  const updatedAt = new Date(value.updatedAt);
  if (Number.isNaN(createdAt.getTime()) || Number.isNaN(updatedAt.getTime())) {
    throw new CardStorageError('A saved card has an invalid date.');
  }
  return {
    ...normalizeCardData(value),
    _id: value._id,
    createdAt: createdAt.toISOString(),
    updatedAt: updatedAt.toISOString()
  };
}

export function createCardStore(storage) {
  if (!storage || typeof storage.getItem !== 'function' || typeof storage.setItem !== 'function') {
    throw new CardStorageError('Browser storage is not available.');
  }

  function readCards() {
    let raw;
    try {
      raw = storage.getItem(STORAGE_KEY);
    } catch (cause) {
      throw new CardStorageError('Wishora could not access this browser’s saved cards.', { cause });
    }
    if (raw === null) return [];

    try {
      const cards = JSON.parse(raw);
      if (!Array.isArray(cards)) throw new CardStorageError('Saved card data is not a list.');
      return cards.map(normalizeStoredCard);
    } catch (cause) {
      if (cause instanceof CardStorageError) throw cause;
      throw new CardStorageError('Saved card data could not be read. Your browser storage was not changed.', { cause });
    }
  }

  function writeCards(cards) {
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(cards));
    } catch (cause) {
      throw new CardStorageError('Wishora could not save this card. Browser storage may be full or unavailable.', { cause });
    }
  }

  return {
    list({ search = '', occasion = '', sort = 'newest' } = {}) {
      const query = search.trim().toLocaleLowerCase();
      return readCards()
        .filter((card) => !occasion || card.occasion === occasion)
        .filter((card) => !query || [card.recipient, card.title, card.occasion].some((field) => field.toLocaleLowerCase().includes(query)))
        .sort((left, right) => {
          const difference = new Date(left.createdAt) - new Date(right.createdAt);
          return sort === 'oldest' ? difference : -difference;
        });
    },

    get(id) {
      return readCards().find((card) => card._id === id) || null;
    },

    create(value) {
      const cards = readCards();
      const timestamp = new Date().toISOString();
      const card = {
        ...normalizeCardData(value),
        _id: createId(),
        createdAt: timestamp,
        updatedAt: timestamp
      };
      writeCards([...cards, card]);
      return card;
    },

    update(id, value) {
      const cards = readCards();
      const index = cards.findIndex((card) => card._id === id);
      if (index < 0) throw new CardStorageError('That card is no longer saved in this browser.');

      const existing = cards[index];
      const updated = {
        ...normalizeCardData(value),
        _id: id,
        createdAt: existing.createdAt,
        updatedAt: new Date().toISOString()
      };
      cards[index] = updated;
      writeCards(cards);
      return updated;
    },

    remove(id) {
      const cards = readCards();
      const remaining = cards.filter((card) => card._id !== id);
      if (remaining.length === cards.length) throw new CardStorageError('That card is no longer saved in this browser.');
      writeCards(remaining);
    }
  };
}

const browserStorage = {
  getItem(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (cause) {
      throw new CardStorageError('Wishora could not access this browser’s saved cards.', { cause });
    }
  },
  setItem(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (cause) {
      throw new CardStorageError('Wishora could not save this card. Browser storage may be full or unavailable.', { cause });
    }
  }
};

export const cardsStore = createCardStore(browserStorage);

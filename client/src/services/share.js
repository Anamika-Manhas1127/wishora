import { normalizeCardData } from './cardStorage.js';

const SHARE_VERSION = 1;

function encodeBase64Url(value) {
  const bytes = new TextEncoder().encode(value);
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function decodeBase64Url(value) {
  if (!/^[A-Za-z0-9_-]+$/.test(value)) throw new Error('Invalid share data.');
  const base64 = value.replace(/-/g, '+').replace(/_/g, '/');
  const binary = atob(base64 + '='.repeat((4 - base64.length % 4) % 4));
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
}

export function createShareHref(card) {
  if (!card || typeof card._id !== 'string' || !card._id) {
    throw new Error('A valid card ID is required to create a share link.');
  }
  const payload = {
    version: SHARE_VERSION,
    card: {
      ...normalizeCardData(card),
      _id: card._id,
      createdAt: card.createdAt || new Date().toISOString(),
      updatedAt: card.updatedAt || new Date().toISOString()
    }
  };
  return `/card/${encodeURIComponent(card._id)}#${encodeBase64Url(JSON.stringify(payload))}`;
}

export function readSharedCard(id, hash) {
  const encoded = typeof hash === 'string' ? hash.replace(/^#/, '') : '';
  if (!encoded) return null;
  if (encoded.length > 16000) throw new Error('This share link is too large to open.');

  try {
    const payload = JSON.parse(decodeBase64Url(encoded));
    if (payload.version !== SHARE_VERSION || payload.card?._id !== id) {
      throw new Error('Share data does not match this card.');
    }
    const createdAt = new Date(payload.card.createdAt);
    const updatedAt = new Date(payload.card.updatedAt);
    if (Number.isNaN(createdAt.getTime()) || Number.isNaN(updatedAt.getTime())) {
      throw new Error('Share data contains invalid dates.');
    }
    return {
      ...normalizeCardData(payload.card),
      _id: payload.card._id,
      createdAt: createdAt.toISOString(),
      updatedAt: updatedAt.toISOString()
    };
  } catch (cause) {
    throw new Error('This share link is invalid or incomplete.', { cause });
  }
}

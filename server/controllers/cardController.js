import mongoose from 'mongoose';
import Card from '../models/Card.js';

const validId = (id) => mongoose.Types.ObjectId.isValid(id);
const cardFields = ['recipient', 'sender', 'title', 'message', 'occasion', 'template', 'theme', 'font', 'fontSize', 'alignment', 'animation'];
const cardInput = (body) => Object.fromEntries(cardFields.filter((field) => body[field] !== undefined).map((field) => [field, body[field]]));

export async function createCard(req, res, next) {
  try {
    const card = await Card.create({ ...cardInput(req.body), ownerKeyHash: req.ownerKeyHash });
    const { ownerKeyHash, ...safeCard } = card.toObject();
    res.status(201).json(safeCard);
  } catch (error) { next(error); }
}

export async function listCards(req, res, next) {
  try {
    const query = { ownerKeyHash: req.ownerKeyHash };
    if (req.query.occasion) query.occasion = req.query.occasion;
    if (req.query.search) {
      const search = String(req.query.search).trim().slice(0, 100);
      const literalSearch = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      query.$or = ['recipient', 'title', 'occasion'].map((field) => ({ [field]: { $regex: literalSearch, $options: 'i' } }));
    }
    const cards = await Card.find(query).sort({ createdAt: req.query.sort === 'oldest' ? 1 : -1 }).lean();
    res.json(cards);
  } catch (error) { next(error); }
}

export async function getCard(req, res, next) {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid card ID.' });
    const card = await Card.findOne({ _id: req.params.id, ownerKeyHash: req.ownerKeyHash });
    if (!card) return res.status(404).json({ message: 'Card not found.' });
    res.json(card);
  } catch (error) { next(error); }
}

export async function updateCard(req, res, next) {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid card ID.' });
    const card = await Card.findOneAndUpdate({ _id: req.params.id, ownerKeyHash: req.ownerKeyHash }, cardInput(req.body), { new: true, runValidators: true });
    if (!card) return res.status(404).json({ message: 'Card not found.' });
    res.json(card);
  } catch (error) { next(error); }
}

export async function deleteCard(req, res, next) {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid card ID.' });
    const card = await Card.findOneAndDelete({ _id: req.params.id, ownerKeyHash: req.ownerKeyHash });
    if (!card) return res.status(404).json({ message: 'Card not found.' });
    res.status(204).end();
  } catch (error) { next(error); }
}

export async function getPublicCard(req, res, next) {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid card ID.' });
    const card = await Card.findById(req.params.id).select('-ownerKeyHash').lean();
    if (!card) return res.status(404).json({ message: 'Card not found.' });
    res.set('Cache-Control', 'public, max-age=60');
    res.json(card);
  } catch (error) { next(error); }
}

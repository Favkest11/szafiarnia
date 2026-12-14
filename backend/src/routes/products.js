const express = require('express');
const prisma = require('../db');

const router = express.Router();

const CONDITIONS = ['nowy_z_metka', 'nowy_bez_metki', 'bardzo_dobry', 'dobry', 'zadowalajacy'];

const SORTS = {
  newest: { createdAt: 'desc' },
  price_asc: { price: 'asc' },
  price_desc: { price: 'desc' },
};

const MAX_LIMIT = 48;

const listSelect = {
  id: true,
  title: true,
  brand: true,
  size: true,
  condition: true,
  price: true,
  createdAt: true,
  category: { select: { name: true, slug: true } },
  seller: { select: { username: true, city: true } },
  images: { select: { url: true }, orderBy: { position: 'asc' }, take: 1 },
};

const detailSelect = {
  id: true,
  title: true,
  description: true,
  brand: true,
  size: true,
  condition: true,
  price: true,
  status: true,
  createdAt: true,
  category: { select: { name: true, slug: true } },
  seller: { select: { id: true, username: true, city: true, createdAt: true } },
  images: { select: { url: true, position: true }, orderBy: { position: 'asc' } },
};

function toList(value) {
  if (!value) return [];
  return String(value)
    .split(',')
    .map((v) => v.trim())
    .filter(Boolean);
}

function toNumber(value) {
  if (value === undefined || value === '') return undefined;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : NaN;
}

function parseQuery(query) {
  const where = { status: 'active' };
  const errors = [];

  const categories = toList(query.category);
  if (categories.length) where.category = { slug: { in: categories } };

  const sizes = toList(query.size);
  if (sizes.length) where.size = { in: sizes };

  const conditions = toList(query.condition);
  const badCondition = conditions.find((c) => !CONDITIONS.includes(c));
  if (badCondition) errors.push(`Nieznany stan: ${badCondition}`);
  else if (conditions.length) where.condition = { in: conditions };

  const minPrice = toNumber(query.minPrice);
  const maxPrice = toNumber(query.maxPrice);
  if (Number.isNaN(minPrice) || Number.isNaN(maxPrice)) {
    errors.push('Cena musi być liczbą większą lub równą 0');
  } else if (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice) {
    errors.push('minPrice nie może być większa niż maxPrice');
  } else if (minPrice !== undefined || maxPrice !== undefined) {
    where.price = {};
    if (minPrice !== undefined) where.price.gte = minPrice;
    if (maxPrice !== undefined) where.price.lte = maxPrice;
  }

  const q = query.q ? String(query.q).trim() : '';
  if (q) {
    where.OR = ['title', 'description', 'brand'].map((field) => ({
      [field]: { contains: q, mode: 'insensitive' },
    }));
  }

  const sort = query.sort || 'newest';
  if (!SORTS[sort]) errors.push(`Nieznane sortowanie: ${sort}`);

  const page = query.page === undefined ? 1 : Number(query.page);
  const limit = query.limit === undefined ? 12 : Number(query.limit);
  if (!Number.isInteger(page) || page < 1) errors.push('page musi być liczbą całkowitą od 1');
  if (!Number.isInteger(limit) || limit < 1 || limit > MAX_LIMIT) {
    errors.push(`limit musi być liczbą całkowitą od 1 do ${MAX_LIMIT}`);
  }

  return { where, orderBy: [SORTS[sort], { id: 'desc' }], page, limit, errors };
}

function toListItem({ images, price, ...product }) {
  return { ...product, price: Number(price), image: images[0]?.url ?? null };
}

router.get('/', async (req, res, next) => {
  const { where, orderBy, page, limit, errors } = parseQuery(req.query);
  if (errors.length) return res.status(400).json({ error: errors.join('; ') });

  try {
    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
        select: listSelect,
      }),
      prisma.product.count({ where }),
    ]);

    res.json({
      items: products.map(toListItem),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: 'Nieprawidłowe id produktu' });
  }

  try {
    const product = await prisma.product.findFirst({
      where: { id, status: { not: 'removed' } },
      select: detailSelect,
    });
    if (!product) return res.status(404).json({ error: 'Nie znaleziono produktu' });

    res.json({ ...product, price: Number(product.price) });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

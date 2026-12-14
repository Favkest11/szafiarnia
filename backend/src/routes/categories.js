const express = require('express');
const prisma = require('../db');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { id: 'asc' },
      include: {
        _count: { select: { products: { where: { status: 'active' } } } },
      },
    });

    res.json(
      categories.map(({ _count, ...category }) => ({
        ...category,
        productCount: _count.products,
      }))
    );
  } catch (err) {
    next(err);
  }
});

module.exports = router;

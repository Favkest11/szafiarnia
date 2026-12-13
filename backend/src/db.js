// Jedno wspólne połączenie z bazą dla całej aplikacji.
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

module.exports = prisma;

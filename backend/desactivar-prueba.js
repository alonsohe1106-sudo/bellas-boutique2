import { prisma } from "./src/db.js";

const result = await prisma.product.updateMany({
  where: {
    slug: {
      in: ["vestido-elegance", "blusa-satin", "pantalon-palazzo"]
    }
  },
  data: {
    active: false
  }
});

console.log("Productos desactivados:", result.count);

await prisma.$disconnect();

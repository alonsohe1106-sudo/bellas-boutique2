import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const products = [
  {
    name: "Vestido Allegra",
    slug: "vestido-allegra",
    category: "Vestidos",
    description:
      "Un vestido que redefine la elegancia. Su silueta delicada y sus detalles cuidadosamente seleccionados lo convierten en la pieza perfecta para ocasiones especiales.",
    price: 49900,
    badge: "BEST SELLER",
    active: true,
    images: [
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=85",
    ],
    variants: [
      { size: "XS", color: "Negro", stock: 2, sku: "VA-XS-NEG" },
      { size: "S", color: "Negro", stock: 2, sku: "VA-S-NEG" },
      { size: "M", color: "Negro", stock: 2, sku: "VA-M-NEG" },
      { size: "L", color: "Negro", stock: 2, sku: "VA-L-NEG" },
      { size: "XS", color: "Beige", stock: 1, sku: "VA-XS-BEI" },
      { size: "S", color: "Beige", stock: 1, sku: "VA-S-BEI" },
      { size: "M", color: "Beige", stock: 1, sku: "VA-M-BEI" },
      { size: "L", color: "Beige", stock: 1, sku: "VA-L-BEI" },
    ],
  },

  {
    name: "Blusa Éclat",
    slug: "blusa-eclat",
    category: "Blusas",
    description:
      "Una pieza sofisticada con un diseño versátil que eleva cualquier look. Perfecta para combinar con tus prendas favoritas.",
    price: 28900,
    badge: "NUEVO",
    active: true,
    images: [
      "https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1598554747436-c9293d6f8e4a?auto=format&fit=crop&w=1000&q=85",
    ],
    variants: [
      { size: "S", color: "Blanco", stock: 2, sku: "BE-S-BLA" },
      { size: "M", color: "Blanco", stock: 2, sku: "BE-M-BLA" },
      { size: "L", color: "Blanco", stock: 2, sku: "BE-L-BLA" },
      { size: "XL", color: "Blanco", stock: 2, sku: "BE-XL-BLA" },
      { size: "S", color: "Champagne", stock: 2, sku: "BE-S-CHA" },
      { size: "M", color: "Champagne", stock: 2, sku: "BE-M-CHA" },
      { size: "L", color: "Champagne", stock: 2, sku: "BE-L-CHA" },
      { size: "XL", color: "Champagne", stock: 1, sku: "BE-XL-CHA" },
    ],
  },

  {
    name: "Conjunto Riviera",
    slug: "conjunto-riviera",
    category: "Conjuntos",
    description:
      "La armonía perfecta entre comodidad y estilo. Un conjunto pensado para mujeres que buscan una elegancia natural.",
    price: 56900,
    badge: "EXCLUSIVO",
    active: true,
    images: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=85",
    ],
    variants: [
      { size: "S", color: "Beige", stock: 2, sku: "CR-S-BEI" },
      { size: "M", color: "Beige", stock: 2, sku: "CR-M-BEI" },
      { size: "L", color: "Beige", stock: 2, sku: "CR-L-BEI" },
      { size: "S", color: "Negro", stock: 1, sku: "CR-S-NEG" },
      { size: "M", color: "Negro", stock: 1, sku: "CR-M-NEG" },
      { size: "L", color: "Negro", stock: 0, sku: "CR-L-NEG" },
    ],
  },

  {
    name: "Bolso Signature",
    slug: "bolso-signature",
    category: "Accesorios",
    description:
      "El complemento ideal para una imagen refinada. Un accesorio atemporal que combina funcionalidad con diseño.",
    price: 42900,
    badge: null,
    active: true,
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=85",
    ],
    variants: [
      { size: "Única", color: "Beige", stock: 5, sku: "BSI-U-BEI" },
      { size: "Única", color: "Negro", stock: 5, sku: "BSI-U-NEG" },
    ],
  },

  {
    name: "Aretes Lumière",
    slug: "aretes-lumiere",
    category: "Accesorios",
    description:
      "Detalles que marcan la diferencia. Estos aretes aportan un toque luminoso y elegante a cualquier ocasión.",
    price: 19900,
    badge: "NUEVO",
    active: true,
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1000&q=85",
    ],
    variants: [
      { size: "Única", color: "Dorado", stock: 20, sku: "AL-U-DOR" },
    ],
  },

  {
    name: "Vestido Celeste",
    slug: "vestido-celeste",
    category: "Vestidos",
    description:
      "Una silueta femenina y delicada para acompañarte en los momentos más especiales.",
    price: 45900,
    badge: null,
    active: true,
    images: [
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=85",
    ],
    variants: [
      { size: "XS", color: "Celeste", stock: 1, sku: "VC-XS-CEL" },
      { size: "S", color: "Celeste", stock: 2, sku: "VC-S-CEL" },
      { size: "M", color: "Celeste", stock: 2, sku: "VC-M-CEL" },
      { size: "L", color: "Celeste", stock: 1, sku: "VC-L-CEL" },
      { size: "XS", color: "Blanco", stock: 1, sku: "VC-XS-BLA" },
      { size: "S", color: "Blanco", stock: 1, sku: "VC-S-BLA" },
      { size: "M", color: "Blanco", stock: 0, sku: "VC-M-BLA" },
      { size: "L", color: "Blanco", stock: 1, sku: "VC-L-BLA" },
    ],
  },

  {
    name: "Blusa Charlotte",
    slug: "blusa-charlotte",
    category: "Blusas",
    description:
      "Una blusa elegante y fácil de combinar. Diseñada para crear looks sofisticados todos los días.",
    price: 32900,
    badge: null,
    active: true,
    images: [
      "https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1598554747436-c9293d6f8e4a?auto=format&fit=crop&w=1000&q=85",
    ],
    variants: [
      { size: "S", color: "Blanco", stock: 2, sku: "BC-S-BLA" },
      { size: "M", color: "Blanco", stock: 2, sku: "BC-M-BLA" },
      { size: "L", color: "Blanco", stock: 2, sku: "BC-L-BLA" },
      { size: "XL", color: "Blanco", stock: 2, sku: "BC-XL-BLA" },
      { size: "S", color: "Negro", stock: 2, sku: "BC-S-NEG" },
      { size: "M", color: "Negro", stock: 1, sku: "BC-M-NEG" },
      { size: "L", color: "Negro", stock: 2, sku: "BC-L-NEG" },
      { size: "XL", color: "Negro", stock: 1, sku: "BC-XL-NEG" },
    ],
  },

  {
    name: "Conjunto Amélie",
    slug: "conjunto-amelie",
    category: "Conjuntos",
    description:
      "Una propuesta moderna, femenina y sofisticada. Un conjunto ideal para crear una imagen inolvidable.",
    price: 59900,
    badge: "LIMITED",
    active: true,
    images: [
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1000&q=85",
    ],
    variants: [
      { size: "S", color: "Champagne", stock: 1, sku: "CA-S-CHA" },
      { size: "M", color: "Champagne", stock: 1, sku: "CA-M-CHA" },
      { size: "L", color: "Champagne", stock: 1, sku: "CA-L-CHA" },
      { size: "S", color: "Negro", stock: 1, sku: "CA-S-NEG" },
      { size: "M", color: "Negro", stock: 1, sku: "CA-M-NEG" },
      { size: "L", color: "Negro", stock: 1, sku: "CA-L-NEG" },
    ],
  },
];

async function main() {
  for (const product of products) {
    const { variants, images, ...productData } = product;

    await prisma.product.upsert({
      where: { slug: product.slug },

      update: {
        ...productData,
        images: {
          deleteMany: {},
          create: images.map((url, index) => ({
            url,
            alt: product.name,
            sortOrder: index,
          })),
        },
        variants: {
          deleteMany: {},
          create: variants,
        },
      },

      create: {
        ...productData,
        images: {
          create: images.map((url, index) => ({
            url,
            alt: product.name,
            sortOrder: index,
          })),
        },
        variants: {
          create: variants,
        },
      },
    });
  }

  console.log("✅ Los 8 productos de Bellas Boutique fueron sincronizados.");
}

main()
  .catch((error) => {
    console.error("❌ Error al ejecutar seed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
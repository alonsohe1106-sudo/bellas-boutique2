import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const catalog = [
  {
    name: 'Vestido Allegra',
    slug: 'vestido-allegra',
    category: 'Vestidos',
    price: 49900,
    badge: 'BEST SELLER',
    active: true,
    description: 'Un vestido que redefine la elegancia. Su silueta delicada y sus detalles cuidadosamente seleccionados lo convierten en la pieza perfecta para ocasiones especiales.',
    images: [
      'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=85',
    ],
    variants: [
      ['XS', 'Negro', 2], ['S', 'Negro', 2], ['M', 'Negro', 2], ['L', 'Negro', 1],
      ['XS', 'Beige', 1], ['S', 'Beige', 2], ['M', 'Beige', 1], ['L', 'Beige', 1],
    ],
  },
  {
    name: 'Blusa Éclat',
    slug: 'blusa-eclat',
    category: 'Blusas',
    price: 28900,
    badge: 'NUEVO',
    active: true,
    description: 'Una pieza sofisticada con un diseño versátil que eleva cualquier look. Perfecta para combinar con tus prendas favoritas.',
    images: [
      'https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1598554747436-c9293d6f8e4a?auto=format&fit=crop&w=1000&q=85',
    ],
    variants: [
      ['S', 'Blanco', 2], ['M', 'Blanco', 2], ['L', 'Blanco', 2], ['XL', 'Blanco', 1],
      ['S', 'Champagne', 2], ['M', 'Champagne', 2], ['L', 'Champagne', 2], ['XL', 'Champagne', 2],
    ],
  },
  {
    name: 'Conjunto Riviera',
    slug: 'conjunto-riviera',
    category: 'Conjuntos',
    price: 56900,
    badge: 'EXCLUSIVO',
    active: true,
    description: 'La armonía perfecta entre comodidad y estilo. Un conjunto pensado para mujeres que buscan una elegancia natural.',
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=85',
    ],
    variants: [
      ['S', 'Beige', 2], ['M', 'Beige', 2], ['L', 'Beige', 1],
      ['S', 'Negro', 1], ['M', 'Negro', 1], ['L', 'Negro', 1],
    ],
  },
  {
    name: 'Bolso Signature',
    slug: 'bolso-signature',
    category: 'Accesorios',
    price: 42900,
    badge: '',
    active: true,
    description: 'El complemento ideal para una imagen refinada. Un accesorio atemporal que combina funcionalidad con diseño.',
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=85',
    ],
    variants: [
      ['Única', 'Beige', 5],
      ['Única', 'Negro', 5],
    ],
  },
  {
    name: 'Aretes Lumière',
    slug: 'aretes-lumiere',
    category: 'Accesorios',
    price: 19900,
    badge: 'NUEVO',
    active: true,
    description: 'Detalles que marcan la diferencia. Estos aretes aportan un toque luminoso y elegante a cualquier ocasión.',
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1000&q=85',
    ],
    variants: [
      ['Única', 'Dorado', 20],
    ],
  },
  {
    name: 'Vestido Celeste',
    slug: 'vestido-celeste',
    category: 'Vestidos',
    price: 45900,
    badge: '',
    active: true,
    description: 'Una silueta femenina y delicada para acompañarte en los momentos más especiales.',
    images: [
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=85',
    ],
    variants: [
      ['XS', 'Celeste', 2], ['S', 'Celeste', 1], ['M', 'Celeste', 1], ['L', 'Celeste', 1],
      ['XS', 'Blanco', 1], ['S', 'Blanco', 1], ['M', 'Blanco', 1], ['L', 'Blanco', 1],
    ],
  },
  {
    name: 'Blusa Charlotte',
    slug: 'blusa-charlotte',
    category: 'Blusas',
    price: 32900,
    badge: '',
    active: true,
    description: 'Una blusa elegante y fácil de combinar. Diseñada para crear looks sofisticados todos los días.',
    images: [
      'https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1598554747436-c9293d6f8e4a?auto=format&fit=crop&w=1000&q=85',
    ],
    variants: [
      ['S', 'Blanco', 2], ['M', 'Blanco', 2], ['L', 'Blanco', 2], ['XL', 'Blanco', 1],
      ['S', 'Negro', 2], ['M', 'Negro', 2], ['L', 'Negro', 2], ['XL', 'Negro', 1],
    ],
  },
  {
    name: 'Conjunto Amélie',
    slug: 'conjunto-amelie',
    category: 'Conjuntos',
    price: 59900,
    badge: 'LIMITED',
    active: true,
    description: 'Una propuesta moderna, femenina y sofisticada. Un conjunto ideal para crear una imagen inolvidable.',
    images: [
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1000&q=85',
    ],
    variants: [
      ['S', 'Champagne', 1], ['M', 'Champagne', 1], ['L', 'Champagne', 1],
      ['S', 'Negro', 1], ['M', 'Negro', 1], ['L', 'Negro', 1],
    ],
  },
]

async function main() {
  for (const item of catalog) {
    const { images, variants, ...productData } = item

    const product = await prisma.product.upsert({
      where: { slug: productData.slug },
      create: productData,
      update: productData,
    })

    // Actualizar imágenes del producto
    await prisma.productImage.deleteMany({
      where: { productId: product.id },
    })

    await prisma.productImage.createMany({
      data: images.map((url, sortOrder) => ({
        url,
        alt: `${product.name} - imagen ${sortOrder + 1}`,
        sortOrder,
        productId: product.id,
      })),
    })

    // Crear variantes que no existan.
    // El stock existente se conserva.
    for (const [size, color, stock] of variants) {
      await prisma.productVariant.upsert({
        where: {
          productId_size_color: {
            productId: product.id,
            size,
            color,
          },
        },
        create: {
          productId: product.id,
          size,
          color,
          stock,
          sku: `${productData.slug}-${size.toLowerCase()}-${color.toLowerCase()}`.replaceAll(' ', '-'),
        },
        update: {},
      })
    }

    console.log(`✓ ${product.name}`)
  }

  console.log('\nCatálogo de 8 productos cargado correctamente.')
  console.log('El stock de las variantes existentes se conservó.')
}

main()
  .catch((error) => {
    console.error('Error al cargar el catálogo:', error)
    process.exitCode = 1
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
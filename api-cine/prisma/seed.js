import prisma from "../src/lib/prisma.js";

async function main() {
  const director = await prisma.director.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1, nombre: "Christopher Nolan" },
  });

  const cine = await prisma.cine.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1, nombre: "Cinesa Diagonal" },
  });

  await prisma.pelicula.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      titulo: "Origen (Inception)",
      categoria: "Ciencia ficción",
      directorId: director.id,
      cines: { connect: [{ id: cine.id }] },
    },
  });

  console.log("Semilla ejecutada correctamente");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
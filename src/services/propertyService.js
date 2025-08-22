import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const getAllProperties = async ({ location, pricePerNight } = {}) => {
  const where = {};
  if (location) {
    where.location = { equals: location };
  }
  if (pricePerNight !== undefined) {
    const parsed = Number(pricePerNight);
    if (!Number.isNaN(parsed)) {
      where.pricePerNight = parsed;
    }
  }

  return prisma.property.findMany({
    where,
    select: {
      id: true,
      title: true,
      description: true,
      location: true,
      pricePerNight: true,
      bedroomCount: true,
      bathRoomCount: true,
      maxGuestCount: true,
      rating: true,
      hostId: true,
    },
  });
};

export const getPropertyById = async (id) => {
  return prisma.property.findUnique({
    where: { id },
    select: {
      id: true,
      title: true,
      description: true,
      location: true,
      pricePerNight: true,
      bedroomCount: true,
      bathRoomCount: true,
      maxGuestCount: true,
      rating: true,
      hostId: true,
    },
  });
};

export const createProperty = async (data) => {
  return prisma.property.create({ data });
};

export const updateProperty = async (id, data) => {
  return prisma.property.update({ where: { id }, data });
};

export const deleteProperty = async (id) => {
  return prisma.property.delete({ where: { id } });
};

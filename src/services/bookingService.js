import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const getAllBookings = async ({ userId } = {}) => {
  const where = {};
  if (userId) where.userId = userId;

  return prisma.booking.findMany({
    where,
    select: {
      id: true,
      userId: true,
      propertyId: true,
      checkinDate: true,
      checkoutDate: true,
      numberOfGuests: true,
      totalPrice: true,
      bookingStatus: true,
    },
  });
};

export const getBookingById = async (id) => {
  if (!id || typeof id !== "string") {
    throw new Error("Booking ID must be a non-empty string");
  }

  return prisma.booking.findUnique({
    where: { id },
    select: {
      id: true,
      userId: true,
      propertyId: true,
      checkinDate: true,
      checkoutDate: true,
      numberOfGuests: true,
      totalPrice: true,
      bookingStatus: true,
    },
  });
};

export const createBooking = async (data) => {
  return prisma.booking.create({ data });
};

export const updateBooking = async (id, data) => {
  return prisma.booking.update({ where: { id }, data });
};

export const deleteBooking = async (id) => {
  return prisma.booking.delete({ where: { id } });
};

import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const getAllReviews = async () => {
  return prisma.review.findMany({
    select: {
      id: true,
      userId: true,
      propertyId: true,
      rating: true,
      comment: true,
    },
  });
};

export const getReviewById = async (userId) => {
  if (!userId || typeof userId !== "string") {
    throw new Error("User ID must be a non-empty string");
  }
  return prisma.review.findUnique({
    where: { id: userId },
    select: {
      id: true,
      userId: true,
      propertyId: true,
      rating: true,
      comment: true,
    },
  });
};

export const createReview = async (data) => {
  const { userId, propertyId, comment, rating } = data;

  if (rating === undefined || typeof rating !== "number") {
    throw new Error("Rating is required and must be a number");
  }

  return prisma.review.create({
    data: {
      userId,
      propertyId,
      comment,
      rating,
    },
  });
};

export const updateReview = async (id, data) => {
  return prisma.review.update({ where: { id }, data });
};

export const deleteReview = async (id) => {
  return prisma.review.delete({ where: { id } });
};

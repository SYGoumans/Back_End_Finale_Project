import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const getAllUsers = async ({ username } = {}) => {
  if (username) {
    const user = await prisma.user.findMany({
      where: { username: { equals: username } },
      select: {
        id: true,
        username: true,
        name: true,
        email: true,
        phoneNumber: true,
        pictureUrl: true,
      },
    });
    return user;
  }

  return prisma.user.findMany({
    select: {
      id: true,
      username: true,
      name: true,
      email: true,
      phoneNumber: true,
      pictureUrl: true,
    },
  });
};

export const getUserById = async (userId) => {
  if (!userId || typeof userId !== "string") {
    throw new Error("User ID must be a non-empty string");
  }

  return prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      username: true,
      name: true,
      email: true,
      phoneNumber: true,
      pictureUrl: true,
    },
  });
};

export const getUserByUsername = async (username) => {
  return prisma.user.findUnique({
    where: { username },
    select: {
      id: true,
      username: true,
      password: true,
      name: true,
      email: true,
      phoneNumber: true,
    },
  });
};

export const updateUser = async (id, userData) => {
  return prisma.user.update({
    where: { id },
    data: userData,
  });
};

export const deleteUser = async (id) => {
  return prisma.user.delete({
    where: { id },
  });
};

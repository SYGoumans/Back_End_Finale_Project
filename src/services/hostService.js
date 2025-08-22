import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const getAllHosts = async ({ name } = {}) => {
  if (name) {
    return prisma.host.findMany({
      where: { name: { contains: name } },
      select: {
        id: true,
        username: true,
        name: true,
        email: true,
        phoneNumber: true,
        pictureUrl: true,
        aboutMe: true,
      },
    });
  }

  return prisma.host.findMany({
    select: {
      id: true,
      username: true,
      name: true,
      email: true,
      phoneNumber: true,
      pictureUrl: true,
      aboutMe: true,
    },
  });
};

export const getHostById = async (id) => {
  return prisma.host.findUnique({
    where: { id },
    select: {
      id: true,
      username: true,
      name: true,
      email: true,
      phoneNumber: true,
      pictureUrl: true,
      aboutMe: true,
    },
  });
};

export const getHostByUsername = async (username) => {
  return prisma.host.findUnique({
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

export const updateHost = async (id, data) => {
  return prisma.host.update({ where: { id }, data });
};

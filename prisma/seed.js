import { PrismaClient } from "@prisma/client";
import fs from "fs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding gestart...");

  // JSON Data inlezen
  const users = JSON.parse(
    fs.readFileSync("./src/data/users.json", "utf-8")
  ).users;
  const hosts = JSON.parse(
    fs.readFileSync("./src/data/hosts.json", "utf-8")
  ).hosts;
  const properties = JSON.parse(
    fs.readFileSync("./src/data/properties.json", "utf-8")
  ).properties;
  const bookings = JSON.parse(
    fs.readFileSync("./src/data/bookings.json", "utf-8")
  ).bookings;
  const reviews = JSON.parse(
    fs.readFileSync("./src/data/reviews.json", "utf-8")
  ).reviews;

  await prisma.review.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.property.deleteMany();
  await prisma.user.deleteMany();
  await prisma.host.deleteMany();

  // 1. Users
  for (const user of users) {
    await prisma.user.create({
      data: {
        id: user.id,
        username: user.username,
        password: user.password,
        name: user.name,
        email: user.email,
        phoneNumber: user.phoneNumber || null,
        pictureUrl: user.pictureUrl || null,
      },
    });
  }
  console.log(`✅ ${users.length} users toegevoegd`);

  // 2. Hosts
  for (const host of hosts) {
    await prisma.host.create({
      data: {
        id: host.id,
        username: host.username,
        password: host.password,
        name: host.name,
        email: host.email,
        phoneNumber: host.phoneNumber,
        pictureUrl: host.pictureUrl || null,
        aboutMe: host.aboutMe,
        createdAt: host.createdAt ? new Date(host.createdAt) : undefined,
      },
    });
  }
  console.log(`✅ ${hosts.length} hosts toegevoegd`);

  // 3. Properties
  for (const property of properties) {
    await prisma.property.create({
      data: {
        id: property.id,
        title: property.title,
        description: property.description,
        location: property.location,
        pricePerNight: property.pricePerNight,
        bedroomCount: property.bedroomCount,
        bathRoomCount: property.bathRoomCount,
        maxGuestCount: property.maxGuestCount,
        rating: property.rating,
        host: { connect: { id: property.hostId } },
      },
    });
  }
  console.log(`✅ ${properties.length} properties toegevoegd`);

  // 4. Bookings
  for (const booking of bookings) {
    const userExists = await prisma.user.findUnique({
      where: { id: booking.userId },
    });
    const propertyExists = await prisma.property.findUnique({
      where: { id: booking.propertyId },
    });

    if (userExists && propertyExists) {
      await prisma.booking.create({
        data: {
          id: booking.id,
          checkinDate: new Date(booking.checkinDate),
          checkoutDate: new Date(booking.checkoutDate),
          numberOfGuests: booking.numberOfGuests,
          totalPrice: booking.totalPrice,
          bookingStatus: booking.bookingStatus,
          user: { connect: { id: booking.userId } },
          property: { connect: { id: booking.propertyId } },
        },
      });
    } else {
      console.warn(`⏩ Booking overgeslagen: ${booking.id}`);
    }
  }
  console.log(`✅ ${bookings.length} bookings geprobeerd toe te voegen`);

  // 5. Reviews
  for (const review of reviews) {
    const userExists = await prisma.user.findUnique({
      where: { id: review.userId },
    });
    const propertyExists = await prisma.property.findUnique({
      where: { id: review.propertyId },
    });

    if (userExists && propertyExists) {
      await prisma.review.create({
        data: {
          id: review.id,
          rating: review.rating,
          comment: review.comment,
          user: { connect: { id: review.userId } },
          property: { connect: { id: review.propertyId } },
        },
      });
    } else {
      console.warn(`⏩ Review overgeslagen: ${review.id}`);
    }
  }
  console.log(`✅ ${reviews.length} reviews geprobeerd toe te voegen`);

  console.log("🎉 Seeding succesvol afgerond!");
}

main()
  .catch((e) => {
    console.error("❌ Fout bij seeden:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

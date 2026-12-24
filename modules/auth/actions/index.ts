"use server";

import { auth } from "@/auth";

import { db } from "@/lib/db";

export const connectGitHub = async () => {
  const session = await auth();

  if (!session?.user?.id) {
    throw new Error("Please login first");
  }

  // Already connected ?
  const account = await db.account.findFirst({
    where: {
      userId: session.user.id,
      provider: "github",
    },
  });

  if (account?.accessToken) {
    return { connected: true };
  }

  // Initiate GitHub OAuth
  await signIn("github", {
    redirectTo: "/dashboard",
  });
};

export const getGitHubAccount = async (userId: string) => {
  try {
    return await db.account.findFirst({
      where: {
        userId,
        provider: "github",
      },
    });
  } catch (error) {
    console.error("GitHub account error:", error);
    return null;
  }
};

export const getUserById = async (id: string) => {
  try {
    const user = await db.user.findUnique({
      where: { id },
      include: {
        accounts: true,
      },
    });

    return user;
  } catch (error) {
    console.log(error);
    return null;
  }
};

export const getAccountByUserId = async (userId: string) => {
  try {
    const account = await db.account.findFirst({
      where: {
        userId,
      },
    });

    return account;
  } catch (error) {
    console.log(error);
    return null;
  }
};

export const currentUser = async () => {
  const user = await auth();
  return user?.user;
};

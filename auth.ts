// import NextAuth from "next-auth";
// import Google from "next-auth/providers/google";

// export const { handlers, signIn, signOut, auth } = NextAuth({
//   providers: [Google],
// });

import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

import { client } from "./sanity/lib/client";
import { writeClient } from "./lib/write-client";
import { USER_QUERY_BY_EMAIL } from "./sanity/lib/queries/userQueries";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [Google],

  callbacks: {
    async signIn({ user }) {
      if (!user.email) return false;

      const existingUser = await client.fetch(USER_QUERY_BY_EMAIL, {
        email: user.email,
      });

      if (!existingUser) {
        await writeClient.create({
          _type: "user",

          name: user.name,

          email: user.email,

          image: user.image,

          provider: "google",

          providerId: user.id,

          role: "customer",

          createdAt: new Date().toISOString(),

          lastLogin: new Date().toISOString(),
        });
      } else {
        await writeClient
          .patch(existingUser._id)
          .set({
            name: user.name,
            image: user.image,
            lastLogin: new Date().toISOString(),
          })
          .commit();
      }

      return true;
    },

    async jwt({ token, account, profile }) {
      if (account && profile?.email) {
        const hubUser = await client.fetch(USER_QUERY_BY_EMAIL, {
          email: profile.email,
        });

        if (hubUser) {
          token.id = hubUser._id;
          token.role = hubUser.role;
        }
      }

      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
      }

      return session;
    },
  },
});

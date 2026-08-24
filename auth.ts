// // import NextAuth from "next-auth";
// // import Google from "next-auth/providers/google";

// // export const { handlers, signIn, signOut, auth } = NextAuth({
// //   providers: [Google],
// // });

// import NextAuth from "next-auth";
// import Google from "next-auth/providers/google";

// import { client } from "./sanity/lib/client";
// import { writeClient } from "./lib/write-client";
// import { USER_QUERY_BY_EMAIL } from "./sanity/lib/queries/userQueries";

// // export const { handlers, signIn, signOut, auth } = NextAuth({
// //   providers: [Google],

// //   callbacks: {
// //     async signIn({ user }) {
// //       if (!user.email) return false;

// //       const existingUser = await client.fetch(USER_QUERY_BY_EMAIL, {
// //         email: user.email,
// //       });

// //       if (!existingUser) {
// //         await writeClient.create({
// //           _type: "user",

// //           name: user.name,

// //           email: user.email,

// //           image: user.image,

// //           provider: "google",

// //           providerId: user.id,

// //           role: "customer",

// //           createdAt: new Date().toISOString(),

// //           lastLogin: new Date().toISOString(),
// //         });
// //       } else {
// //         await writeClient
// //           .patch(existingUser._id)
// //           .set({
// //             name: user.name,
// //             image: user.image,
// //             lastLogin: new Date().toISOString(),
// //           })
// //           .commit();
// //       }

// //       return true;
// //     },

// //     async jwt({ token, account, profile }) {
// //       if (account && profile?.email) {
// //         const hubUser = await client.fetch(USER_QUERY_BY_EMAIL, {
// //           email: profile.email,
// //         });

// //         if (hubUser) {
// //           token.id = hubUser._id;
// //           token.role = hubUser.role;
// //         }
// //       }

// //       return token;
// //     },

// //     async session({ session, token }) {
// //       if (session.user) {
// //         session.user.id = token.id as string;
// //         session.user.role = token.role as string;
// //       }

// //       return session;
// //     },
// //   },
// // });

// // auth.ts

// // export const { handlers, signIn, signOut, auth } = NextAuth({
// //   providers: [Google],

// //   pages: {
// //     signIn: "/signin",
// //   },

// //   callbacks: {
// //     async signIn({ user: { id, name, email, image } }) {
// //       if (!email) {
// //         return false;
// //       }

// //       const existingUser = await client
// //         .withConfig({ useCdn: false })
// //         .fetch(USER_QUERY_BY_EMAIL, {
// //           email,
// //         });

// //       if (!existingUser) {
// //         await writeClient.withConfig({ useCdn: false }).create({
// //           _type: "user",
// //           name: name ?? "",
// //           email,
// //           image: image ?? "",
// //           provider: "google",
// //           providerId: id,
// //           role: "customer",
// //           createdAt: new Date().toISOString(),
// //           lastLogin: new Date().toISOString(),
// //         });
// //       } else {
// //         await writeClient
// //           .withConfig({ useCdn: false })
// //           .patch(existingUser._id)
// //           .set({
// //             lastLogin: new Date().toISOString(),
// //             image: image ?? existingUser.image,
// //             name: name ?? existingUser.name,
// //           })
// //           .commit();
// //       }

// //       return true;
// //     },

// //     async jwt({ token, account, profile }) {
// //       if (account && profile?.email) {
// //         const sanityUser = await client
// //           .withConfig({ useCdn: false })
// //           .fetch(USER_QUERY_BY_EMAIL, {
// //             email: profile.email,
// //           });

// //         token.id = sanityUser?._id;
// //       }

// //       return token;
// //     },

// //     async session({ session, token }) {
// //       if (session.user) {
// //         session.user.id = token.id as string;
// //       }

// //       return session;
// //     },
// //   },
// // });

// const ADMIN_EMAILS = [.....];

// function isAdminEmail(email?: string | null) {
//   if (!email) return false;

//   return ADMIN_EMAILS.includes(email.toLowerCase());
// }

// export const { handlers, signIn, signOut, auth } = NextAuth({
//   providers: [Google],

//   callbacks: {
//     async signIn({ user }) {
//       if (!user.email) {
//         return false;
//       }

//       const email = user.email.toLowerCase();

//       const existingUser = await client
//         .withConfig({ useCdn: false })
//         .fetch(USER_QUERY_BY_EMAIL, {
//           email,
//         });

//       const role = isAdminEmail(email) ? "admin" : "customer";

//       if (!existingUser) {
//         await writeClient.withConfig({ useCdn: false }).create({
//           _type: "user",

//           name: user.name ?? "User",
//           email,
//           image: user.image ?? undefined,

//           provider: "google",
//           providerId: user.id,

//           role,

//           createdAt: new Date().toISOString(),
//           lastLogin: new Date().toISOString(),
//         });
//       } else {
//         await writeClient
//           .withConfig({ useCdn: false })
//           .patch(existingUser._id)
//           .set({
//             lastLogin: new Date().toISOString(),
//             image: user.image ?? existingUser.image,
//             name: user.name ?? existingUser.name,

//             ...(isAdminEmail(email) && {
//               role: "admin",
//             }),
//           })
//           .commit();
//       }

//       return true;
//     },

//     async jwt({ token, account, profile }) {
//       if (account && profile?.email) {
//         const email = profile.email.toLowerCase();

//         const sanityUser = await client
//           .withConfig({ useCdn: false })
//           .fetch(USER_QUERY_BY_EMAIL, {
//             email,
//           });

//         if (sanityUser) {
//           token.id = sanityUser._id;

//           token.role = isAdminEmail(email) ? "admin" : sanityUser.role;
//         }
//       }

//       return token;
//     },

//     async session({ session, token }) {
//       if (session.user) {
//         session.user.id = token.id as string;
//         session.user.role = token.role as string;
//       }

//       return session;
//     },
//   },
// });

// auth.ts

import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

import { client } from "./sanity/lib/client";
import { writeClient } from "./lib/write-client";
import { USER_QUERY_BY_EMAIL } from "./sanity/lib/queries/userQueries";

const ADMIN_EMAILS = [
  "ekontoh07@gmail.com",
  "ekontoh7@gmail.com",
  "adwoaayebea91@gmail.com",
];

function isAdminEmail(email?: string | null) {
  if (!email) return false;

  return ADMIN_EMAILS.includes(email.toLowerCase());
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [Google],

  pages: {
    signIn: "/signin",
  },

  callbacks: {
    async signIn({ user }) {
      if (!user.email) {
        return false;
      }

      const email = user.email.toLowerCase();

      const existingUser = await client
        .withConfig({
          useCdn: false,
        })
        .fetch(USER_QUERY_BY_EMAIL, {
          email,
        });

      const role = isAdminEmail(email) ? "admin" : "customer";

      if (!existingUser) {
        await writeClient
          .withConfig({
            useCdn: false,
          })
          .create({
            _type: "user",

            name: user.name ?? "User",

            email,

            image: user.image ?? undefined,

            provider: "google",

            providerId: user.id,

            role,

            createdAt: new Date().toISOString(),

            lastLogin: new Date().toISOString(),
          });
      } else {
        await writeClient
          .withConfig({
            useCdn: false,
          })
          .patch(existingUser._id)
          .set({
            name: user.name ?? existingUser.name,

            image: user.image ?? existingUser.image,

            lastLogin: new Date().toISOString(),

            ...(isAdminEmail(email)
              ? {
                  role: "admin",
                }
              : {}),
          })
          .commit();
      }

      return true;
    },

    async jwt({ token, account, profile }) {
      if (account && profile?.email) {
        const email = profile.email.toLowerCase();

        const sanityUser = await client
          .withConfig({
            useCdn: false,
          })
          .fetch(USER_QUERY_BY_EMAIL, {
            email,
          });

        if (sanityUser) {
          token.id = sanityUser._id;

          token.role = isAdminEmail(email) ? "admin" : sanityUser.role;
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

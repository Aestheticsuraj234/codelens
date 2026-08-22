import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { mongoClient, mongoDb } from "./db";
import { nextCookies } from "better-auth/next-js";



export const auth = betterAuth({
    database: mongodbAdapter(mongoDb , {
        client: mongoClient,
        transaction: false,
    }),
    socialProviders:{
        github:{
            clientId: process.env.GITHUB_CLIENT_ID!,
            clientSecret: process.env.GITHUB_CLIENT_SECRET,
            scope:['user:email' , "repo"],
        }
    },
    plugins:[nextCookies()]
});
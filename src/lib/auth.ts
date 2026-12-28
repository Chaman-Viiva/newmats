import "server-only";
import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "node:crypto";
import { prisma } from "@/lib/prisma";

export const adminCookieName = "motora_admin_session";
export const adminCookieMaxAge = 60 * 60 * 24 * 7;

function secret(){const value=process.env.AUTH_SECRET;if(!value||value.length<32)throw new Error("AUTH_SECRET must be set to a random value of at least 32 characters.");return value;}
export function makeToken(adminId:string){const payload=Buffer.from(JSON.stringify({sub:adminId,exp:Math.floor(Date.now()/1000)+adminCookieMaxAge})).toString("base64url");const signature=createHmac("sha256",secret()).update(payload).digest("base64url");return payload+"."+signature;}
function readToken(token:string){const [payload,signature]=token.split(".");if(!payload||!signature)return null;const expected=createHmac("sha256",secret()).update(payload).digest();let received:Buffer;try{received=Buffer.from(signature,"base64url");}catch{return null;}if(received.length!==expected.length||!timingSafeEqual(received,expected))return null;try{const data=JSON.parse(Buffer.from(payload,"base64url").toString("utf8"));if(!data.sub||!data.exp||data.exp<Math.floor(Date.now()/1000))return null;return String(data.sub);}catch{return null;}}
export async function currentAdmin(){try{const jar=await cookies();const token=jar.get(adminCookieName)?.value;if(!token)return null;const id=readToken(token);if(!id)return null;return await prisma.adminUser.findFirst({where:{id,active:true},select:{id:true,name:true,email:true,role:true,active:true}});}catch{return null;}}

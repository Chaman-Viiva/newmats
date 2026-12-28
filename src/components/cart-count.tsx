"use client";
import {useCart} from "@/components/cart-context";
export function CartCount(){const{count}=useCart();return <small>Bag <b>{count}</b></small>}

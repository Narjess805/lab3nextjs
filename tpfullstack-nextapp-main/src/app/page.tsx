// src/app/page.tsx
"use client"
import Header from "./header";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Child from "./child/page"; // local child component

export default function Home() {
  const router = useRouter();
  const [states, setStates] = useState(['Tozeur', 'Gafsa', 'Tunis']);

  async function gotoLogin() {
    router.push('/login');
  }
  async function gotoContact() {
    router.push('/contact/123');
  }

  return (
    <>
      <Header />
      <div>
        <button onClick={gotoLogin}>Login Page</button>
        <button onClick={gotoContact}>Contact Page</button>
      </div>

      <Child states={states} />
    </>
  )
}

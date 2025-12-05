// src/app/child/page.tsx
export default function Child({ states }: { states: string[] }) {
  return (
    <>
      <ul>
        {states.map((s, i) => <li key={i}>{s}</li>)}
      </ul>
    </>
  )
}

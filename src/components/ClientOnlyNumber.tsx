"use client"

import { useEffect, useState } from "react"

interface ClientOnlyNumberProps {
  number: number
  type?: "plain" | "price"
}

export default function ClientOnlyNumber({ number, type = "plain" }: ClientOnlyNumberProps) {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    // Return a placeholder with the same dimensions during SSR
    return <span className="inline-block">{number}</span>
  }

  if (type === "price") {
    return (
      <span>
        {new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        }).format(number)}
      </span>
    )
  }

  return <span>{number.toLocaleString("en-US")}</span>
}

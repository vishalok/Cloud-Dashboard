"use client"

import { FixedSizeList as List } from "react-window"
import { useEffect, useState } from "react"
import { fetchUsers } from "../services/api"

interface User {
  id: number
  name: string
  email: string
}

export default function DataTable() {

  const [users, setUsers] = useState<User[]>([])

  useEffect(() => {
    fetchUsers().then(data => {
      const bigData = Array(500).fill(data).flat()
      setUsers(bigData)
    })
  }, [])

  const Row = ({ index, style }: any) => (
    <div style={style} className="flex gap-10 border-b p-2">
      <div>{users[index]?.id}</div>
      <div>{users[index]?.name}</div>
      <div>{users[index]?.email}</div>
    </div>
  )

  return (
    <div>

      <h2>Users Table (Large Dataset)</h2>

      <div className="flex gap-10 font-bold border-b p-2">
        <div>ID</div>
        <div>Name</div>
        <div>Email</div>
      </div>

      <List
        height={400}
        itemCount={users.length}
        itemSize={35}
        width={"100%"}
      >
        {Row}
      </List>

    </div>
  )
}
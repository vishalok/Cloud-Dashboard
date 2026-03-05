export interface User {
  id: number
  name: string
  email: string
}

export async function fetchUsers(): Promise<User[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/users")

  if (!res.ok) {
    throw new Error("Failed to fetch users")
  }

  return res.json()
}

export async function fetchChartData() {
  return {
    time: new Date().toLocaleTimeString(),
    value: Math.floor(Math.random() * 100)
  }
}
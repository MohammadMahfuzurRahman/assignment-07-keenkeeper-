import { promises as fs } from 'fs'
import path from 'path'

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), 'src/data/friends.json')
    const data = await fs.readFile(filePath, 'utf-8')
    const friends = JSON.parse(data)
    
    return Response.json(friends)
  } catch (error) {
    console.error('Error reading friends:', error)
    return Response.json({ error: 'Failed to load friends' }, { status: 500 })
  }
}
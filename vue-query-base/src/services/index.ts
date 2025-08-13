import axios from 'axios';
import type { GetUserPostResponse } from '@/type'
export async function getUsersPosts(pageNumber: number) {
  try {
    const res =  await axios.get<GetUserPostResponse[]>(`https://jsonplaceholder.typicode.com/posts?_limit=10&_page=${pageNumber}`)
    return res.data
  } catch (err) {
    console.error(err);
  }

}

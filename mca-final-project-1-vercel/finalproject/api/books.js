import { readFile } from 'node:fs/promises';
import path from 'node:path';

const seedBooks = [
  {
    slug: 'artificial-intelligence-and-machine-learning-nagappan',
    title: 'Artificial Intelligence and Machine Learning',
    authors: ['Dr. K. Nagappan', 'G. Bharathikannan', 'Sivaranjani S'],
    price: 1351,
    summary: 'Artificial Intelligence and Machine Learning focus on creating systems that can simulate human intelligence and learn from data. AI enables machines to reason, perceive, and make decisions, while Machine Learning uses algorithms to improve performance through experience. Together, they power applications like speech recognition, recommendation systems, automation, and predictive analytics across industries.',
    publisher: 'Pencil Bitz Publications', edition: '1st Edition', language: 'English', pages: 326,
    cover: '/image/cover/Artificial-Intelligence-and-Machine-Learning-nagappan.png',
    pagesImages: ['/image/bookimg/Artificial-Intelligence-and-Machine-Learning-nagappan-p1.png','/image/bookimg/Artificial-Intelligence-and-Machine-Learning-nagappan-p2.png','/image/bookimg/Artificial-Intelligence-and-Machine-Learning-nagappan-p3.png']
  },

];

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const file = path.join(process.cwd(), 'books.json');
    const raw = JSON.parse(await readFile(file, 'utf8'));
    const extra = Array.isArray(raw) ? raw.map(book => ({
      ...book,
      cover: book.cover?.startsWith('/') ? book.cover : `/${book.cover}`,
      pagesImages: [book.p1, book.p2, book.p3].filter(Boolean).map(p => p.startsWith('/') ? p : `/${p}`)
    })) : [];
    return res.status(200).json({ books: [...seedBooks, ...extra] });
  } catch {
    return res.status(200).json({ books: seedBooks });
  }
}

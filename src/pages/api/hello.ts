import { getJobs } from '@/app/req';
import { getEmbedding, EmbeddingIndex, initializeModel } from 'client-vector-search';
import { NextApiRequest, NextApiResponse } from 'next';

initializeModel();

async function vector() {
    await getJobs();
    const initialObjects = [
        { id: 1, name: "Apple", embedding: await getEmbedding("Apple") },
        { id: 2, name: "Banana", embedding: await getEmbedding("Banana") },
        { id: 3, name: "Cheddar", embedding: await getEmbedding("Cheddar") },
        { id: 4, name: "Space", embedding: await getEmbedding("Space") },
        { id: 5, name: "database", embedding: await getEmbedding("database") },
    ];

    const index = new EmbeddingIndex(initialObjects);

    const queryEmbedding = await getEmbedding('Fruit');

    const results2 = await index.search(queryEmbedding, { topK: 5 });

    await index.saveIndex('indexedDB');

    const results = await index.search([1, 2, 3], {
        topK: 5,
        useStorage: 'indexedDB',
        storageOptions: {
            indexedDBName: 'clientVectorDB',
            indexedDBObjectStoreName: 'ClientEmbeddingStore',
        },
    });

    console.log({ results, results2 });

    await index.deleteIndexedDB();
}



export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {


    vector();


    return res.status(200).json({ message: "response" })

}
import { convertJobObjectToStrings, getJobs } from '@/app/req';
import { EmbeddingIndex } from 'client-vector-search';
import { getJobObjects } from './get-job-objects';

export async function vector() {
    const res = await getJobs();

    const jobsInText = res.map(convertJobObjectToStrings);

    const jobObjects = await getJobObjects(jobsInText)

    const index = new EmbeddingIndex(jobObjects);

    await index.saveIndex('indexedDB');

    return { index }
}

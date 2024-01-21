import { getEmbedding } from "client-vector-search";

export const getJobObjects = async (jobsInText: string[]) => {
    const objects = [];
    for (let index = 0; index < jobsInText.length; index++) {
        const jobText = jobsInText[index];

        objects.push(
            { id: index + 1, name: jobText, embedding: await getEmbedding(jobText) }
        );
    }
    return objects;
}

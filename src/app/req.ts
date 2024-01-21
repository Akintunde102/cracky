import axios, { AxiosResponse } from 'axios';

interface GetJobsParams {
    limit?: number;
    page?: number;
    min_salary?: number;
    max_salary?: number;
    location_iso?: string;
    job_types?: string;
    skill_levels?: string;
    degree_required?: boolean;
    technologies?: string;
}

interface Job {
    id: number;
    title: string;
    company: string;
    min_salary_usd: number;
    max_salary_usd: number;
    location_iso: string | null;
    job_type: string | null;
    degree_required: boolean;
    description: string;
    url: string;
    created_at: string;
    applications: number;
    views: number;
    technologies: string[] | null;
    image_url: string;
}

export const getJobs = async (params?: GetJobsParams): Promise<Job[]> => {
    try {
        const endpoint = 'https://api.crackeddevs.com/api/get-jobs';
        const response = await axios.get(endpoint, {
            ...(params ? { params } : {}),
            headers: {
                "api-key": "eefc0c9b-5ce8-4f7a-849c-df80b072ba26"
            }
        });

        return response.data;
    } catch (error) {
        throw error;
    }
}

export const convertJobObjectToStrings = (job: Job) => {

    const { applications, description, min_salary_usd, max_salary_usd, title, company, degree_required, technologies, location_iso, link } = job
    return `
        Name of Company:
        ${company}
        Details of the Job:
        ${title}
        ${description}

        Number of Applicants:
        ${applications}

        Salary Range:
        $${min_salary_usd} to $${max_salary_usd}
   
        
        Degree is Required:
        ${degree_required ? "Yes" : "No"}

        Technologies/Skills required:
        ${technologies}

        location ISO:
        ${location_iso}

        link to Job:
        ${link}
        `

}

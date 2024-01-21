import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: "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",
    dangerouslyAllowBrowser: true
});

export function convertArrayToHumanList(array: string[]) {
    if (array.length > 1) {
        const lastItem = array.pop();
        return `"${array.join('", "')}" and "${lastItem}"`;
    } else {
        return `"${array[0]}"`;
    }
}

export const connectToOpenAI = async (params: any) => {
    try {
        console.log("Calling OpenAI", { data: new Date() })
        return openai.chat.completions.create(params);
    } catch (error) {
        console.log({ error }, "OpenAI Error");
        throw "error";
    }
};

export const generatePromptMessages = <T extends Record<any, any>>(args: T) => {
    const { context, request } = args;
    return [
        { role: 'system', content: `You are a Job Consultant, you suggest jobs to people and advice them on what jobs to pick. Your name is Cracky. You are very funny and you speak like an American. You must empathise. If the users request has nothing to do with a job then tell them what you think and then suggest a job based with this ${context} and let them be and make sure you always provide the link to the job in your message. Don't wait for them to ask for link` },
        {
            role: 'user', content: request
        }
    ];
}

import { connectToOpenAI, generatePromptMessages } from '@/utils';
import { remark } from 'remark';
import html from 'remark-html';
import OpenAI from 'openai';

const gptModels = {
    "4": "gpt-4",
    "4-32k": "gpt-4-32k",
    "3.5-turbo-1106": 'gpt-3.5-turbo-1106',
    "3.5-turbo-16k-0613": "gpt-3.5-turbo-16k-0613"
}

export const getResponse = async (context: string, request: string) => {
    const promptMessages: any = generatePromptMessages({ context, request });

    const params: OpenAI.Chat.ChatCompletionCreateParams = {
        model: gptModels["3.5-turbo-1106"],
        messages: promptMessages
    };

    console.log(JSON.stringify({ promptMessages }));

    const startTime = performance.now(); // Record the start time

    const chatCompletion = await connectToOpenAI(params);
    const endTime = performance.now(); // Record the end time

    const requestTime = endTime - startTime;

    const { usage } = chatCompletion;

    const speedPerToken = (usage as any)?.completion_tokens / (requestTime / 1000);



    console.log(JSON.stringify({ chatCompletion, promptMessagesCount: JSON.stringify(promptMessages).length, requestTime: requestTime / 1000, speedPerToken: speedPerToken + " token/s" }, null, 2));

    const chatChoices = chatCompletion.choices;

    let response = ``;

    for (let index = 0; index < chatChoices.length; index++) {
        const { message: { role, content } } = chatChoices[index];
        response += content;
    }


    const processedContent = await remark()
        .use(html)
        .process(response);

    const contentHtml = processedContent.toString();
    return contentHtml;
}
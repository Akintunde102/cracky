'use client'
import { EmbeddingIndex, getEmbedding, initializeModel } from "client-vector-search"
import { useEffect, useState } from "react";
import { vector } from "./func";
import SearchForm from "./components/search-form";
import { getResponse } from "./get_response";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingResponse, setIsLoadingResponse] = useState<"not-loading" | "done-loading" | "loading">("not-loading");
  const [index, setIndex] = useState<EmbeddingIndex>();
  const [response, setResponse] = useState<string>("");

  const handleSearch = async (query: string) => {
    setIsLoadingResponse("loading");
    const queryEmbedding = await getEmbedding(query);

    let context = ``;

    if (index) {

      const result = await index.search(queryEmbedding, { topK: 5 });
      for (let index = 0; index < result.length; index++) {
        const eachResult = result[index];
        const { similarity, object: { name } } = eachResult;
        if (similarity > 0.7) {
          context += `\n ${name}`;
        }
      }

      const response = await getResponse(context, query);

      setIsLoadingResponse("done-loading");

      setResponse(response);

    }

    if (!index) {
      throw ("index is not yet set");
    }

  };

  useEffect(() => {
    try {
      initializeModel();
      vector().then(({ index }) => {
        setIndex(index);
        setIsLoading(false);
      });
    } catch (e) {
      console.log(e);
    }
  }, []);


  return (
    <main className="flex min-h-screen flex-col py-24">
      <div className="flex">
        <div className="flex-1 w-3/4 py-8 px-8">
          {isLoading
            ? <p className="text-center">loading....</p>
            : (
              <><h1 className="text-2xl font-bold mb-4">Ask Cracky 🤠</h1>
                <SearchForm onSubmit={handleSearch} />
              </>)
          }
        </div>
        <div className="flex-1 w-1/3 py-8 px-8 border-l border-gray-300">
          {
            isLoadingResponse === "not-loading"
              ? <p>Cracky is waiting for you to type</p>
              : isLoadingResponse === "loading" ? <p> Cracky is thinking....</p>
                : (<>
                  <h2 className="text-2xl font-bold mb-4">Response</h2>
                  <div dangerouslySetInnerHTML={{ __html: response }} />
                </>)
          }
        </div>
      </div>
    </main>
  )
}

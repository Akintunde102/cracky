import { useState } from 'react';

interface SearchFormProps {
    onSubmit: (query: string) => void;
}

const SearchForm: React.FC<SearchFormProps> = ({ onSubmit }) => {
    const [query, setQuery] = useState('');

    const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setQuery(e.target.value);
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSubmit(query);
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col items-center">
            <textarea
                placeholder="Search..."
                value={query}
                onChange={handleInputChange}
                className="border p-2 rounded mb-4 w-full"
                cols={60}
                rows={10}
            />
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 w-full">
                Send
            </button>
        </form>
    );
};

export default SearchForm;

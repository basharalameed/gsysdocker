import { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import api from '../api/axios';

// Debounce hook
function useDebounce(value, delay) {
    const [debouncedValue, setDebouncedValue] = useState(value);
    useEffect(() => {
        const handler = setTimeout(() => setDebouncedValue(value), delay);
        return () => clearTimeout(handler);
    }, [value, delay]);
    return debouncedValue;
}

const StudentSearch = ({ onSelect }) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const debouncedQuery = useDebounce(query, 500);

    useEffect(() => {
        if (debouncedQuery.length < 2) {
            setResults([]);
            return;
        }

        const search = async () => {
            setIsLoading(true);
            try {
                const { data } = await api.get(`/counseling/students/search?query=${debouncedQuery}`);
                setResults(data.data);
            } catch (error) {
                console.error('Search error', error);
            } finally {
                setIsLoading(false);
            }
        };

        search();
    }, [debouncedQuery]);

    return (
        <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">بحث عن طالب</label>
            <div className="relative">
                <input
                    type="text"
                    placeholder="ابحث بالاسم..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-accent focus:border-accent outline-none"
                />
                <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                {query && (
                    <button
                        onClick={() => { setQuery(''); setResults([]); }}
                        className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                    >
                        <X size={16} />
                    </button>
                )}
            </div>

            {/* Results Dropdown */}
            {results.length > 0 && (
                <ul className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {results.map((student) => (
                        <li
                            key={student.id}
                            onClick={() => {
                                onSelect(student);
                                setQuery('');
                                setResults([]);
                            }}
                            className="px-4 py-2 hover:bg-brand-50 cursor-pointer border-b border-gray-100 last:border-0"
                        >
                            <div className="font-medium text-gray-800">{student.name}</div>
                            <div className="text-xs text-gray-500">{student.grade} - {student.section}</div>
                        </li>
                    ))}
                </ul>
            )}

            {isLoading && <div className="absolute left-10 top-3 text-xs text-gray-400">جاري البحث...</div>}
        </div>
    );
};

export default StudentSearch;

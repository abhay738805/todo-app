import { useState } from 'react';
import { Plus } from 'lucide-react';

export function TodoForm({ addTodo }) {
    const [input, setInput] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!input.trim()) return;
        addTodo(input.trim());
        setInput('');
    };

    return (
        <form onSubmit={handleSubmit} className="todo-form">
            <input
                type="text"
                className="todo-input"
                placeholder="What needs to be done?"
                value={input}
                onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="add-button" disabled={!input.trim()}>
                <Plus size={24} />
            </button>
        </form>
    );
}

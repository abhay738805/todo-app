import { useState, useRef, useEffect } from 'react';
import { Trash2, Edit2, Check, X, Square, CheckSquare } from 'lucide-react';

export function TodoItem({ todo, toggleTodo, deleteTodo, editTodo }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(todo.text);
    const inputRef = useRef(null);

    useEffect(() => {
        if (isEditing) {
            inputRef.current?.focus();
        }
    }, [isEditing]);

    const handleEditSubmit = () => {
        if (editText.trim()) {
            editTodo(todo.id, editText.trim());
            setIsEditing(false);
        } else {
            // If empty, reset or delete? Reset for safety.
            setEditText(todo.text);
            setIsEditing(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') handleEditSubmit();
        if (e.key === 'Escape') {
            setEditText(todo.text);
            setIsEditing(false);
        }
    };

    return (
        <div className={`todo-item ${todo.completed ? 'completed' : ''} fade-in`}>
            <button
                className="toggle-btn"
                onClick={() => toggleTodo(todo.id)}
                aria-label={todo.completed ? "Mark as active" : "Mark as completed"}
            >
                {todo.completed ? (
                    <CheckSquare className="icon-check" size={20} />
                ) : (
                    <Square className="icon-square" size={20} />
                )}
            </button>

            {isEditing ? (
                <div className="edit-container">
                    <input
                        ref={inputRef}
                        type="text"
                        className="edit-input"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onBlur={handleEditSubmit}
                        onKeyDown={handleKeyDown}
                    />
                </div>
            ) : (
                <span className="todo-text" onDoubleClick={() => setIsEditing(true)}>
                    {todo.text}
                </span>
            )}

            <div className="actions">
                {isEditing ? (
                    // Implicit save on blur/enter, but maybe an explicit button if needed. 
                    // Minimalist design usually hides save button if enter works.
                    // I'll leave it clean.
                    null
                ) : (
                    <>
                        <button
                            className="action-btn edit-btn"
                            onClick={() => setIsEditing(true)}
                            aria-label="Edit task"
                        >
                            <Edit2 size={18} />
                        </button>
                        <button
                            className="action-btn delete-btn"
                            onClick={() => deleteTodo(todo.id)}
                            aria-label="Delete task"
                        >
                            <Trash2 size={18} />
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}

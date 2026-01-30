export function FilterTabs({ currentFilter, setFilter }) {
    const filters = [
        { id: 'all', label: 'All' },
        { id: 'active', label: 'Active' },
        { id: 'completed', label: 'Completed' },
    ];

    return (
        <div className="filter-tabs">
            {filters.map((filter) => (
                <button
                    key={filter.id}
                    className={`filter-btn ${currentFilter === filter.id ? 'active' : ''}`}
                    onClick={() => setFilter(filter.id)}
                >
                    {filter.label}
                </button>
            ))}
        </div>
    );
}

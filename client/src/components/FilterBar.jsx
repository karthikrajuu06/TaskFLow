import { RotateCcw, Search } from 'lucide-react';

export default function FilterBar({
  filters,
  hasActiveFilters,
  onFilterChange,
  onClearFilters,
}) {
  const sortValue = `${filters.sortBy}:${filters.order}`;

  const handleSortChange = (e) => {
    const [sortBy, order] = e.target.value.split(':');
    onFilterChange('sortBy', sortBy);
    onFilterChange('order', order);
  };

  return (
    <section className="filter-bar" aria-label="Search and filter tasks">
      <div className="search-input-wrap">
        <Search size={17} className="search-icon" aria-hidden="true" />
        <label htmlFor="task-search" className="sr-only">
          Search tasks by title
        </label>
        <input
          id="task-search"
          type="search"
          className="filter-input search-input"
          placeholder="Search tasks by title..."
          value={filters.search}
          onChange={(e) => onFilterChange('search', e.target.value)}
        />
      </div>

      <div className="filter-controls">
        <div className="select-group">
          <label htmlFor="filter-status" className="sr-only">
            Filter by status
          </label>
          <select
            id="filter-status"
            className="filter-select"
            value={filters.status}
            onChange={(e) => onFilterChange('status', e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className="select-group">
          <label htmlFor="filter-priority" className="sr-only">
            Filter by priority
          </label>
          <select
            id="filter-priority"
            className="filter-select"
            value={filters.priority}
            onChange={(e) => onFilterChange('priority', e.target.value)}
          >
            <option value="">All Priorities</option>
            <option value="Low">Low Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="High">High Priority</option>
          </select>
        </div>

        <div className="select-group">
          <label htmlFor="sort-tasks" className="sr-only">
            Sort tasks
          </label>
          <select
            id="sort-tasks"
            className="filter-select"
            value={sortValue}
            onChange={handleSortChange}
          >
            <option value="createdAt:desc">Newest Created</option>
            <option value="createdAt:asc">Oldest Created</option>
            <option value="dueDate:asc">Due Date (Earliest)</option>
            <option value="dueDate:desc">Due Date (Latest)</option>
          </select>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            className="btn btn-ghost btn-clear"
            onClick={onClearFilters}
          >
            <RotateCcw size={15} />
            <span>Clear Filters</span>
          </button>
        )}
      </div>
    </section>
  );
}

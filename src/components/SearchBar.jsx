import { Search, RotateCcw } from 'lucide-react';
import { COURSES, STATUSES } from '../data/initialStudents';

export default function SearchBar({
  searchQuery,
  onSearchChange,
  courseFilter,
  onCourseChange,
  statusFilter,
  onStatusChange,
  onResetFilters,
}) {
  const hasFilters = searchQuery || courseFilter !== 'All' || statusFilter !== 'All';

  return (
    <div className="search-bar">
      <div className="search-input-wrap">
        <Search size={18} className="search-icon" />
        <input
          type="text"
          placeholder="Search by name, roll number, email, or phone..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="filter-group">
        <select
          aria-label="Filter by course"
          value={courseFilter}
          onChange={(e) => onCourseChange(e.target.value)}
        >
          <option value="All">All Courses</option>
          {COURSES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(e) => onStatusChange(e.target.value)}
        >
          <option value="All">All Statuses</option>
          {STATUSES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>

        {hasFilters && (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onResetFilters}
            title="Clear filters"
          >
            <RotateCcw size={15} /> Clear
          </button>
        )}
      </div>
    </div>
  );
}

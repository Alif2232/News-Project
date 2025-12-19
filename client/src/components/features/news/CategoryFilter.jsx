import { useNewsStore } from '../../../store/newsStore';

function CategoryFilter() {
    const { categories, selectedCategory, setSelectedCategory } = useNewsStore();

    return (
        <div className="category-pills">
            {categories.map(category => (
                <button
                    key={category}
                    className={`category-pill ${selectedCategory === category ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(category)}
                >
                    {category}
                </button>
            ))}
        </div>
    );
}

export default CategoryFilter;

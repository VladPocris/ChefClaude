import React from "react"

export default function IngredientsList({ ingredients, removeIngredient, clearAll, ref, toggleRecipeShown }) {
    const MIN_INGREDIENTS = 4
    const remaining = Math.max(0, MIN_INGREDIENTS - ingredients.length)
    const canGenerate = ingredients.length >= MIN_INGREDIENTS

    return (
        <section className="ingredients-section">
            <div className="ingredients-header">
                <h2>Ingredients on hand</h2>
                {ingredients.length > 0 && (
                    <button onClick={clearAll} className="clear-all-btn" aria-label="Clear all ingredients">
                        Clear all
                    </button>
                )}
            </div>

            <div className="ingredients-chips">
                {ingredients.map((ingredient, index) => (
                    <span key={`${ingredient}-${index}`} className="ingredient-chip">
                        {ingredient}
                        <button
                            onClick={() => removeIngredient(index)}
                            className="chip-remove-btn"
                            aria-label={`Remove ${ingredient}`}
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        </button>
                    </span>
                ))}
            </div>

            <div className="progress-bar-container">
                <div
                    className="progress-bar"
                    style={{ width: `${Math.min(100, (ingredients.length / MIN_INGREDIENTS) * 100)}%` }}
                />
            </div>
            <p className="progress-text">
                {remaining > 0
                    ? `Add ${remaining} more ingredient${remaining !== 1 ? 's' : ''} to get a recipe`
                    : "You're ready to generate a recipe!"}
            </p>

            <div ref={ref} className={`get-recipe-container ${canGenerate ? 'active' : 'disabled'}`}>
                <div>
                    <h3>Ready for a recipe?</h3>
                    <p>Generate a recipe from your list of ingredients.</p>
                </div>
                <button onClick={toggleRecipeShown} disabled={!canGenerate}>
                    Get a recipe
                </button>
            </div>
        </section>
    )
}

import React from "react"
import ClaudeRecipe from "./ClaudeRecipe"
import IngredientsList from "./IngredientsList"
import { getRecipeFromMistral } from "../ai"
import { COMMON_INGREDIENTS, NON_FOOD_WORDS } from "../ingredientsData"

export default function Main() {
    const [ingredients, setIngredients] = React.useState([])
    const [recipeData, setRecipeData] = React.useState(null)
    const [loading, setLoading] = React.useState(false)
    const [error, setError] = React.useState(null)
    const [inputValue, setInputValue] = React.useState("")
    const [suggestions, setSuggestions] = React.useState([])
    const [showSuggestions, setShowSuggestions] = React.useState(false)
    const [activeSuggestion, setActiveSuggestion] = React.useState(-1)
    const [warning, setWarning] = React.useState(null)
    const recipeSection = React.useRef(null)
    const inputRef = React.useRef(null)
    const dropdownRef = React.useRef(null)

    function filterSuggestions(val) {
        if (val.length < 1) {
            setSuggestions([])
            setShowSuggestions(false)
            return
        }
        const filtered = COMMON_INGREDIENTS
            .filter(i => i.toLowerCase().startsWith(val.toLowerCase()))
            .slice(0, 8)
        setSuggestions(filtered)
        setShowSuggestions(filtered.length > 0)
        setActiveSuggestion(-1)
    }

    function handleInputChange(e) {
        const val = e.target.value
        setInputValue(val)
        setWarning(null)
        filterSuggestions(val)
    }

    function handleInputKeyDown(e) {
        if (!showSuggestions || suggestions.length === 0) {
            if (e.key === "Enter") {
                e.preventDefault()
                addIngredientByValue(inputValue)
            }
            return
        }
        if (e.key === "ArrowDown") {
            e.preventDefault()
            setActiveSuggestion(prev => (prev + 1) % suggestions.length)
        } else if (e.key === "ArrowUp") {
            e.preventDefault()
            setActiveSuggestion(prev => (prev <= 0 ? suggestions.length - 1 : prev - 1))
        } else if (e.key === "Enter") {
            e.preventDefault()
            if (activeSuggestion >= 0) {
                addIngredientByValue(suggestions[activeSuggestion])
            } else {
                addIngredientByValue(inputValue)
            }
        } else if (e.key === "Escape") {
            setShowSuggestions(false)
        }
    }

    function addIngredientByValue(val) {
        const trimmed = val.trim()
        if (!trimmed) return

        const existing = ingredients.find(
            i => i.toLowerCase() === trimmed.toLowerCase()
        )
        if (existing) {
            setWarning(`"${trimmed}" is already in your list.`)
            setShowSuggestions(false)
            return
        }

        const validation = validateIngredient(trimmed)
        if (!validation.valid) {
            setWarning(validation.message)
            setShowSuggestions(false)
            return
        }

        setIngredients(prev => [...prev, trimmed])
        setInputValue("")
        setShowSuggestions(false)
        setWarning(null)
        setRecipeData(null)
        setError(null)
    }

    function validateIngredient(val) {
        if (val.length < 2) {
            return { valid: false, message: "Ingredient name must be at least 2 characters." }
        }
        if (/^\d+$/.test(val)) {
            return { valid: false, message: "Numbers aren't ingredients." }
        }
        const lower = val.toLowerCase()
        if (NON_FOOD_WORDS.includes(lower)) {
            return { valid: false, message: `"${val}" doesn't look like a food ingredient.` }
        }
        return { valid: true }
    }

    async function getRecipe() {
        setLoading(true)
        setError(null)
        try {
            const recipeMarkdown = await getRecipeFromMistral(ingredients)
            if (!recipeMarkdown) {
                throw new Error("No recipe was generated. Please try again.")
            }
            setRecipeData(recipeMarkdown)
        } catch (err) {
            setError(err.message || "Something went wrong. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    React.useEffect(() => {
        if (recipeData && recipeSection.current) {
            recipeSection.current.scrollIntoView({ behavior: 'smooth' })
        }
    }, [recipeData])

    function removeIngredient(index) {
        setIngredients(prev => prev.filter((_, i) => i !== index))
        setRecipeData(null)
    }

    function clearAll() {
        setIngredients([])
        setRecipeData(null)
        setError(null)
        setWarning(null)
        setInputValue("")
        setShowSuggestions(false)
    }

    React.useEffect(() => {
        function handleClickOutside(e) {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setShowSuggestions(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    return (
        <main>
            <div className="container">
                <form
                    onSubmit={(e) => {
                        e.preventDefault()
                        addIngredientByValue(inputValue)
                    }}
                    className="add-ingredient-form"
                >
                    <div className="input-wrapper">
                        <input
                            ref={inputRef}
                            type="text"
                            placeholder="e.g. oregano, chicken, tomatoes..."
                            aria-label="Add ingredient"
                            value={inputValue}
                            onChange={handleInputChange}
                            onKeyDown={handleInputKeyDown}
                            onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                            autoComplete="off"
                        />
                        {showSuggestions && (
                            <ul className="suggestions-dropdown" ref={dropdownRef}>
                                {suggestions.map((suggestion, index) => (
                                    <li
                                        key={suggestion}
                                        className={index === activeSuggestion ? "active" : ""}
                                        onMouseDown={(e) => {
                                            e.preventDefault()
                                            addIngredientByValue(suggestion)
                                        }}
                                    >
                                        {suggestion}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                    <button type="submit">Add ingredient</button>
                </form>

                {warning && (
                    <div className="warning-container" role="alert">
                        <p>{warning}</p>
                    </div>
                )}

                <IngredientsList
                    ref={recipeSection}
                    ingredients={ingredients}
                    removeIngredient={removeIngredient}
                    clearAll={clearAll}
                    toggleRecipeShown={getRecipe}
                />

                {loading && (
                    <div className="loading-container" aria-live="polite">
                        <div className="spinner" />
                        <p>Chef Claude is cooking up something delicious...</p>
                    </div>
                )}

                {error && (
                    <div className="error-container" role="alert">
                        <p>{error}</p>
                    </div>
                )}

                {recipeData && !loading && <ClaudeRecipe aiResponse={recipeData} />}
            </div>
        </main>
    )
}

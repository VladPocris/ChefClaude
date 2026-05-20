import Markdown from "react-markdown"

export default function ClaudeRecipe({ aiResponse }) {
    if (!aiResponse?.content) return null

    return (
        <section className="recipe-card" aria-live="polite">
            <div className="recipe-header">
                <div className="recipe-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M8 21h8a2 2 0 0 0 2-2v-6.5a.5.5 0 0 0-.5-.5h-11a.5.5 0 0 0-.5.5V19a2 2 0 0 0 2 2z" />
                        <path d="M12 3v10" />
                        <path d="M12 13l-2-2" />
                        <path d="M12 13l2-2" />
                        <path d="M20 7h-1" />
                        <path d="M5 7H4" />
                        <path d="M17.5 7h-11" />
                    </svg>
                </div>
                <h2>Chef Claude Recommends</h2>
            </div>
            <div className="recipe-content">
                <Markdown>{aiResponse.content}</Markdown>
            </div>
        </section>
    )
}

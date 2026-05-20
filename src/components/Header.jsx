import chefClaudeIcon from "../assets/images/chef-claude-icon.png";

export default function Header() {
  return (
    <header>
      <div className="header-content">
        <img src={chefClaudeIcon} className="chef-claude-logo" alt="Chef Claude" />
        <h1 className="header-title">Chef Claude</h1>
      </div>
    </header>
  )
}

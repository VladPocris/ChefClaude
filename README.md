# Chef Claude

## Description
Chef Claude is an intelligent cooking assistant that helps you create personalized recipes based on the ingredients you have available. Powered by AI, the app suggests creative and delicious dishes tailored to your pantry contents.

## Features
- **Smart Ingredient Recognition**: Input your available ingredients and get intelligent recipe suggestions
- **AI-Powered Recipe Generation**: Uses Hugging Face's Mistral model to create unique recipes
- **Interactive Ingredient Management**: Add, remove, and clear ingredients with real-time validation
- **Responsive Design**: Optimized for both desktop and mobile experiences
- **Dynamic Suggestions**: Auto-complete ingredient suggestions as you type
- **Loading States**: Visual feedback during recipe generation
- **Error Handling**: Graceful handling of API errors and invalid inputs

## How It Works
1. Enter ingredients you have available (e.g., "chicken, tomatoes, basil")
2. Click "Add ingredient" or press Enter to add each ingredient to your list
3. Click the toggle button or press Enter on an empty field to generate a recipe
4. Chef Claude analyzes your ingredients and suggests a custom recipe
5. View the recipe with ingredients, instructions, and tips

## Technology Stack
- **Frontend**: React 18 + Vite
- **Styling**: CSS3 with modern responsive design
- **AI Integration**: Hugging Face Inference API with Mistral model
- **Markdown Rendering**: react-markdown for recipe display
- **State Management**: React Hooks (useState, useEffect, useRef)

## Installation
```bash
# Clone the repository
git clone https://github.com/yourusername/chef-claude.git

# Navigate to project directory
cd chef-claude

# Install dependencies
npm install

# Set up environment variables
# Create a .env file with your Hugging Face API key:
# VITE_HF_API_KEY=your_hugging_face_api_key_here

# Start development server
npm run dev

# Build for production
npm run build
```

## Environment Variables
- `VITE_HF_API_KEY`: Your Hugging Face Inference API key (required for AI functionality)

## Usage Tips
- Start with common ingredients you have on hand
- The app validates ingredients to prevent non-food items
- Duplicate ingredients are automatically detected and prevented
- Recipes are generated in markdown format for clean display
- Use the "Clear All" button to start fresh with new ingredients

## Deployment
This project is deployed on Vercel: https://chef-claude-ten-ashen.vercel.app/

To deploy your own version:
1. Push to GitHub
2. Import project in Vercel
3. Set the VITE_HF_API_KEY environment variable
4. Vercel will automatically build and deploy

## Development
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality

## Contributing
Feel free to submit issues and pull requests to improve the project!

## License
MIT License - feel free to use this project as you wish!
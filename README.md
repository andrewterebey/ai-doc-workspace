<div align="center">

# AI Document Workspace

**Transform your documents with the power of AI**

A modern, full-stack AI-powered document workspace that enables intelligent text transformation through natural language processing.

[Demo](#demo) • [Features](#features) • [Quick Start](#getting-started) • [Documentation](#project-structure)

[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

</div>

## Demo

> **Note:** Add a screenshot or GIF of your application here to showcase the interface.

```bash
# Try it yourself in under 2 minutes
git clone <your-repo-url>
cd ai-document-workspace
npm install && npm run dev
```

## Features

### Core Capabilities

- **Intelligent Text Editor** - Clean, distraction-free writing environment with real-time text processing
- **Multi-Format Support** - Upload and process `.txt` and `.pdf` files seamlessly
- **AI-Powered Transformations**
  - **Summarize** - Condense long documents into key points
  - **Rewrite** - Enhance clarity and readability
  - **Explain** - Simplify complex text for better understanding
  - **Convert to JSON** - Structure unstructured text data
- **Mock Mode** - Full functionality without requiring an OpenAI API key
- **Split-Pane Interface** - Efficient workflow with editor and results side-by-side
- **Responsive Design** - Works beautifully on desktop, tablet, and mobile devices

### Technical Highlights

- **Type-Safe** - Built with TypeScript for robust, maintainable code
- **Modern React** - Leveraging Next.js 14 App Router and React 18
- **State Management** - Zustand for predictable and performant state handling
- **Production Ready** - Optimized build with automatic code splitting

## Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | Next.js 14 (App Router) |
| **Language** | TypeScript 5.5 |
| **UI Library** | React 18 |
| **Styling** | TailwindCSS 3.4 |
| **State Management** | Zustand |
| **AI Provider** | OpenAI API (GPT-4) |
| **File Processing** | pdf-parse |
| **Deployment** | Vercel-ready |

## Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** 18.x or higher
- **npm** or **yarn** package manager

### Installation

#### 1. Clone the repository
```bash
git clone <your-repo-url>
cd ai-document-workspace
```

#### 2. Install dependencies
```bash
npm install
```

#### 3. Configure environment variables (Optional)

For AI functionality, create a `.env.local` file:
```bash
cp .env.local.example .env.local
```

Add your OpenAI API key to `.env.local`:
```env
OPENAI_API_KEY=sk-your-api-key-here
```

> **Note:** The application works in mock mode without an API key, returning sample responses for testing.

#### 4. Start the development server
```bash
npm run dev
```

#### 5. Open the application

Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

### Quick Start with OpenAI

1. Get your API key from [OpenAI Platform](https://platform.openai.com/api-keys)
2. Add it to `.env.local`
3. Restart the dev server
4. Start transforming documents with real AI

## Usage

### Basic Workflow

1. **Input Your Content**
   - Paste text directly into the left editor pane
   - Upload a `.txt` or `.pdf` file using the upload button
   - Edit and refine your content in real-time

2. **Choose an AI Transformation**
   - Select from available actions in the right sidebar:
     - **Summarize** - Get concise key points
     - **Rewrite** - Improve clarity and flow
     - **Explain** - Break down complex concepts
     - **Convert to JSON** - Extract structured data

3. **Review Results**
   - View AI-generated output instantly
   - Results appear below the action buttons
   - Copy or use results in your workflow

### Example Use Cases

- **Content Creation** - Rewrite drafts for better clarity
- **Research** - Summarize long articles or papers
- **Education** - Simplify complex topics for learning
- **Data Processing** - Convert text to structured JSON format
- **Documentation** - Transform technical content for different audiences

## Project Structure

```
ai-document-workspace/
├── src/
│   ├── app/
│   │   ├── api/                          # API Routes
│   │   │   ├── extract/
│   │   │   │   └── route.ts              # File upload & text extraction
│   │   │   └── transform/
│   │   │       └── route.ts              # AI text transformation with OpenAI
│   │   ├── globals.css                   # Global styles & Tailwind
│   │   ├── layout.tsx                    # Root layout component
│   │   └── page.tsx                      # Main application page
│   │
│   ├── components/                       # React Components
│   │   ├── AISidebar.tsx                 # AI actions & results display
│   │   ├── EditorPane.tsx                # Text editor interface
│   │   ├── FileUploader.tsx              # File upload functionality
│   │   └── ResultDisplay.tsx             # AI results formatting
│   │
│   └── lib/                              # Utilities & State
│       └── useWorkspace.ts               # Zustand store for app state
│
├── public/                               # Static assets
├── .env.local.example                    # Environment variables template
├── next.config.js                        # Next.js configuration
├── tailwind.config.ts                    # Tailwind CSS configuration
├── tsconfig.json                         # TypeScript configuration
└── package.json                          # Dependencies & scripts
```

## API Documentation

### POST `/api/extract`

Extracts text content from uploaded document files.

**Request**
```typescript
FormData {
  file: File // .txt or .pdf file
}
```

**Response**
```typescript
{
  text: string // Extracted text content
}
```

**Supported Formats:** `.txt`, `.pdf`

---

### POST `/api/transform`

Transforms text using AI-powered natural language processing.

**Request**
```typescript
{
  text: string,  // Input text to transform
  mode: AIMode   // Transformation type
}
```

**Response**
```typescript
{
  result: string // Transformed text output
}
```

**Available Modes:**
- `summarize` - Generate concise summary
- `rewrite` - Enhance clarity and readability
- `explain` - Simplify complex concepts
- `convert_to_json` - Extract structured data

---

### Mock Mode

When no OpenAI API key is configured, the application returns sample responses:

```
Mock result for "summarize" mode.

Original text length: 123 characters.

To enable real AI transformations, add your OPENAI_API_KEY to .env.local
```

This allows you to test the interface and workflow without incurring API costs.

## Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

### Development Workflow

1. Make changes to components in `src/components/`
2. API routes in `src/app/api/` auto-reload on save
3. TypeScript will provide type checking in real-time
4. Tailwind classes are processed automatically

---

## Deployment

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

**Quick Deployment:**
1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variable: `OPENAI_API_KEY` (optional)
4. Deploy

📖 **Detailed Instructions:** See [VERCEL_DEPLOYMENT.md](VERCEL_DEPLOYMENT.md) for step-by-step guide

📋 **Complete Guide:** See [DEPLOYMENT.md](DEPLOYMENT.md) for all deployment options

### Vercel CLI Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Login and deploy
vercel login
vercel --prod
```

### Deploy to Other Platforms

This is a standard Next.js application and can be deployed to:
- **Netlify** - Full Next.js support with serverless functions
- **Railway** - One-click deployment with automatic HTTPS
- **AWS/Azure/GCP** - Docker or serverless deployment
- **Self-hosted** - Using `npm run build` and `npm start`

### Environment Variables for Production

```env
OPENAI_API_KEY=sk-your-production-api-key
```

> **Note:** The app works in mock mode without an API key, making it demo-ready immediately.

## Customization

### Adding New AI Actions

Extend the application with custom transformations:

**Step 1:** Update the sidebar in `src/components/AISidebar.tsx`
```typescript
const aiActions: AIAction[] = [
  // Existing actions...
  {
    mode: 'translate',
    label: 'Translate',
    description: 'Translate text to another language'
  },
];
```

**Step 2:** Add the corresponding prompt in `src/app/api/transform/route.ts`
```typescript
const modePrompts: Record<AIMode, string> = {
  // Existing prompts...
  translate: 'Translate the following text to Spanish:',
};
```

### Styling Customization

The application uses TailwindCSS for styling:

- **Modify theme** - Edit `tailwind.config.ts` for colors, fonts, spacing
- **Component styles** - Update classes directly in component files
- **Global styles** - Add custom CSS in `src/app/globals.css`

### Extending Functionality

- **Add file types** - Extend `src/app/api/extract/route.ts` for Word, Markdown, etc.
- **Custom AI models** - Replace OpenAI with Anthropic, Cohere, or local models
- **Export features** - Add download/export capabilities for results
- **User authentication** - Integrate NextAuth.js for user sessions
- **Database storage** - Add PostgreSQL or MongoDB for document persistence

## Troubleshooting

### Common Issues

**Issue:** API key not working
- Verify your key starts with `sk-`
- Check key is in `.env.local`, not `.env`
- Restart development server after adding key

**Issue:** PDF upload fails
- Ensure file is a valid PDF
- Check file size is under 10MB
- Try with a text-based PDF (not scanned images)

**Issue:** Build errors
- Run `npm install` to ensure dependencies are current
- Delete `.next` folder and rebuild
- Check Node.js version (requires 18+)

---

## Roadmap

Future enhancements planned:

- [ ] Support for more file formats (DOCX, MD, HTML)
- [ ] Multiple AI model providers (Anthropic Claude, Cohere)
- [ ] Batch processing for multiple documents
- [ ] User authentication and document history
- [ ] Real-time collaboration features
- [ ] Custom AI prompt templates
- [ ] Export results to various formats
- [ ] Dark mode support

---

## Contributing

Contributions are welcome! Here's how to get involved:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

Please ensure your code:
- Follows TypeScript best practices
- Includes appropriate type definitions
- Passes ESLint checks (`npm run lint`)
- Is well-documented

---

## License

MIT License - feel free to use this project for personal or commercial purposes.

See [LICENSE](LICENSE) file for details.

---

## Support & Contact

- **Issues** - Report bugs or request features via [GitHub Issues](<your-repo-url>/issues)
- **Discussions** - Join conversations in [GitHub Discussions](<your-repo-url>/discussions)
- **Documentation** - Full docs available in the `/docs` folder

---

<div align="center">

**Built with** ❤️ **using Next.js, TypeScript, and OpenAI**

[⬆ Back to Top](#ai-document-workspace)

</div>

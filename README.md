# AI Automation Income Roadmap Generator

A Next.js application that generates personalized AI automation income roadmaps to help users reach $10,000 monthly income through strategic AI automation implementation.

## Features

- **Interactive Form**: Collects user information including technical skills, budget, time commitment, and goals
- **AI-Powered Generation**: Uses Claude (Anthropic) or GPT-4 (OpenAI) to generate comprehensive, personalized roadmaps
- **Beautiful UI**: Built with Shadcn/ui components and Tailwind CSS
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/ui (Radix UI)
- **AI APIs**: Anthropic Claude or OpenAI GPT-4

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- An API key from either:
  - [Anthropic](https://console.anthropic.com/) (recommended)
  - [OpenAI](https://platform.openai.com/api-keys)

### Installation

1. Clone the repository or navigate to the project directory:

```bash
cd ai-automation-roadmap
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

4. Add your API key to `.env.local`:

```env
# For Anthropic Claude (recommended)
ANTHROPIC_API_KEY=your_anthropic_api_key_here

# OR for OpenAI
OPENAI_API_KEY=your_openai_api_key_here
```

5. Run the development server:

```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Deployment to Vercel

This app is optimized for deployment on Vercel:

1. Push your code to a GitHub repository

2. Import your repository on [Vercel](https://vercel.com/new)

3. Configure environment variables in Vercel:
   - Go to your project settings
   - Navigate to "Environment Variables"
   - Add `ANTHROPIC_API_KEY` or `OPENAI_API_KEY` with your API key
   - Make sure to add it for all environments (Production, Preview, Development)

4. Deploy! Vercel will automatically build and deploy your application

### Deployment Configuration

The app uses:
- Next.js App Router (requires Node.js 18.17+)
- No custom build configuration needed
- Environment variables are the only required setup

## Project Structure

```
ai-automation-roadmap/
├── app/
│   ├── api/
│   │   └── generate/
│   │       └── route.ts          # API endpoint for AI generation
│   ├── globals.css                # Global styles
│   ├── layout.tsx                 # Root layout
│   └── page.tsx                   # Main page with form and results
├── components/
│   ├── ui/                        # Shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   └── textarea.tsx
│   └── roadmap-form.tsx           # Main form component
├── lib/
│   └── utils.ts                   # Utility functions
└── [config files]
```

## How It Works

1. **User Input**: Users fill out a comprehensive form with their:
   - Technical skill level
   - Available starting capital
   - Time commitment
   - Business experience
   - Online presence
   - Risk tolerance
   - AI interests
   - Timeline goals

2. **AI Processing**: The form data is sent to the `/api/generate` endpoint, which:
   - Constructs a detailed prompt based on user input
   - Sends the prompt to Claude or GPT-4
   - Receives a comprehensive roadmap

3. **Display Results**: The generated roadmap includes:
   - AI automation foundation guide
   - Market opportunity analysis
   - Technology stack recommendations
   - Business model frameworks
   - Month-by-month implementation plan
   - Success case studies
   - Risk management strategies
   - Learning resources

## API Costs

- **Anthropic Claude**: ~$0.15-0.30 per roadmap generation (using Claude 3.5 Sonnet)
- **OpenAI GPT-4**: ~$0.20-0.40 per roadmap generation (using GPT-4 Turbo)

Costs may vary based on response length and model used.

## Development

### Run Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Lint Code

```bash
npm run lint
```

## Customization

### Changing the AI Model

Edit `app/api/generate/route.ts` to change the AI model:

```typescript
// For Anthropic
model: "claude-3-5-sonnet-20241022"  // or other Claude models

// For OpenAI
model: "gpt-4-turbo-preview"  // or other GPT models
```

### Modifying the Form

Edit `components/roadmap-form.tsx` to add or modify form fields.

### Customizing the Prompt

Edit the `SYSTEM_PROMPT` and `INSTRUCTION_TEMPLATE` in `app/api/generate/route.ts` to customize the AI's behavior and output format.

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.

# Proposal Pilot

Proposal Pilot is a Next.js application that uses Generative AI to help freelancers create professional proposals for jobs on platforms like Upwork.

## Features

- **AI-Powered Proposal Generation**: Paste a job description and get a complete, structured proposal.
- **Client Needs Analysis**: Automatically extracts key client needs from the job description.
- **Structured Output**: Generates a detailed proposal including an introduction, approach, timeline, deliverables, and pricing suggestions.
- **Skill Suggestions**: Recommends relevant skills to highlight for the job.
- **Tone Customization**: Adjust the tone of the proposal to be professional, casual, or enthusiastic.
- **Knowledge Base Integration**: Uses a knowledge base to provide sample job descriptions.

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn

### Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd proposal-pilot
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**

    Create a `.env.local` file in the root of your project and add your Google AI API key. You can get one from [Google AI Studio](https://aistudio.google.com/app/apikey).

    ```
    GOOGLE_API_KEY=your_api_key_here
    ```

    Refer to `.env.example` for the required variables.

### Running the Development Server

To start the development server, run:

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## How to Use

1.  Navigate to the homepage.
2.  Paste a job description into the text area.
3.  (Optional) Select a pre-filled sample job description from the dropdown.
4.  (Optional) Choose a tone for your proposal.
5.  Click "Generate Proposal".
6.  The generated proposal will appear on the right side. You can then copy the full proposal text, or just the Upwork-ready version.

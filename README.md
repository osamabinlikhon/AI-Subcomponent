# <img src="public/logo.svg" width="48" height="48" alt="AI-Subcomponent Logo"/> AI-Subcomponent

<div align="center">

**A comprehensive component library built on top of Ant Design X for AI-native applications**

[![GitHub stars](https://img.shields.io/github/stars/osamabinlikhon/AI-Subcomponent?style=flat-square)](https://github.com/osamabinlikhon/AI-Subcomponent/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/osamabinlikhon/AI-Subcomponent?style=flat-square)](https://github.com/osamabinlikhon/AI-Subcomponent/network)
[![GitHub issues](https://img.shields.io/github/issues/osamabinlikhon/AI-Subcomponent?style=flat-square)](https://github.com/osamabinlikhon/AI-Subcomponent/issues)
[![License](https://img.shields.io/github/license/osamabinlikhon/AI-Subcomponent?style=flat-square)](https://github.com/osamabinlikhon/AI-Subcomponent/blob/main/LICENSE)

**Built with React, TypeScript, Tailwind CSS, and Ant Design X**

</div>

---

## <img src="public/logo.svg" width="24" height="24" alt="Logo"/> Overview

AI-Subcomponent is a comprehensive component library built on top of **Ant Design X**, integrating the revolutionary **RICH paradigm** for building next-generation AI-native applications. This library provides pre-built, accessible, and highly customizable React components specifically designed for conversational AI interfaces.

Ant Design X is a comprehensive toolkit for AI applications, integrating a UI component library, streaming Markdown rendering engine, and AI SDK, providing developers with a complete toolchain for building next-generation AI-driven applications. AI-Subcomponent extends this foundation with additional components and integrations that accelerate AI application development.

### Key Features

- 🤖 **Built on Ant Design X** - Leverages the robust Ant Design system with AI-specific enhancements
- 🎨 **RICH Paradigm** - Implements Role, Intention, Conversation, and Hybrid UI principles
- ♿ **Accessibility First** - WCAG 2.1 AA compliant with comprehensive ARIA support
- 🎯 **TypeScript Ready** - Full type safety with intelligent code completion
- 🎨 **Tailwind CSS** - Flexible styling with design token integration
- 📦 **Modular** - Import only what you need for optimal bundle size

---

## <img src="public/logo.svg" width="24" height="24" alt="Logo"/> The RICH Paradigm

The RICH paradigm represents a foundational design theory developed by iterating across Ant Group's AI products. It provides a framework for creating superior AI interface solutions:

### **R** - Role
Defining AI's persona and presentation. Components help establish clear roles for AI entities, differentiating between user messages, AI responses, system messages, and various AI agents. Each role has distinct visual treatment while maintaining consistency.

### **I** - Intention
AI that understands and addresses user needs. Components facilitate intention expression through smart input fields, model selection, context awareness, and suggestion systems that help users articulate their needs effectively.

### **C** - Conversation
Ensuring AI communicates clearly. Components focus on transparent communication, displaying reasoning processes, providing source attributions, showing tool execution details, and maintaining clear conversation flows.

### **H** - Hybrid UI
Balancing 'chat' and 'do' functionalities. Components support seamless integration between conversational interfaces and traditional GUI elements, enabling rich interactions like code blocks, workflow visualizations, and interactive tool panels.

---

## <img src="public/logo.svg" width="24" height="24" alt="Logo"/> Ant Design X Integration

AI-Subcomponent is built on the foundation of Ant Design X's three core packages:

### @ant-design/x - Intelligent Interface Framework
A React UI library based on the Ant Design system, designed for AI-driven interfaces. Out-of-the-box smart conversation components, seamless API integration, and rapid smart interface development.

### @ant-design/x-markdown - High-performance Streaming Rendering Engine
An optimized Markdown rendering solution for streaming content, with powerful extension capabilities. Supports formulas, code highlighting, mermaid charts, and delivers excellent performance for smooth content display.

### @ant-design/x-sdk - AI Conversation Data Flow Management
Provides a complete set of tool APIs, out-of-the-box AI conversation data flow management, simplifying development and improving efficiency.

---

## <img src="public/logo.svg" width="24" height="24" alt="Logo"/> Installation

### Using npm

```bash
npm install ai-subcomponent
```

### Using pnpm

```bash
pnpm add ai-subcomponent
```

### Using yarn

```bash
yarn add ai-subcomponent
```

### Requirements

- React 18.0 or higher
- TypeScript 5.0 or higher
- Tailwind CSS 3.4 or higher
- Ant Design X (peer dependency)

---

## <img src="public/logo.svg" width="24" height="24" alt="Logo"/> Quick Start

```tsx
import { Conversation, Message, PromptInput } from 'ai-subcomponent';

function ChatInterface() {
  const [messages, setMessages] = useState([
    {
      id: '1',
      role: 'user',
      content: 'Hello, how can you help me?',
      timestamp: new Date(),
    },
    {
      id: '2',
      role: 'assistant',
      content: 'I can help you with various tasks including coding, analysis, and more.',
      timestamp: new Date(),
      status: 'complete',
    },
  ]);

  return (
    <div className="h-screen max-w-2xl mx-auto p-4">
      <Conversation messages={messages} />
      <PromptInput
        onSubmit={(value) => console.log('Submit:', value)}
        suggestions={['Help me write code', 'Analyze this data', 'Explain this concept']}
      />
    </div>
  );
}
```

---

## <img src="public/logo.svg" width="24" height="24" alt="Logo"/> Component Categories

### 🤖 Chatbot Components

Core building blocks for conversational AI interfaces implementing the Conversation aspect of the RICH paradigm.

| Component | Description |
|-----------|-------------|
| `Conversation` | Main chat interface container with auto-scroll and accessibility support |
| `Message` | Individual message rendering with role-based styling and status indicators |

### 💬 Input Components

Components for user input implementing the Intention aspect of the RICH paradigm.

| Component | Description |
|-----------|-------------|
| `PromptInput` | Advanced input with model selection, suggestions, and attachment support |
| `Suggestion` | Quick-reply chips that guide users toward effective queries |

### 📊 Display Components

Components for rendering AI-generated content implementing the Hybrid UI aspect.

| Component | Description |
|-----------|-------------|
| `CodeBlock` | Syntax-highlighted code with copy functionality |
| `Image` | AI-generated image display with actions |
| `Artifact` | Rich document/code display container |
| `Sources` | Source attribution for AI responses |
| `InlineCitation` | Collapsible source citations |

### ⏳ Loading Components

Components for feedback during AI operations implementing the Confirmation aspect.

| Component | Description |
|-----------|-------------|
| `Loader` | Animated loading indicators |
| `Shimmer` | Skeleton loading patterns |

### 🔧 Feedback Components

Components for user feedback and action confirmation.

| Component | Description |
|-----------|-------------|
| `Confirmation` | Tool execution approval workflow |
| `Tool` | Tool usage visualization |
| `Task` | Task completion tracking |

### 🔄 Workflow Components

Components for workflow visualization.

| Component | Description |
|-----------|-------------|
| `Canvas` | ReactFlow-style canvas for workflow |
| `Node` | Workflow node component |
| `Edge` | Workflow connection display |
| `Controls` | Canvas control elements |

---

## <img src="public/logo.svg" width="24" height="24" alt="Logo"/> Documentation

Full documentation is available in the [apps/docs](apps/docs/content/docs) directory:

- [Getting Started](apps/docs/content/docs/components/\(documentation\)/index.mdx)
- [Chatbot Components](apps/docs/content/docs/components/\(chatbot\)/index.mdx)
- [Input Components](apps/docs/content/docs/components/\(input\)/index.mdx)
- [Display Components](apps/docs/content/docs/components/\(display\)/index.mdx)
- [Loading Components](apps/docs/content/docs/components/\(loading\)/index.mdx)

---

## <img src="public/logo.svg" width="24" height="24" alt="Logo"/> Project Structure

```
ai-subcomponent/
├── apps/
│   └── docs/                  # Documentation site
├── components/
│   └── ai-subcomponent/       # Main component library
├── public/                    # Static assets
│   ├── logo.svg              # Main logo
│   └── favicon.svg           # Favicon
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

---

## <img src="public/logo.svg" width="24" height="24" alt="Logo"/> Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## <img src="public/logo.svg" width="24" height="24" alt="Logo"/> License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## <img src="public/logo.svg" width="24" height="24" alt="Logo"/> Author

**Osama Bin Likhon** - [@osamabinlikhon](https://github.com/osamabinlikhon)

- Email: osamabinlikhon@gmail.com
- Telegram: [@osamabinlikhon](https://t.me/osamabinlikhon)

---

<div align="center">

**Built with ❤️ using Ant Design X and the RICH Paradigm**

</div>

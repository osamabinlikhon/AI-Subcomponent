/**
 * AI-Subcomponent Library - Component Exports
 * 
 * Built on top of shadcn/ui with Ant Design's RICH paradigm integration
 * 
 * All components are exported individually for tree-shaking
 */

// Core Conversation Components
export { Conversation, default as ConversationDefault } from './conversation';
export { Message, default as MessageDefault } from './message';
export { PromptInput, default as PromptInputDefault } from './prompt-input';
export { Suggestion, default as SuggestionDefault } from './suggestion';

// AI Reasoning Components
export { Reasoning, default as ReasoningDefault } from './reasoning';
export { ChainOfThought, default as ChainOfThoughtDefault } from './chain-of-thought';

// Tool & Action Components
export { Tool, default as ToolDefault } from './tool';
export { Confirmation, default as ConfirmationDefault } from './confirmation';
export { Task, default as TaskDefault } from './task';

// Content Display Components
export { CodeBlock, default as CodeBlockDefault } from './code-block';
export { Image, default as ImageDefault } from './image';
export { Artifact, default as ArtifactDefault } from './artifact';
export { WebPreview, default as WebPreviewDefault } from './web-preview';

// Reference & Citation Components
export { Sources, default as SourcesDefault } from './sources';
export { InlineCitation, default as InlineCitationDefault } from './inline-citation';
export { Context, default as ContextDefault } from './context';

// Loading & Feedback Components
export { Loader, default as LoaderDefault } from './loader';
export { Shimmer, ShimmerText, ShimmerAvatar, ShimmerCard, default as ShimmerDefault } from './shimmer';

// Workflow Components
export { Canvas, default as CanvasDefault } from './canvas';
export { Node, default as NodeDefault } from './node';
export { Edge, default as EdgeDefault } from './edge';
export { Controls, default as ControlsDefault } from './controls';
export { Panel, default as PanelDefault } from './panel';
export { Toolbar, NODE_TYPES, default as ToolbarDefault } from './toolbar';
export { Connection, default as ConnectionDefault } from './connection';

// Additional Components
export { Plan, default as PlanDefault } from './plan';
export { Queue, default as QueueDefault } from './queue';
export { Checkpoint, default as CheckpointDefault } from './checkpoint';
export { ModelSelector, default as ModelSelectorDefault } from './model-selector';
export { OpenInChat, default as OpenInChatDefault } from './open-in-chat';

// Re-export utilities
export { cn } from './index';
export type { Message as MessageType, ConversationProps, MessageProps, PromptInputProps } from './index';

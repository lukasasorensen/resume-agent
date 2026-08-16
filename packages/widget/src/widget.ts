import type {
  ChatMessage,
  WidgetConfig,
  WidgetTheme,
} from "@resume-agent/contracts";
import {
  createChatHeaders,
  createChatRequest,
  createChatUrl,
  readChatResponse,
} from "./protocol.js";

export const RESUME_AGENT_TAG = "resume-agent-chat" as const;

export type ResumeAgentEventName =
  | "resume-agent:ready"
  | "resume-agent:request"
  | "resume-agent:response"
  | "resume-agent:error";

export interface ResumeAgentRequestDetail {
  message: string;
  conversationId: string;
}

export interface ResumeAgentResponseDetail {
  message: string;
  conversationId: string;
}

export interface ResumeAgentErrorDetail {
  error: Error;
  conversationId: string;
}

const HTMLElementBase: typeof HTMLElement =
  globalThis.HTMLElement ?? (class {} as typeof HTMLElement);

const styles = `
  :host {
    --ra-accent: #215e61;
    --ra-background: #edf5dd;
    --ra-foreground: #233d4d;
    --ra-muted: #477b76;
    --ra-radius: 12px;
    color: var(--ra-foreground);
    display: block;
    font: 400 16px/1.5 ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    width: 100%;
  }
  * { box-sizing: border-box; }
  button, textarea { font: inherit; }
  .shell {
    background: var(--ra-background);
    border: 1px solid color-mix(in srgb, var(--ra-foreground) 13%, transparent);
    border-radius: var(--ra-radius);
    box-shadow: 0 24px 70px -34px color-mix(in srgb, var(--ra-foreground) 48%, transparent);
    display: flex;
    flex-direction: column;
    height: 40rem;
    max-height: calc(100dvh - 2rem);
    min-height: 32rem;
    overflow: hidden;
  }
  header {
    align-items: center;
    border-bottom: 1px solid color-mix(in srgb, var(--ra-foreground) 11%, transparent);
    display: flex;
    justify-content: space-between;
    padding: 15px 20px;
  }
  .eyebrow {
    color: var(--ra-muted);
    display: block;
    font: 500 11px/1.3 ui-monospace, SFMono-Regular, Menlo, monospace;
    letter-spacing: .04em;
    margin-bottom: 3px;
  }
  [data-title] {
    display: block;
    font-size: 16px;
    font-weight: 650;
    letter-spacing: -.025em;
  }
  .new-chat {
    background: transparent;
    border: 1px solid color-mix(in srgb, var(--ra-foreground) 13%, transparent);
    border-radius: 7px;
    color: var(--ra-foreground);
    cursor: pointer;
    font-size: 13px;
    padding: 7px 10px;
  }
  .new-chat:hover { background: color-mix(in srgb, var(--ra-foreground) 5%, transparent); }
  .new-chat[hidden] { display: none; }
  .content { display: grid; flex: 1; min-height: 0; }
  .empty, .messages { grid-area: 1 / 1; }
  .empty {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 24px;
    text-align: center;
  }
  .mark {
    align-items: center;
    background: var(--ra-accent);
    border-radius: 10px;
    color: #f5fbe6;
    display: flex;
    font: 700 13px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
    height: 48px;
    justify-content: center;
    margin-bottom: 18px;
    width: 48px;
  }
  .empty h2 { font-size: 26px; letter-spacing: -.04em; line-height: 1.15; margin: 0; }
  .empty p { color: var(--ra-muted); font-size: 14px; margin: 10px 0 0; max-width: 34rem; }
  .messages {
    display: flex;
    flex-direction: column;
    gap: 18px;
    max-height: none;
    min-height: 0;
    padding: 24px 28px;
    overflow: auto;
    visibility: hidden;
  }
  .has-messages .empty { display: none; }
  .has-messages .messages { visibility: visible; }
  .message { border-radius: 0; line-height: 1.7; margin: 0; max-width: 100%; overflow-wrap: anywhere; padding: 2px 0; white-space: pre-wrap; }
  .message::before {
    color: var(--ra-muted);
    display: block;
    font: 500 10px/1.3 ui-monospace, SFMono-Regular, Menlo, monospace;
    letter-spacing: .05em;
    margin-bottom: 6px;
    text-transform: uppercase;
  }
  .user {
    align-self: flex-end;
    background: var(--ra-accent);
    border-radius: 10px 10px 3px 10px;
    color: #f5fbe6;
    max-width: 82%;
    padding: 10px 13px;
  }
  .user::before { color: color-mix(in srgb, #f5fbe6 76%, transparent); content: "You"; }
  .assistant { align-self: stretch; background: transparent; }
  .assistant::before { content: "Assistant"; }
  .status { color: var(--ra-muted); font-size: 12px; margin: 0; min-height: 18px; padding: 0 20px; text-align: center; }
  .suggestions { display: grid; gap: 7px; grid-template-columns: repeat(3, minmax(0, 1fr)); padding: 8px 20px 0; }
  .has-messages .suggestions, .suggestions:empty { display: none; }
  .suggestion {
    background: color-mix(in srgb, var(--ra-background) 92%, var(--ra-foreground));
    border-color: color-mix(in srgb, var(--ra-foreground) 13%, transparent);
    border-radius: 7px;
    color: var(--ra-muted);
    cursor: pointer;
    font-size: 11px;
    line-height: 1.45;
    padding: 9px 10px;
    text-align: left;
    transition: transform .18s ease, border-color .18s ease;
  }
  .suggestion:hover { border-color: color-mix(in srgb, var(--ra-accent) 55%, transparent); transform: translateY(-2px); }
  form {
    background: color-mix(in srgb, var(--ra-background) 92%, var(--ra-foreground));
    border: 1px solid color-mix(in srgb, var(--ra-foreground) 14%, transparent);
    border-radius: 9px;
    display: block;
    margin: 10px 20px 20px;
    padding: 10px 11px 9px;
  }
  form:focus-within { border-color: color-mix(in srgb, var(--ra-accent) 65%, transparent); }
  .sr-only { clip: rect(0, 0, 0, 0); clip-path: inset(50%); height: 1px; overflow: hidden; position: absolute; white-space: nowrap; width: 1px; }
  textarea {
    background: transparent;
    border: 0;
    border-radius: 0;
    color: var(--ra-foreground);
    display: block;
    max-height: 128px;
    min-height: 48px;
    outline: 0;
    padding: 3px 2px 8px;
    resize: none;
    width: 100%;
  }
  textarea::placeholder { color: color-mix(in srgb, var(--ra-muted) 78%, transparent); }
  .form-footer { align-items: center; border-top: 1px solid color-mix(in srgb, var(--ra-foreground) 11%, transparent); display: flex; justify-content: space-between; padding-top: 8px; }
  .hint { color: var(--ra-muted); font-size: 10px; }
  .submit { background: var(--ra-accent); border: 0; border-radius: 7px; color: #f5fbe6; cursor: pointer; font-size: 12px; min-height: 34px; min-width: 56px; padding: 7px 10px; }
  button:disabled, textarea:disabled { cursor: not-allowed; opacity: .58; }
  button:focus-visible, textarea:focus-visible {
    outline: 2px solid color-mix(in srgb, var(--ra-accent) 60%, transparent);
    outline-offset: 2px;
  }
  @media (max-width: 560px) {
    .shell { height: 38rem; }
    header { padding: 14px 16px; }
    .messages { padding: 20px 18px; }
    .suggestions { grid-template-columns: 1fr; padding-inline: 16px; }
    form { margin: 10px 16px 16px; }
    .hint { display: none; }
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      scroll-behavior: auto !important;
      transition-duration: 0.01ms !important;
    }
  }
`;

function newConversationId(): string {
  return (
    globalThis.crypto?.randomUUID?.() ??
    `resume-agent-${Date.now()}-${Math.random().toString(36).slice(2)}`
  );
}

function parseSuggestions(value: string | null): string[] {
  if (!value) return [];
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return value
      .split("|")
      .map((item) => item.trim())
      .filter(Boolean);
  }
}

function parseTheme(value: string | null): WidgetTheme | undefined {
  if (!value) return undefined;
  try {
    const parsed: unknown = JSON.parse(value);
    return parsed && typeof parsed === "object"
      ? (parsed as WidgetTheme)
      : undefined;
  } catch {
    return undefined;
  }
}

export class ResumeAgentElement extends HTMLElementBase {
  static observedAttributes = [
    "gateway-url",
    "title",
    "placeholder",
    "suggestions",
    "credentials",
    "theme",
  ];

  #config: Partial<WidgetConfig> = {};
  #messages: ChatMessage[] = [];
  #conversationId = newConversationId();
  #requestController?: AbortController;
  #listenersController?: AbortController;
  #initialized = false;

  get config(): Partial<WidgetConfig> {
    return { ...this.#config };
  }

  set config(value: Partial<WidgetConfig>) {
    this.#config = { ...value };
    this.#renderConfig();
  }

  get gatewayUrl(): string {
    return this.#config.gatewayUrl ?? this.getAttribute("gateway-url") ?? "";
  }

  set gatewayUrl(value: string) {
    this.#config.gatewayUrl = value;
    this.#renderConfig();
  }

  get suggestions(): string[] {
    return (
      this.#config.suggestions ??
      parseSuggestions(this.getAttribute("suggestions"))
    );
  }

  set suggestions(value: string[]) {
    this.#config.suggestions = [...value];
    this.#renderConfig();
  }

  get theme(): WidgetTheme | undefined {
    return this.#config.theme ?? parseTheme(this.getAttribute("theme"));
  }

  set theme(value: WidgetTheme | undefined) {
    this.#config.theme = value;
    this.#renderConfig();
  }

  connectedCallback(): void {
    if (!this.shadowRoot) this.#createDom();
    this.#bind();
    this.#renderConfig();
    if (!this.#initialized) {
      this.#initialized = true;
      queueMicrotask(() => this.#emit("resume-agent:ready", undefined));
    }
  }

  disconnectedCallback(): void {
    this.#listenersController?.abort();
    this.#requestController?.abort();
  }

  attributeChangedCallback(): void {
    this.#renderConfig();
  }

  cancel(): void {
    this.#requestController?.abort();
  }

  reset(): void {
    this.cancel();
    this.#messages = [];
    this.#conversationId = newConversationId();
    this.#messagesElement?.replaceChildren();
    if (this.#inputElement) this.#inputElement.value = "";
    this.#shellElement?.classList.remove("has-messages");
    if (this.#resetElement) this.#resetElement.hidden = true;
    this.#setStatus("");
  }

  focusInput(): void {
    this.#inputElement?.focus();
  }

  get #titleElement(): HTMLElement | null {
    return this.shadowRoot?.querySelector("[data-title]") ?? null;
  }

  get #messagesElement(): HTMLElement | null {
    return this.shadowRoot?.querySelector("[data-messages]") ?? null;
  }

  get #statusElement(): HTMLElement | null {
    return this.shadowRoot?.querySelector("[data-status]") ?? null;
  }

  get #suggestionsElement(): HTMLElement | null {
    return this.shadowRoot?.querySelector("[data-suggestions]") ?? null;
  }

  get #formElement(): HTMLFormElement | null {
    return this.shadowRoot?.querySelector("form") ?? null;
  }

  get #inputElement(): HTMLTextAreaElement | null {
    return this.shadowRoot?.querySelector("textarea") ?? null;
  }

  get #submitElement(): HTMLButtonElement | null {
    return this.shadowRoot?.querySelector("[data-submit]") ?? null;
  }

  get #resetElement(): HTMLButtonElement | null {
    return this.shadowRoot?.querySelector("[data-reset]") ?? null;
  }

  get #shellElement(): HTMLElement | null {
    return this.shadowRoot?.querySelector(".shell") ?? null;
  }

  #createDom(): void {
    const root = this.attachShadow({ mode: "open" });
    const style = document.createElement("style");
    style.textContent = styles;
    const shell = document.createElement("section");
    shell.className = "shell";
    shell.setAttribute("aria-label", "Resume assistant chat");
    shell.innerHTML = `
      <header>
        <div><span class="eyebrow">Interactive resume</span><strong data-title></strong></div>
        <button class="new-chat" data-reset hidden type="button">New chat</button>
      </header>
      <div class="content">
        <div class="empty">
          <div class="mark" aria-hidden="true">AI</div>
          <h2>Ask about this resume</h2>
          <p>Explore experience, skills, projects, and the work behind them.</p>
        </div>
        <div class="messages" data-messages role="log" aria-live="polite" aria-relevant="additions"></div>
      </div>
      <p class="status" data-status role="status" aria-live="polite"></p>
      <div class="suggestions" data-suggestions aria-label="Suggested questions"></div>
      <form>
        <label class="sr-only" for="resume-agent-input">Message the resume assistant</label>
        <textarea id="resume-agent-input" maxlength="2000" rows="2"></textarea>
        <div class="form-footer">
          <span class="hint">Enter to send · Shift + Enter for a new line</span>
          <button class="submit" data-submit type="submit">Send</button>
        </div>
      </form>
    `;
    root.append(style, shell);
  }

  #bind(): void {
    this.#listenersController?.abort();
    this.#listenersController = new AbortController();
    const signal = this.#listenersController.signal;
    this.#formElement?.addEventListener(
      "submit",
      (event) => {
        event.preventDefault();
        void this.#submit();
      },
      { signal },
    );
    this.#inputElement?.addEventListener(
      "keydown",
      (event) => {
        if (event.key === "Enter" && !event.shiftKey) {
          event.preventDefault();
          this.#formElement?.requestSubmit();
        }
      },
      { signal },
    );
    this.#resetElement?.addEventListener("click", () => this.reset(), {
      signal,
    });
  }

  #renderConfig(): void {
    if (!this.shadowRoot) return;
    const title =
      this.#config.title ??
      this.getAttribute("title") ??
      "Ask about this resume";
    const placeholder =
      this.#config.placeholder ??
      this.getAttribute("placeholder") ??
      "Ask about experience, skills, or projects…";
    const credentials =
      this.#config.credentials ??
      (this.getAttribute("credentials") as RequestCredentials | null);
    if (credentials) this.#config.credentials = credentials;
    if (this.#titleElement) this.#titleElement.textContent = title;
    if (this.#inputElement) this.#inputElement.placeholder = placeholder;

    const theme = this.theme;
    const themeProperties: Array<[keyof WidgetTheme, string]> = [
      ["accent", "--ra-accent"],
      ["background", "--ra-background"],
      ["foreground", "--ra-foreground"],
      ["muted", "--ra-muted"],
      ["radius", "--ra-radius"],
    ];
    for (const [key, property] of themeProperties) {
      const value = theme?.[key];
      if (value) this.style.setProperty(property, value);
      else this.style.removeProperty(property);
    }

    const suggestions = this.#suggestionsElement;
    suggestions?.replaceChildren();
    for (const text of this.suggestions) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "suggestion";
      button.textContent = text;
      button.addEventListener(
        "click",
        () => {
          if (this.#inputElement) this.#inputElement.value = text;
          this.focusInput();
        },
        { signal: this.#listenersController?.signal },
      );
      suggestions?.append(button);
    }
  }

  async #submit(): Promise<void> {
    const input = this.#inputElement;
    const message = input?.value.trim() ?? "";
    if (!message || this.#requestController) return;
    if (!this.gatewayUrl) {
      this.#handleError(new Error("gatewayUrl is required."));
      return;
    }

    input!.value = "";
    this.#appendMessage("user", message);
    this.#messages.push({
      role: "user",
      parts: [{ type: "text", text: message }],
    });
    const assistantElement = this.#appendMessage("assistant", "");
    this.#setBusy(true);
    this.#setStatus("Thinking…");
    this.#emit("resume-agent:request", {
      message,
      conversationId: this.#conversationId,
    } satisfies ResumeAgentRequestDetail);

    const controller = new AbortController();
    this.#requestController = controller;
    let responseText = "";
    try {
      const response = await fetch(createChatUrl(this.gatewayUrl), {
        method: "POST",
        credentials: this.#config.credentials ?? "same-origin",
        headers: createChatHeaders(this.#config.headers),
        body: JSON.stringify(
          createChatRequest(this.#conversationId, this.#messages),
        ),
        signal: controller.signal,
      });
      responseText = await readChatResponse(response, (text) => {
        responseText += text;
        assistantElement.textContent = responseText;
        this.#messagesElement?.scrollTo({
          top: this.#messagesElement.scrollHeight,
        });
      });
      this.#messages.push({
        role: "assistant",
        parts: [{ type: "text", text: responseText }],
      });
      this.#setStatus("");
      this.#emit("resume-agent:response", {
        message: responseText,
        conversationId: this.#conversationId,
      } satisfies ResumeAgentResponseDetail);
    } catch (error) {
      assistantElement.remove();
      if (controller.signal.aborted) {
        this.#setStatus("Request cancelled.");
      } else {
        this.#handleError(
          error instanceof Error ? error : new Error("Chat request failed."),
        );
      }
    } finally {
      this.#requestController = undefined;
      this.#setBusy(false);
    }
  }

  #appendMessage(
    role: "user" | "assistant",
    text: string,
  ): HTMLParagraphElement {
    const element = document.createElement("p");
    element.className = `message ${role}`;
    element.setAttribute(
      "aria-label",
      role === "user" ? "You" : "Resume assistant",
    );
    element.textContent = text;
    this.#messagesElement?.append(element);
    this.#shellElement?.classList.add("has-messages");
    if (this.#resetElement) this.#resetElement.hidden = false;
    this.#messagesElement?.scrollTo({
      top: this.#messagesElement.scrollHeight,
    });
    return element;
  }

  #setBusy(busy: boolean): void {
    if (this.#inputElement) this.#inputElement.disabled = busy;
    if (this.#submitElement) {
      this.#submitElement.disabled = false;
      this.#submitElement.textContent = busy ? "Stop" : "Send";
      this.#submitElement.onclick = busy ? () => this.cancel() : null;
      this.#submitElement.type = busy ? "button" : "submit";
    }
  }

  #setStatus(message: string): void {
    if (this.#statusElement) this.#statusElement.textContent = message;
  }

  #handleError(error: Error): void {
    this.#setStatus(error.message);
    this.#emit("resume-agent:error", {
      error,
      conversationId: this.#conversationId,
    } satisfies ResumeAgentErrorDetail);
  }

  #emit(name: ResumeAgentEventName, detail: unknown): void {
    this.dispatchEvent(
      new CustomEvent(name, {
        bubbles: true,
        composed: true,
        detail,
      }),
    );
  }
}

export function defineResumeAgentElement(
  registry: CustomElementRegistry | undefined = globalThis.customElements,
): void {
  if (registry && !registry.get(RESUME_AGENT_TAG)) {
    registry.define(RESUME_AGENT_TAG, ResumeAgentElement);
  }
}

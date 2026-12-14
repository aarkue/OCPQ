import "$/globals.css";
import "$/index.css";
import "@r4pm/components/ui/styles.css";
import { invoke } from "@tauri-apps/api/core";
import { check } from "@tauri-apps/plugin-updater";
import React from "react";
import ReactDOM from "react-dom/client";
import { BackendProviderContext, createBackendProvider } from "$/BackendProviderContext";
import { createTauriBackend } from "$/bindings/tauri-backend";
import { installPinchBridge } from "$/lib/pinch-bridge";
import { MainRouterProvider } from "$/router";

/** The desktop backend is the shared tauri transport plus the updater. The updater stays here
 *  (not in `bindings/tauri-backend.ts`) since `frontend/` typechecks without the tauri package. */
const backend = {
	...createBackendProvider(createTauriBackend()),
	"check-for-updates": () => check(),
	"llm-fetch": llmFetch,
};

/** Sends a request of the blueprint assistant through `llm_request`. The answer arrives in one
 *  piece, and Stop only stops waiting for it. */
async function llmFetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
	const signal = init?.signal;
	const call = invoke<{ status: number; body: string }>("llm_request", {
		url: String(input),
		method: init?.method ?? "GET",
		headers: (init?.headers ?? {}) as Record<string, string>,
		body: typeof init?.body === "string" ? init.body : undefined,
	});
	const aborted = new Promise<never>((_, reject) => {
		if (signal?.aborted) reject(new DOMException("Aborted", "AbortError"));
		signal?.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")));
	});
	const r = await Promise.race([call, aborted]);
	return new Response(r.body, { status: r.status });
}

installPinchBridge();

const root = document.getElementById("root");
if (root === null) {
	throw new Error("no #root element to mount into");
}

ReactDOM.createRoot(root).render(
	<React.StrictMode>
		<BackendProviderContext.Provider value={backend}>
			<MainRouterProvider />
		</BackendProviderContext.Provider>
	</React.StrictMode>,
);

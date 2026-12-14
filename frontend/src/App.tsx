import { QueryClient, QueryClientProvider, useQueryClient } from "@tanstack/react-query";
import { useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from "react";
import toast from "react-hot-toast";
import {
	BsFileEarmarkBreak,
	BsFiletypeCsv,
	BsFiletypeJson,
	BsFiletypeSql,
	BsFiletypeXml,
} from "react-icons/bs";
import { LuFileArchive, LuFileSpreadsheet, LuFileUp } from "react-icons/lu";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import "./App.css";
import {
	type BackendProvider,
	BackendProviderContext,
	getAPIServerBackendProvider,
} from "./BackendProviderContext";
import { BackendModeDialog } from "./components/backend/BackendModeDialog";
import CommandPalette from "./components/CommandPalette";
import { AreaRail, TopBar } from "./components/layout/AppChrome";
import { areaOfPathname } from "./components/layout/areas";
import { OcelDropzone } from "./components/ocel/OcelDropzone";
import { OcelFilePicker } from "./components/ocel/OcelFilePicker";
import { OcelSelector } from "./components/ocel/OcelSelector";
import { ElementInfoContext, type ElementRef } from "./ElementInfo";
import { useBackend } from "./hooks/useBackend";
import { useOcelAvailable } from "./hooks/useOcelAvailable";
import { useOcelInfoQuery } from "./hooks/useOcelInfo";
import { InfoSheetContext, type InfoSheetState } from "./InfoSheet";
import InfoSheetViewer from "./InfoSheetViewer";
import Inspector from "./inspector/Inspector";
import { InspectorContext } from "./inspector/InspectorContext";
import {
	inspectorReducer,
	loadInspector,
	type PinTarget,
	saveInspector,
} from "./inspector/inspector-state";
import { clearLatestEvaluations } from "./inspector/latest-evaluations";
import type { OCPQJobOptions } from "./types/generated/OCPQJobOptions";
import type { OCELInfo } from "./types/ocel";

const INSPECTOR_STORAGE_KEY = "ocpq-inspector";
const queryClient = new QueryClient();

function App() {
	const [backendMode, setBackendMode] = useState<"local" | "hpc">("local");
	const ownBackend = useContext(BackendProviderContext);
	const [hpcOptions, setHpcOptions] = useState<OCPQJobOptions>({
		cpus: 4,
		hours: 0.5,
		port: "3300",
		binaryPath: "",
		relayAddr: "",
	});

	const innerBackend = useMemo<BackendProvider>(() => {
		if (backendMode === "local") {
			return ownBackend;
		}
		return {
			...getAPIServerBackendProvider(`http://localhost:${hpcOptions.port}`),
			"hpc/login": ownBackend["hpc/login"],
			"hpc/start": ownBackend["hpc/start"],
			"hpc/job-status": ownBackend["hpc/job-status"],
			"download-blob": ownBackend["download-blob"],
		} satisfies BackendProvider;
	}, [backendMode, ownBackend, hpcOptions.port]);

	return (
		<QueryClientProvider client={queryClient}>
			<BackendProviderContext.Provider value={innerBackend}>
				<InnerApp>
					<BackendModeDialog
						backendMode={backendMode}
						setBackendMode={setBackendMode}
						hpcOptions={hpcOptions}
						setHpcOptions={setHpcOptions}
					/>
				</InnerApp>
			</BackendProviderContext.Provider>
		</QueryClientProvider>
	);
}

function InnerApp({ children }: { children?: React.ReactNode }) {
	const [loading, setLoading] = useState(false);
	const location = useLocation();
	const navigate = useNavigate();
	const isAtRoot = location.pathname === "/";
	const backend = useBackend();
	const queryClient = useQueryClient();

	const ocelInfoQuery = useOcelInfoQuery();
	const availableOcelsQuery = useOcelAvailable();

	const ocelInfo = ocelInfoQuery.data ?? undefined;
	// The query resolving at all is the liveness signal: it succeeds with null when the backend is
	// reachable but no log is loaded yet, and only fails when the backend cannot be reached.
	const backendAvailable = ocelInfoQuery.isSuccess;
	const availableOcels = availableOcelsQuery.data ?? [];

	const [inspector, dispatchInspector] = useReducer(inspectorReducer, undefined, () => {
		try {
			return loadInspector(localStorage.getItem(INSPECTOR_STORAGE_KEY));
		} catch {
			return loadInspector(null);
		}
	});
	useEffect(() => {
		try {
			localStorage.setItem(INSPECTOR_STORAGE_KEY, saveInspector(inspector));
		} catch {
			// Storage can be unavailable (private mode, quota). The board then lasts only for this session.
		}
	}, [inspector]);
	const [paletteOpen, setPaletteOpen] = useState(false);
	useEffect(() => {
		const onKey = (ev: KeyboardEvent) => {
			if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "k") {
				ev.preventDefault();
				setPaletteOpen(true);
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);

	const page = areaOfPathname(location.pathname)?.to ?? "/";
	// The pin callbacks stay stable for the contexts below and read the page at call time.
	const pageRef = useRef(page);
	pageRef.current = page;
	const pinElement = useCallback((el: ElementRef) => {
		if ("id" in el.req) {
			dispatchInspector({
				type: "pin",
				target: { kind: "element", type: el.type, id: el.req.id },
				page: pageRef.current,
			});
		}
	}, []);
	const elementInfoContext = useMemo(
		() => ({
			showElementInfo: (el: ElementRef | undefined) => el !== undefined && pinElement(el),
			openElementSearch: () => setPaletteOpen(true),
		}),
		[pinElement],
	);
	const inspectorContext = useMemo(
		() => ({
			pin: (target: PinTarget) => dispatchInspector({ type: "pin", target, page: pageRef.current }),
			unpin: (key: string) => dispatchInspector({ type: "unpin", key }),
		}),
		[],
	);

	const setOcelInfoAndNavigate = useCallback(
		(info: OCELInfo | undefined) => {
			dispatchInspector({ type: "reset-pins" });
			clearLatestEvaluations();
			queryClient.setQueryData<OCELInfo | undefined>(["ocel", "info"], info);
			queryClient.invalidateQueries({ queryKey: ["ocel"] });
			if (info !== undefined) {
				navigate("/ocel-info");
			}
		},
		[queryClient, navigate],
	);

	const [infoSheet, setInfoSheet] = useState<InfoSheetState>();

	// Handle initial files (Tauri)
	useEffect(() => {
		if (backend["ocel/get-initial-files"]) {
			backend["ocel/get-initial-files"]().then((res) => {
				if (res.length > 0 && backend["ocel/picker"]) {
					const path = res[0];
					setLoading(true);
					toast
						.promise(backend["ocel/picker"](path), {
							loading: "Loading OCEL2...",
							success: "Imported OCEL2",
							error: (e) => `Failed to load OCEL2\n${String(e)}`,
						})
						.then(setOcelInfoAndNavigate)
						.finally(() => setLoading(false));
				}
			});
		}
	}, [backend, setOcelInfoAndNavigate]);

	// Drag-drop listener for Tauri
	const locationRef = useRef(location);
	locationRef.current = location;
	const loadingRef = useRef(loading);
	loadingRef.current = loading;
	useEffect(() => {
		if (!backend["drag-drop-listener"] || !backend["ocel/picker"]) return;

		let cancelled = false;
		let unregister: (() => unknown) | undefined;

		backend["drag-drop-listener"]((e) => {
			if (cancelled || loadingRef.current) return;
			const isOnBlueprintEditor = locationRef.current.pathname.startsWith("/data-extraction/");

			if (e.type === "enter") {
				const path = e.paths[0] ?? "";
				const isCsv = path.endsWith(".csv");
				const isSqlite = path.endsWith(".sqlite") || path.endsWith(".db");
				const routeAsDataSource = (isCsv || isSqlite) && isOnBlueprintEditor;

				if (routeAsDataSource) {
					toast(
						<p className="text-md font-medium flex items-center gap-x-1">
							<BsFiletypeSql size={24} className="text-blue-600" />
							Drop to add as data source
						</p>,
						{
							position: "bottom-center",
							style: { marginBottom: "1rem" },
							id: "ocel-drop-hint",
						},
					);
				} else {
					const isZip = path.endsWith(".zip");
					const isOcel =
						path.endsWith(".json") || path.endsWith(".xml") || isSqlite || isCsv || isZip;
					const isXes = path.endsWith(".xes") || path.endsWith(".xes.gz");

					if (isOcel || isXes) {
						const Icon = path.endsWith(".json")
							? BsFiletypeJson
							: path.endsWith(".xml")
								? BsFiletypeXml
								: isSqlite
									? BsFiletypeSql
									: isCsv
										? BsFiletypeCsv
										: isZip
											? LuFileArchive
											: BsFileEarmarkBreak;

						toast(
							<p className="text-md font-medium flex items-center gap-x-1">
								<Icon size={24} className="text-green-600" />
								Drop to load {isXes ? "XES " : ""}as OCEL dataset
							</p>,
							{
								position: "bottom-center",
								style: { marginBottom: "1rem" },
								id: "ocel-drop-hint",
							},
						);
					}
				}
			}

			if (e.type === "drop") {
				const sourceType = (path: string) =>
					path.endsWith(".csv")
						? "csv"
						: path.endsWith(".sqlite") || path.endsWith(".db")
							? "sqlite"
							: undefined;
				// Every dropped data source joins the open blueprint; a log is loaded one at a time.
				const sources = isOnBlueprintEditor ? e.paths.filter((path) => sourceType(path)) : [];
				const path = e.paths[0];

				if (sources.length > 0) {
					for (const source of sources) {
						window.dispatchEvent(
							new CustomEvent("data-source-file-drop", {
								detail: { path: source, type: sourceType(source) },
							}),
						);
					}
				} else if (path !== undefined) {
					setLoading(true);
					toast
						.promise(backend["ocel/picker"]!(path), {
							loading: "Loading OCEL2...",
							success: "Imported OCEL2",
							error: (e) => `Failed to load OCEL2\n${String(e)}`,
						})
						.then(setOcelInfoAndNavigate)
						.finally(() => setLoading(false));
				}
			}
		}).then((unreg) => {
			if (cancelled) {
				unreg();
			} else {
				unregister = unreg;
			}
		});

		return () => {
			cancelled = true;
			unregister?.();
		};
	}, [backend, setOcelInfoAndNavigate]);

	function handleFileUpload(file: File) {
		if (!backend["ocel/upload"]) {
			console.warn("No ocel/upload available!");
			return;
		}

		setLoading(true);
		const isXes = file.name.endsWith(".xes") || file.name.endsWith(".xes.gz");

		if (isXes && backend["ocel/upload-from-xes"]) {
			toast
				.promise(backend["ocel/upload-from-xes"](file), {
					loading: "Importing XES as OCEL...",
					success: "Imported XES as OCEL",
					error: "Failed to import XES as OCEL",
				})
				.then((info) => setOcelInfoAndNavigate(info ?? undefined))
				.finally(() => setLoading(false));
		} else {
			toast
				.promise(backend["ocel/upload"](file), {
					loading: "Importing OCEL...",
					success: "Imported OCEL",
					error: "Failed to import OCEL",
				})
				.then((info) => setOcelInfoAndNavigate(info ?? undefined))
				.finally(() => setLoading(false));
		}
	}

	const showAvailableOcels = availableOcels.length > 0 && backend["ocel/available"] !== undefined;

	return (
		<InfoSheetContext.Provider
			value={{ infoSheetState: infoSheet, setInfoSheetState: setInfoSheet }}
		>
			<ElementInfoContext.Provider value={elementInfoContext}>
				<InspectorContext.Provider value={inspectorContext}>
					<div className="max-w-full overflow-hidden h-screen flex flex-col">
						<TopBar
							ocelInfo={ocelInfo}
							backendAvailable={backendAvailable}
							onOpenSearch={() => setPaletteOpen(true)}
						>
							{children}
						</TopBar>
						<div className="flex flex-1 min-h-0">
							<AreaRail ocelLoaded={ocelInfo !== undefined} />
							<div className="flex-1 min-w-0 px-4 overflow-auto py-4">
								{isAtRoot && (
									<div className="text-center">
										<h2 className="text-4xl font-black mb-2">Load a Dataset</h2>
										<p className="text-xl text-muted-foreground mb-1">
											OCPQ supports all OCEL 2.0 file formats (XML, JSON, SQLite, CSV, ZIP)
										</p>
										<p className="text-sm text-muted-foreground mb-6">
											XES/XES.GZ files are also supported and are interpreted with the single object
											type <span className="font-mono italic">Case</span>.
										</p>
										<div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
											<div className="flex flex-col items-center rounded-lg border-2 border-green-300/40 bg-green-300/10 p-6">
												<div className="mb-1 flex items-center justify-center gap-2">
													<LuFileUp className="text-green-700" size={22} />
													<h3 className="text-xl font-bold">Select an Event Log</h3>
												</div>
												<p className="mb-4 text-sm text-muted-foreground">
													Already have a single OCEL or XES file? Load it directly.
												</p>
												<div className="flex w-full flex-1 flex-col items-center justify-center gap-2">
													<OcelFilePicker
														loading={loading}
														setLoading={setLoading}
														onOcelLoaded={setOcelInfoAndNavigate}
													/>
													{showAvailableOcels && (
														<OcelSelector
															availableOcels={availableOcels}
															loading={loading}
															setLoading={setLoading}
															onOcelLoaded={setOcelInfoAndNavigate}
														/>
													)}
													<OcelDropzone
														loading={loading}
														setLoading={setLoading}
														onFileSelect={handleFileUpload}
														onOcelLoaded={setOcelInfoAndNavigate}
													/>
												</div>
											</div>
											<Link
												to="/data-extraction"
												className="group flex h-full flex-col items-center justify-center rounded-lg border-2 border-blue-300/40 bg-blue-300/10 p-6 text-center transition-colors hover:border-blue-400 hover:bg-blue-300/30"
											>
												<div className="mb-1 flex items-center justify-center gap-2">
													<LuFileSpreadsheet className="text-blue-700" size={22} />
													<h3 className="text-xl font-bold">Extract from Tables</h3>
												</div>
												<p className="text-sm text-muted-foreground">
													Source an Object-Centric Event Log from CSV, XLSX, or Parquet files, or a
													connected database (PostgreSQL, SQLite, DuckDB).
												</p>
											</Link>
										</div>
									</div>
								)}
								<Outlet />
							</div>
							{ocelInfo !== undefined && (
								<Inspector board={inspector} dispatch={dispatchInspector} page={page} />
							)}
						</div>
					</div>
					<InfoSheetViewer />
					<CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
				</InspectorContext.Provider>
			</ElementInfoContext.Provider>
		</InfoSheetContext.Provider>
	);
}

export default App;

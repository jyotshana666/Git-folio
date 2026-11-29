(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/app/readme-builder/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ReadmeBuilderPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-query/build/modern/useQuery.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-text.mjs [app-client] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/copy.mjs [app-client] (ecmascript) <export default as Copy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/external-link.mjs [app-client] (ecmascript) <export default as ExternalLink>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/eye.mjs [app-client] (ecmascript) <export default as Eye>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$git$2d$branch$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GitBranch$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/git-branch.mjs [app-client] (ecmascript) <export default as GitBranch>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/log-out.mjs [app-client] (ecmascript) <export default as LogOut>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs [app-client] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.mjs [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$exclamation$2d$point$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs [app-client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/globe.mjs [app-client] (ecmascript) <export default as Globe>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs [app-client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs [app-client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$store$2f$use$2d$github$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/client/store/use-github-store.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$github$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/client/lib/github.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$components$2f$ui$2f$checkbox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/client/components/ui/checkbox.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/client/components/ui/badge.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$components$2f$markdown$2d$preview$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/client/components/markdown-preview.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$components$2f$ui$2f$toaster$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/client/components/ui/toaster.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$readme$2d$generator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/client/lib/readme-generator.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$readme$2d$github$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/client/lib/readme-github.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/client/lib/utils.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
;
;
;
;
;
function ReadmeBuilderPage() {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const { token, user, repos, folders, ossRepoIds, hasHydrated, logout, setUser, setRepos } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$store$2f$use$2d$github$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGitHubStore"])();
    // Guard
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ReadmeBuilderPage.useEffect": ()=>{
            if (!hasHydrated) return;
            if (!token) router.replace('/');
        }
    }["ReadmeBuilderPage.useEffect"], [
        hasHydrated,
        token,
        router
    ]);
    // user is not persisted — re-fetch if token exists but user is null
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            'github-user',
            token
        ],
        enabled: !!token && !user,
        queryFn: {
            "ReadmeBuilderPage.useQuery": async ()=>{
                const u = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$github$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchAuthUser"])(token);
                setUser(u);
                return u;
            }
        }["ReadmeBuilderPage.useQuery"]
    });
    // repos are not persisted — re-fetch if token exists but store is empty
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            'github-repos',
            token
        ],
        enabled: !!token && repos.length === 0,
        queryFn: {
            "ReadmeBuilderPage.useQuery": async ()=>{
                const fetched = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$github$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchAllRepos"])(token);
                setRepos(fetched);
                return fetched;
            }
        }["ReadmeBuilderPage.useQuery"]
    });
    // ── Folder / repo selection state ──────────────────────────────────────────
    const [folderStates, setFolderStates] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    // Initialise folderStates when folders or repos load
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ReadmeBuilderPage.useEffect": ()=>{
            setFolderStates(folders.map({
                "ReadmeBuilderPage.useEffect": (f)=>{
                    const repoStates = {};
                    f.repoIds.forEach({
                        "ReadmeBuilderPage.useEffect": (rid)=>{
                            const repo = repos.find({
                                "ReadmeBuilderPage.useEffect.repo": (r)=>r.id === rid
                            }["ReadmeBuilderPage.useEffect.repo"]);
                            // Private repos default to excluded; unresolved ids default to false
                            repoStates[rid] = repo ? repo.visibility === 'public' : false;
                        }
                    }["ReadmeBuilderPage.useEffect"]);
                    return {
                        folderId: f.id,
                        folderName: f.name,
                        included: true,
                        expanded: true,
                        repoStates
                    };
                }
            }["ReadmeBuilderPage.useEffect"]));
        // Re-run when folders or repos change (repos arrive after folders on fresh load)
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["ReadmeBuilderPage.useEffect"], [
        folders,
        repos
    ]);
    function toggleFolder(folderId) {
        setFolderStates((prev)=>prev.map((fs)=>fs.folderId === folderId ? {
                    ...fs,
                    included: !fs.included
                } : fs));
    }
    function toggleFolderExpanded(folderId) {
        setFolderStates((prev)=>prev.map((fs)=>fs.folderId === folderId ? {
                    ...fs,
                    expanded: !fs.expanded
                } : fs));
    }
    function toggleRepo(folderId, repoId, isPrivate) {
        if (isPrivate) return; // private repos cannot be toggled
        setFolderStates((prev)=>prev.map((fs)=>{
                if (fs.folderId !== folderId) return fs;
                return {
                    ...fs,
                    repoStates: {
                        ...fs.repoStates,
                        [repoId]: !fs.repoStates[repoId]
                    }
                };
            }));
    }
    // ── Derived: selected sections for generator ───────────────────────────────
    const selectedSections = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ReadmeBuilderPage.useMemo[selectedSections]": ()=>{
            return folderStates.filter({
                "ReadmeBuilderPage.useMemo[selectedSections]": (fs)=>fs.included
            }["ReadmeBuilderPage.useMemo[selectedSections]"]).map({
                "ReadmeBuilderPage.useMemo[selectedSections]": (fs)=>{
                    const folder = folders.find({
                        "ReadmeBuilderPage.useMemo[selectedSections].folder": (f)=>f.id === fs.folderId
                    }["ReadmeBuilderPage.useMemo[selectedSections].folder"]);
                    if (!folder) return null;
                    const selectedRepos = folder.repoIds.filter({
                        "ReadmeBuilderPage.useMemo[selectedSections].selectedRepos": (rid)=>fs.repoStates[rid]
                    }["ReadmeBuilderPage.useMemo[selectedSections].selectedRepos"]).map({
                        "ReadmeBuilderPage.useMemo[selectedSections].selectedRepos": (rid)=>repos.find({
                                "ReadmeBuilderPage.useMemo[selectedSections].selectedRepos": (r)=>r.id === rid
                            }["ReadmeBuilderPage.useMemo[selectedSections].selectedRepos"])
                    }["ReadmeBuilderPage.useMemo[selectedSections].selectedRepos"]).filter({
                        "ReadmeBuilderPage.useMemo[selectedSections].selectedRepos": (r)=>!!r
                    }["ReadmeBuilderPage.useMemo[selectedSections].selectedRepos"]);
                    return {
                        folderName: fs.folderName,
                        repos: selectedRepos
                    };
                }
            }["ReadmeBuilderPage.useMemo[selectedSections]"]).filter({
                "ReadmeBuilderPage.useMemo[selectedSections]": (s)=>s !== null && s.repos.length > 0
            }["ReadmeBuilderPage.useMemo[selectedSections]"]);
        }
    }["ReadmeBuilderPage.useMemo[selectedSections]"], [
        folderStates,
        folders,
        repos
    ]);
    const generatedSection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ReadmeBuilderPage.useMemo[generatedSection]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$readme$2d$generator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["generateGitFolioSection"])(selectedSections)
    }["ReadmeBuilderPage.useMemo[generatedSection]"], [
        selectedSections
    ]);
    // ── README fetch ───────────────────────────────────────────────────────────
    const [readmeFile, setReadmeFile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [readmeLoading, setReadmeLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [readmeError, setReadmeError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const fetchReadme = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ReadmeBuilderPage.useCallback[fetchReadme]": async ()=>{
            if (!token || !user?.login) return;
            console.log('[ReadmeBuilder] Fetching profile README for login:', user.login);
            setReadmeLoading(true);
            setReadmeError(null);
            try {
                const file = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$readme$2d$github$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchProfileReadme"])(token, user.login);
                setReadmeFile(file);
            } catch (e) {
                setReadmeError(e.message ?? 'Failed to fetch README');
            } finally{
                setReadmeLoading(false);
            }
        }
    }["ReadmeBuilderPage.useCallback[fetchReadme]"], [
        token,
        user?.login
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ReadmeBuilderPage.useEffect": ()=>{
            fetchReadme();
        }
    }["ReadmeBuilderPage.useEffect"], [
        fetchReadme
    ]);
    const hasExisting = readmeFile ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$readme$2d$generator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasGitFolioSection"])(readmeFile.content) : false;
    // ── Insert position (new insert only) ─────────────────────────────────────
    const [insertPosition, setInsertPosition] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('end');
    // ── Preview tab ────────────────────────────────────────────────────────────
    const [previewTab, setPreviewTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('section');
    const fullPreviewContent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ReadmeBuilderPage.useMemo[fullPreviewContent]": ()=>{
            if (!readmeFile) return generatedSection;
            if (!generatedSection) return readmeFile.content;
            if (hasExisting) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$readme$2d$generator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["replaceGitFolioSection"])(readmeFile.content, generatedSection);
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$readme$2d$generator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["insertGitFolioSection"])(readmeFile.content, generatedSection, insertPosition);
        }
    }["ReadmeBuilderPage.useMemo[fullPreviewContent]"], [
        readmeFile,
        generatedSection,
        hasExisting,
        insertPosition
    ]);
    // ── Publish ────────────────────────────────────────────────────────────────
    const [publishing, setPublishing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    async function handlePublish() {
        if (!token || !user || !readmeFile || !generatedSection) return;
        setPublishing(true);
        try {
            const newContent = hasExisting ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$readme$2d$generator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["replaceGitFolioSection"])(readmeFile.content, generatedSection) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$readme$2d$generator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["insertGitFolioSection"])(readmeFile.content, generatedSection, insertPosition);
            const htmlUrl = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$readme$2d$github$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["publishProfileReadme"])(token, user.login, newContent, readmeFile.sha);
            // Refresh local copy
            setReadmeFile((prev)=>prev ? {
                    ...prev,
                    content: newContent,
                    html_url: htmlUrl
                } : prev);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$components$2f$ui$2f$toaster$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"])('README updated successfully', 'success', 6000, {
                label: 'View on GitHub →',
                href: `https://github.com/${user.login}/${user.login}`
            });
        } catch (e) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$components$2f$ui$2f$toaster$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"])(e.message ?? 'Failed to publish README', 'error');
        } finally{
            setPublishing(false);
        }
    }
    // ── Copy to clipboard ──────────────────────────────────────────────────────
    async function handleCopy() {
        if (!generatedSection) return;
        await navigator.clipboard.writeText(generatedSection);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$components$2f$ui$2f$toaster$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"])('Copied to clipboard ✅', 'success');
    }
    function handleLogout() {
        logout();
        router.replace('/');
    }
    if (!hasHydrated) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen flex items-center justify-center bg-[hsl(var(--background))]",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
            size: 28,
            className: "animate-spin text-[hsl(var(--primary))]"
        }, void 0, false, {
            fileName: "[project]/src/app/readme-builder/page.tsx",
            lineNumber: 247,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/readme-builder/page.tsx",
        lineNumber: 246,
        columnNumber: 5
    }, this);
    if (!token) return null;
    // ── Render ─────────────────────────────────────────────────────────────────
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-[hsl(var(--background))]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "header",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "header-brand",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$git$2d$branch$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GitBranch$3e$__["GitBranch"], {
                                        size: 22,
                                        className: "text-[hsl(var(--primary))]"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/readme-builder/page.tsx",
                                        lineNumber: 261,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Git-Folio"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/readme-builder/page.tsx",
                                        lineNumber: 262,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/readme-builder/page.tsx",
                                lineNumber: 260,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                className: "flex items-center gap-4 text-sm",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "/dashboard",
                                        className: "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors",
                                        children: "Dashboard"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/readme-builder/page.tsx",
                                        lineNumber: 265,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[hsl(var(--primary))] font-medium flex items-center gap-1.5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                size: 14
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/readme-builder/page.tsx",
                                                lineNumber: 272,
                                                columnNumber: 15
                                            }, this),
                                            " README Builder"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/readme-builder/page.tsx",
                                        lineNumber: 271,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/readme-builder/page.tsx",
                                lineNumber: 264,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/readme-builder/page.tsx",
                        lineNumber: 259,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-4",
                        children: [
                            user && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: user.avatar_url,
                                        alt: user.login,
                                        className: "w-7 h-7 rounded-full border border-[hsl(var(--border))]"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/readme-builder/page.tsx",
                                        lineNumber: 280,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-medium text-[hsl(var(--foreground))]",
                                        children: user.name ?? user.login
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/readme-builder/page.tsx",
                                        lineNumber: 285,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/readme-builder/page.tsx",
                                lineNumber: 278,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: handleLogout,
                                className: "btn btn-ghost btn-sm flex items-center gap-1.5",
                                title: "Logout",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__["LogOut"], {
                                        size: 14
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/readme-builder/page.tsx",
                                        lineNumber: 295,
                                        columnNumber: 13
                                    }, this),
                                    " Logout"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/readme-builder/page.tsx",
                                lineNumber: 290,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/readme-builder/page.tsx",
                        lineNumber: 276,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/readme-builder/page.tsx",
                lineNumber: 258,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-7xl mx-auto px-4 py-8 flex gap-6 min-h-[calc(100vh-65px)]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                        className: "w-80 shrink-0 flex flex-col gap-5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "text-lg font-bold tracking-tight flex items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                size: 18,
                                                className: "text-[hsl(var(--primary))]"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/readme-builder/page.tsx",
                                                lineNumber: 307,
                                                columnNumber: 15
                                            }, this),
                                            "README Builder"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/readme-builder/page.tsx",
                                        lineNumber: 306,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-[hsl(var(--muted-foreground))] mt-1",
                                        children: "Select folders and repos to include in your profile README."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/readme-builder/page.tsx",
                                        lineNumber: 310,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/readme-builder/page.tsx",
                                lineNumber: 305,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('flex items-start gap-2 px-3 py-2.5 rounded-lg border text-xs', readmeLoading ? 'border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))]' : readmeError ? 'border-[hsl(var(--destructive)/0.4)] text-[hsl(var(--destructive))]' : readmeFile ? hasExisting ? 'border-[hsl(var(--primary)/0.3)] bg-[hsl(var(--primary)/0.05)] text-[hsl(var(--primary))]' : 'border-emerald-500/30 bg-emerald-500/5 text-emerald-400' : 'border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))]'),
                                children: readmeLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                            size: 13,
                                            className: "animate-spin shrink-0 mt-0.5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/readme-builder/page.tsx",
                                            lineNumber: 329,
                                            columnNumber: 17
                                        }, this),
                                        " Fetching profile README…"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/readme-builder/page.tsx",
                                    lineNumber: 329,
                                    columnNumber: 15
                                }, this) : readmeError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$exclamation$2d$point$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                            size: 13,
                                            className: "shrink-0 mt-0.5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/readme-builder/page.tsx",
                                            lineNumber: 331,
                                            columnNumber: 17
                                        }, this),
                                        " ",
                                        readmeError
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/readme-builder/page.tsx",
                                    lineNumber: 331,
                                    columnNumber: 15
                                }, this) : readmeFile ? hasExisting ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                            size: 13,
                                            className: "shrink-0 mt-0.5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/readme-builder/page.tsx",
                                            lineNumber: 334,
                                            columnNumber: 19
                                        }, this),
                                        " Existing GIT-FOLIO section found — will update it."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/readme-builder/page.tsx",
                                    lineNumber: 334,
                                    columnNumber: 17
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                            size: 13,
                                            className: "shrink-0 mt-0.5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/readme-builder/page.tsx",
                                            lineNumber: 336,
                                            columnNumber: 19
                                        }, this),
                                        " Profile README found — will insert new section."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/readme-builder/page.tsx",
                                    lineNumber: 336,
                                    columnNumber: 17
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$exclamation$2d$point$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                            size: 13,
                                            className: "shrink-0 mt-0.5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/readme-builder/page.tsx",
                                            lineNumber: 339,
                                            columnNumber: 17
                                        }, this),
                                        " No profile README found at ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "font-mono",
                                            children: [
                                                user?.login,
                                                "/",
                                                user?.login
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/readme-builder/page.tsx",
                                            lineNumber: 339,
                                            columnNumber: 98
                                        }, this),
                                        "."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/readme-builder/page.tsx",
                                    lineNumber: 339,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/readme-builder/page.tsx",
                                lineNumber: 316,
                                columnNumber: 11
                            }, this),
                            readmeFile && !hasExisting && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col gap-1.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs font-medium text-[hsl(var(--muted-foreground))]",
                                        children: "Insert position"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/readme-builder/page.tsx",
                                        lineNumber: 346,
                                        columnNumber: 15
                                    }, this),
                                    [
                                        'after-intro',
                                        'after-stack',
                                        'end'
                                    ].map((pos)=>{
                                        const labels = {
                                            'after-intro': 'After Introduction',
                                            'after-stack': 'After Tech Stack',
                                            'end': 'At the end'
                                        };
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "flex items-center gap-2 cursor-pointer",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    type: "radio",
                                                    name: "insert-position",
                                                    value: pos,
                                                    checked: insertPosition === pos,
                                                    onChange: ()=>setInsertPosition(pos),
                                                    className: "accent-[hsl(var(--primary))]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/readme-builder/page.tsx",
                                                    lineNumber: 355,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-xs text-[hsl(var(--foreground))]",
                                                    children: labels[pos]
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/readme-builder/page.tsx",
                                                    lineNumber: 363,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, pos, true, {
                                            fileName: "[project]/src/app/readme-builder/page.tsx",
                                            lineNumber: 354,
                                            columnNumber: 19
                                        }, this);
                                    })
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/readme-builder/page.tsx",
                                lineNumber: 345,
                                columnNumber: 13
                            }, this),
                            folders.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col items-center justify-center py-10 gap-2 text-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-[hsl(var(--muted-foreground))]",
                                        children: "No folders yet."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/readme-builder/page.tsx",
                                        lineNumber: 373,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-[hsl(var(--muted-foreground)/0.7)]",
                                        children: "Create folders in the Dashboard first."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/readme-builder/page.tsx",
                                        lineNumber: 374,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "/dashboard",
                                        className: "btn btn-primary btn-sm mt-2",
                                        children: "Go to Dashboard"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/readme-builder/page.tsx",
                                        lineNumber: 377,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/readme-builder/page.tsx",
                                lineNumber: 372,
                                columnNumber: 13
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col gap-2 overflow-y-auto",
                                children: folderStates.map((fs)=>{
                                    const folder = folders.find((f)=>f.id === fs.folderId);
                                    if (!folder) return null;
                                    const folderRepos = folder.repoIds.map((rid)=>repos.find((r)=>r.id === rid)).filter((r)=>!!r);
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-lg border border-[hsl(var(--border))] overflow-hidden",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2 px-3 py-2.5 bg-[hsl(var(--secondary))]",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$components$2f$ui$2f$checkbox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Checkbox"], {
                                                        checked: fs.included,
                                                        onChange: ()=>toggleFolder(fs.folderId)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/readme-builder/page.tsx",
                                                        lineNumber: 393,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        className: "flex items-center gap-1.5 flex-1 text-left min-w-0",
                                                        onClick: ()=>toggleFolderExpanded(fs.folderId),
                                                        children: [
                                                            fs.expanded ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                                size: 13,
                                                                className: "text-[hsl(var(--muted-foreground))] shrink-0"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/readme-builder/page.tsx",
                                                                lineNumber: 402,
                                                                columnNumber: 29
                                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                                size: 13,
                                                                className: "text-[hsl(var(--muted-foreground))] shrink-0"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/readme-builder/page.tsx",
                                                                lineNumber: 403,
                                                                columnNumber: 29
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('text-sm font-semibold truncate', fs.included ? 'text-[hsl(var(--foreground))]' : 'text-[hsl(var(--muted-foreground))] line-through'),
                                                                children: fs.folderName
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/readme-builder/page.tsx",
                                                                lineNumber: 405,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-xs text-[hsl(var(--muted-foreground))] shrink-0 ml-auto",
                                                                children: folderRepos.length
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/readme-builder/page.tsx",
                                                                lineNumber: 413,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/readme-builder/page.tsx",
                                                        lineNumber: 397,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/readme-builder/page.tsx",
                                                lineNumber: 392,
                                                columnNumber: 21
                                            }, this),
                                            fs.expanded && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "divide-y divide-[hsl(var(--border))]",
                                                children: folderRepos.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "px-4 py-2.5 text-xs text-[hsl(var(--muted-foreground))]",
                                                    children: "No repos in this folder."
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/readme-builder/page.tsx",
                                                    lineNumber: 423,
                                                    columnNumber: 27
                                                }, this) : folderRepos.map((repo)=>{
                                                    const isPrivate = repo.visibility === 'private';
                                                    const isOss = ossRepoIds.includes(repo.id);
                                                    const checked = !isPrivate && !!fs.repoStates[repo.id];
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('flex items-center gap-2 px-4 py-2', isPrivate && 'opacity-40'),
                                                        title: isPrivate ? 'Private repo — excluded from README' : undefined,
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$components$2f$ui$2f$checkbox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Checkbox"], {
                                                                checked: checked,
                                                                onChange: ()=>toggleRepo(fs.folderId, repo.id, isPrivate),
                                                                className: isPrivate ? 'pointer-events-none' : ''
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/readme-builder/page.tsx",
                                                                lineNumber: 441,
                                                                columnNumber: 33
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('text-xs flex-1 truncate', checked ? 'text-[hsl(var(--foreground))]' : 'text-[hsl(var(--muted-foreground))]'),
                                                                children: repo.name
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/readme-builder/page.tsx",
                                                                lineNumber: 446,
                                                                columnNumber: 33
                                                            }, this),
                                                            isOss && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 shrink-0",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__["Globe"], {
                                                                        size: 8
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/readme-builder/page.tsx",
                                                                        lineNumber: 456,
                                                                        columnNumber: 37
                                                                    }, this),
                                                                    " OSS"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/readme-builder/page.tsx",
                                                                lineNumber: 455,
                                                                columnNumber: 35
                                                            }, this),
                                                            isPrivate && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                                variant: "secondary",
                                                                className: "text-[9px] px-1.5 py-0.5 shrink-0",
                                                                children: "Private"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/readme-builder/page.tsx",
                                                                lineNumber: 460,
                                                                columnNumber: 35
                                                            }, this)
                                                        ]
                                                    }, repo.id, true, {
                                                        fileName: "[project]/src/app/readme-builder/page.tsx",
                                                        lineNumber: 433,
                                                        columnNumber: 31
                                                    }, this);
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/readme-builder/page.tsx",
                                                lineNumber: 421,
                                                columnNumber: 23
                                            }, this)
                                        ]
                                    }, fs.folderId, true, {
                                        fileName: "[project]/src/app/readme-builder/page.tsx",
                                        lineNumber: 390,
                                        columnNumber: 19
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/app/readme-builder/page.tsx",
                                lineNumber: 380,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/readme-builder/page.tsx",
                        lineNumber: 304,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "flex-1 min-w-0 flex flex-col gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between gap-3 flex-wrap",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-1 p-1 rounded-lg bg-[hsl(var(--secondary))] border border-[hsl(var(--border))]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>setPreviewTab('section'),
                                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors', previewTab === 'section' ? 'bg-[hsl(var(--card))] text-[hsl(var(--foreground))] shadow-sm' : 'text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]'),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                        size: 12
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/readme-builder/page.tsx",
                                                        lineNumber: 492,
                                                        columnNumber: 17
                                                    }, this),
                                                    " Generated Section"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/readme-builder/page.tsx",
                                                lineNumber: 483,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>setPreviewTab('full'),
                                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors', previewTab === 'full' ? 'bg-[hsl(var(--card))] text-[hsl(var(--foreground))] shadow-sm' : 'text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]'),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"], {
                                                        size: 12
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/readme-builder/page.tsx",
                                                        lineNumber: 503,
                                                        columnNumber: 17
                                                    }, this),
                                                    " Full README Preview"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/readme-builder/page.tsx",
                                                lineNumber: 494,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/readme-builder/page.tsx",
                                        lineNumber: 482,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: handleCopy,
                                                disabled: !generatedSection,
                                                className: "btn btn-secondary btn-sm flex items-center gap-1.5 disabled:opacity-40",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__["Copy"], {
                                                        size: 13
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/readme-builder/page.tsx",
                                                        lineNumber: 513,
                                                        columnNumber: 17
                                                    }, this),
                                                    " Copy Section"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/readme-builder/page.tsx",
                                                lineNumber: 508,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: handlePublish,
                                                disabled: !generatedSection || !readmeFile || publishing || readmeLoading,
                                                className: "btn btn-primary btn-sm flex items-center gap-1.5 disabled:opacity-40",
                                                children: [
                                                    publishing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                        size: 13,
                                                        className: "animate-spin"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/readme-builder/page.tsx",
                                                        lineNumber: 521,
                                                        columnNumber: 21
                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__["ExternalLink"], {
                                                        size: 13
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/readme-builder/page.tsx",
                                                        lineNumber: 522,
                                                        columnNumber: 21
                                                    }, this),
                                                    publishing ? 'Publishing…' : 'Publish to GitHub'
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/readme-builder/page.tsx",
                                                lineNumber: 515,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/readme-builder/page.tsx",
                                        lineNumber: 507,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/readme-builder/page.tsx",
                                lineNumber: 481,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-1 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] overflow-hidden flex flex-col",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between px-4 py-2.5 border-b border-[hsl(var(--border))] bg-[hsl(var(--secondary)/0.5)]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs font-medium text-[hsl(var(--muted-foreground))]",
                                                children: previewTab === 'section' ? 'Live Preview — GIT-FOLIO Section' : 'Live Preview — Full README'
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/readme-builder/page.tsx",
                                                lineNumber: 533,
                                                columnNumber: 15
                                            }, this),
                                            selectedSections.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs text-[hsl(var(--muted-foreground))]",
                                                children: [
                                                    selectedSections.length,
                                                    " folder",
                                                    selectedSections.length !== 1 ? 's' : '',
                                                    ",",
                                                    ' ',
                                                    selectedSections.reduce((s, sec)=>s + sec.repos.length, 0),
                                                    " repos"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/readme-builder/page.tsx",
                                                lineNumber: 537,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/readme-builder/page.tsx",
                                        lineNumber: 532,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex-1 overflow-auto p-5",
                                        children: previewTab === 'section' ? generatedSection ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$components$2f$markdown$2d$preview$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MarkdownPreview"], {
                                            markdown: generatedSection,
                                            className: "prose-readme"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/readme-builder/page.tsx",
                                            lineNumber: 548,
                                            columnNumber: 19
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-col items-center justify-center h-full gap-3 text-center py-16",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                    size: 32,
                                                    className: "text-[hsl(var(--muted-foreground)/0.3)]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/readme-builder/page.tsx",
                                                    lineNumber: 554,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm text-[hsl(var(--muted-foreground))]",
                                                    children: "Select folders and repos on the left to generate your README section."
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/readme-builder/page.tsx",
                                                    lineNumber: 555,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/readme-builder/page.tsx",
                                            lineNumber: 553,
                                            columnNumber: 19
                                        }, this) : fullPreviewContent ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$components$2f$markdown$2d$preview$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MarkdownPreview"], {
                                            markdown: fullPreviewContent,
                                            className: "prose-readme"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/readme-builder/page.tsx",
                                            lineNumber: 562,
                                            columnNumber: 19
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-col items-center justify-center h-full gap-3 text-center py-16",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"], {
                                                    size: 32,
                                                    className: "text-[hsl(var(--muted-foreground)/0.3)]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/readme-builder/page.tsx",
                                                    lineNumber: 568,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm text-[hsl(var(--muted-foreground))]",
                                                    children: readmeLoading ? 'Fetching README…' : 'No content to preview.'
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/readme-builder/page.tsx",
                                                    lineNumber: 569,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/readme-builder/page.tsx",
                                            lineNumber: 567,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/readme-builder/page.tsx",
                                        lineNumber: 545,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/readme-builder/page.tsx",
                                lineNumber: 530,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/readme-builder/page.tsx",
                        lineNumber: 478,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/readme-builder/page.tsx",
                lineNumber: 301,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/readme-builder/page.tsx",
        lineNumber: 255,
        columnNumber: 5
    }, this);
}
_s(ReadmeBuilderPage, "Jy+gft2AObNmrTHPnBCnOqXAuuQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$store$2f$use$2d$github$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGitHubStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"]
    ];
});
_c = ReadmeBuilderPage;
var _c;
__turbopack_context__.k.register(_c, "ReadmeBuilderPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/client/components/markdown-preview.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MarkdownPreview",
    ()=>MarkdownPreview
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/client/lib/utils.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function MarkdownPreview({ markdown, className }) {
    _s();
    const html = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "MarkdownPreview.useMemo[html]": ()=>renderMarkdown(markdown)
    }["MarkdownPreview.useMemo[html]"], [
        markdown
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('md-preview', className),
        dangerouslySetInnerHTML: {
            __html: html
        }
    }, void 0, false, {
        fileName: "[project]/src/client/components/markdown-preview.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
_s(MarkdownPreview, "OtathaP3BKVCXaZtVNvoS+3QIcY=");
_c = MarkdownPreview;
// ── Renderer ──────────────────────────────────────────────────────────────────
function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function renderInline(text) {
    return text// code span
    .replace(/`([^`]+)`/g, '<code>$1</code>')// bold+italic
    .replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>')// bold
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')// italic
    .replace(/\*(.+?)\*/g, '<em>$1</em>')// link [text](url)
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')// escaped pipe
    .replace(/\\\|/g, '|');
}
function renderTable(lines) {
    const rows = lines.filter((l)=>!/^\s*\|?[-:| ]+\|?\s*$/.test(l)) // drop separator row
    .map((l)=>{
        const cells = l.replace(/^\|/, '').replace(/\|$/, '').split('|');
        return cells.map((c)=>renderInline(c.trim()));
    });
    if (rows.length === 0) return '';
    const [header, ...body] = rows;
    const thCells = header.map((c)=>`<th>${c}</th>`).join('');
    const bodyRows = body.map((r)=>`<tr>${r.map((c)=>`<td>${c}</td>`).join('')}</tr>`).join('');
    return `<table><thead><tr>${thCells}</tr></thead><tbody>${bodyRows}</tbody></table>`;
}
function renderMarkdown(md) {
    const rawLines = md.split('\n');
    const out = [];
    let i = 0;
    while(i < rawLines.length){
        const line = rawLines[i];
        // HTML comment → strip (hide GIT-FOLIO markers)
        if (/^<!--.*-->$/.test(line.trim())) {
            i++;
            continue;
        }
        // Pass-through raw HTML tags (<details>, </details>, <summary>, </summary>)
        if (/^<\/?details>/.test(line.trim()) || /^<\/?summary>/.test(line.trim()) || /^<summary>.*<\/summary>$/.test(line.trim())) {
            // Render inline markup inside <summary>
            const rendered = line.replace(/<summary>(.*?)<\/summary>/, (_, inner)=>`<summary>${renderInline(inner)}</summary>`);
            out.push(rendered);
            i++;
            continue;
        }
        // Horizontal rule
        if (/^---+$/.test(line.trim())) {
            out.push('<hr>');
            i++;
            continue;
        }
        // Heading
        const hMatch = line.match(/^(#{1,6})\s+(.+)/);
        if (hMatch) {
            const level = hMatch[1].length;
            out.push(`<h${level}>${renderInline(hMatch[2])}</h${level}>`);
            i++;
            continue;
        }
        // Table — collect consecutive pipe rows
        if (/^\|/.test(line)) {
            const tableLines = [];
            while(i < rawLines.length && /^\|/.test(rawLines[i])){
                tableLines.push(rawLines[i]);
                i++;
            }
            out.push(renderTable(tableLines));
            continue;
        }
        // Empty line
        if (line.trim() === '') {
            out.push('');
            i++;
            continue;
        }
        // Paragraph
        out.push(`<p>${renderInline(esc(line))}</p>`);
        i++;
    }
    return out.join('\n');
}
var _c;
__turbopack_context__.k.register(_c, "MarkdownPreview");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/client/components/ui/badge.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Badge",
    ()=>Badge
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/client/lib/utils.ts [app-client] (ecmascript)");
'use client';
;
;
const variants = {
    default: 'bg-[hsl(var(--primary)/0.15)] text-[hsl(var(--primary))] border border-[hsl(var(--primary)/0.3)]',
    secondary: 'bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))] border border-[hsl(var(--border))]',
    outline: 'bg-transparent text-[hsl(var(--muted-foreground))] border border-[hsl(var(--border))]',
    primary: 'bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]'
};
function Badge({ children, variant = 'default', className }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium', variants[variant], className),
        children: children
    }, void 0, false, {
        fileName: "[project]/src/client/components/ui/badge.tsx",
        lineNumber: 22,
        columnNumber: 5
    }, this);
}
_c = Badge;
var _c;
__turbopack_context__.k.register(_c, "Badge");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/client/components/ui/checkbox.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Checkbox",
    ()=>Checkbox
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/client/lib/utils.ts [app-client] (ecmascript)");
'use client';
;
;
function Checkbox({ checked, onChange, id, label, className }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
        htmlFor: id,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('flex items-center gap-2.5 cursor-pointer select-none group', className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors', checked ? 'bg-[hsl(var(--primary))] border-[hsl(var(--primary))]' : 'border-[hsl(var(--muted-foreground)/0.4)] group-hover:border-[hsl(var(--primary)/0.6)]'),
                onClick: ()=>onChange(!checked),
                role: "checkbox",
                "aria-checked": checked,
                "aria-label": label,
                tabIndex: 0,
                onKeyDown: (e)=>{
                    if (e.key === ' ' || e.key === 'Enter') onChange(!checked);
                },
                children: checked && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    width: "10",
                    height: "8",
                    viewBox: "0 0 10 8",
                    fill: "none",
                    className: "text-white",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M1 4L3.5 6.5L9 1",
                        stroke: "currentColor",
                        strokeWidth: "1.5",
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    }, void 0, false, {
                        fileName: "[project]/src/client/components/ui/checkbox.tsx",
                        lineNumber: 35,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/client/components/ui/checkbox.tsx",
                    lineNumber: 34,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/client/components/ui/checkbox.tsx",
                lineNumber: 19,
                columnNumber: 7
            }, this),
            label && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-sm text-[hsl(var(--foreground))]",
                children: label
            }, void 0, false, {
                fileName: "[project]/src/client/components/ui/checkbox.tsx",
                lineNumber: 40,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                id: id,
                type: "checkbox",
                checked: checked,
                onChange: (e)=>onChange(e.target.checked),
                className: "sr-only",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/client/components/ui/checkbox.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/client/components/ui/checkbox.tsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
}
_c = Checkbox;
var _c;
__turbopack_context__.k.register(_c, "Checkbox");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/client/lib/github.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "checkRepoEditable",
    ()=>checkRepoEditable,
    "createOctokit",
    ()=>createOctokit,
    "fetchAllRepos",
    ()=>fetchAllRepos,
    "fetchAuthUser",
    ()=>fetchAuthUser,
    "sleep",
    ()=>sleep,
    "updateRepoVisibility",
    ()=>updateRepoVisibility
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$octokit$2f$rest$2f$dist$2d$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@octokit/rest/dist-src/index.js [app-client] (ecmascript)");
;
function createOctokit(token) {
    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$octokit$2f$rest$2f$dist$2d$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Octokit"]({
        auth: token
    });
}
async function fetchAuthUser(token) {
    const octokit = createOctokit(token);
    const { data } = await octokit.rest.users.getAuthenticated();
    return {
        login: data.login,
        name: data.name ?? null,
        avatar_url: data.avatar_url,
        public_repos: data.public_repos,
        private_repos: data.total_private_repos ?? 0,
        bio: data.bio ?? null,
        html_url: data.html_url
    };
}
async function fetchAllRepos(token) {
    const octokit = createOctokit(token);
    const repos = [];
    let page = 1;
    while(true){
        const { data } = await octokit.rest.repos.listForAuthenticatedUser({
            per_page: 100,
            page,
            sort: 'updated',
            affiliation: 'owner,collaborator,organization_member'
        });
        if (data.length === 0) break;
        repos.push(...data.map((r)=>({
                id: r.id,
                name: r.name,
                full_name: r.full_name,
                description: r.description ?? null,
                language: r.language ?? null,
                visibility: r.visibility ?? 'public',
                stargazers_count: r.stargazers_count ?? 0,
                html_url: r.html_url,
                updated_at: r.updated_at ?? '',
                fork: r.fork,
                archived: r.archived ?? false,
                owner_login: r.owner?.login ?? ''
            })));
        if (data.length < 100) break;
        page++;
    }
    return repos;
}
async function updateRepoVisibility(token, fullName, makePrivate) {
    const [owner, repo] = fullName.split('/');
    const octokit = createOctokit(token);
    const { data } = await octokit.rest.repos.update({
        owner,
        repo,
        private: makePrivate
    });
    return data.visibility ?? (makePrivate ? 'private' : 'public');
}
function sleep(ms) {
    return new Promise((resolve)=>setTimeout(resolve, ms));
}
function checkRepoEditable(repo, userLogin) {
    if (repo.fork) return {
        editable: false,
        reason: 'fork'
    };
    if (repo.archived) return {
        editable: false,
        reason: 'archived'
    };
    if (repo.owner_login !== userLogin) return {
        editable: false,
        reason: 'org-repo'
    };
    return {
        editable: true
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/client/lib/readme-generator.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GIT_FOLIO_END",
    ()=>GIT_FOLIO_END,
    "GIT_FOLIO_START",
    ()=>GIT_FOLIO_START,
    "generateGitFolioSection",
    ()=>generateGitFolioSection,
    "hasGitFolioSection",
    ()=>hasGitFolioSection,
    "insertGitFolioSection",
    ()=>insertGitFolioSection,
    "replaceGitFolioSection",
    ()=>replaceGitFolioSection
]);
const GIT_FOLIO_START = '<!-- GIT-FOLIO:START -->';
const GIT_FOLIO_END = '<!-- GIT-FOLIO:END -->';
/** Escape markdown table cell content */ function escMd(s) {
    return (s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ').trim();
}
function generateGitFolioSection(sections) {
    if (sections.length === 0) return '';
    const folderBlocks = sections.filter((s)=>s.repos.length > 0).map((s)=>{
        const rows = s.repos.map((r)=>{
            const name = `[${escMd(r.name)}](${r.html_url})`;
            const desc = escMd(r.description) || '—';
            const stack = escMd(r.language) || '—';
            const links = `[GitHub](${r.html_url})`;
            return `| ${name} | ${desc} | ${stack} | ${links} |`;
        }).join('\n');
        return [
            `<details>`,
            ``,
            `<summary>📁 ${s.folderName} (${s.repos.length} repo${s.repos.length !== 1 ? 's' : ''})</summary>`,
            ``,
            `| Project | Description | Stack | Links |`,
            `|---------|-------------|-------|-------|`,
            rows,
            ``,
            `</details>`
        ].join('\n');
    });
    if (folderBlocks.length === 0) return '';
    return [
        GIT_FOLIO_START,
        ``,
        `## 🗂️ My Projects`,
        ``,
        folderBlocks.join('\n\n'),
        ``,
        GIT_FOLIO_END
    ].join('\n');
}
function hasGitFolioSection(readme) {
    return readme.includes(GIT_FOLIO_START);
}
function replaceGitFolioSection(readme, newSection) {
    const startIdx = readme.indexOf(GIT_FOLIO_START);
    const endIdx = readme.indexOf(GIT_FOLIO_END);
    if (startIdx === -1 || endIdx === -1) return readme + '\n\n' + newSection;
    return readme.slice(0, startIdx) + newSection + readme.slice(endIdx + GIT_FOLIO_END.length);
}
function insertGitFolioSection(readme, newSection, position) {
    if (position === 'end') {
        return readme.trimEnd() + '\n\n' + newSection + '\n';
    }
    const lines = readme.split('\n');
    const headingPatterns = {
        'after-intro': [
            /^##?\s*(about|introduction|hi|hello|welcome)/i
        ],
        'after-stack': [
            /^##?\s*(tech|stack|skills|tools|languages)/i
        ],
        'end': []
    };
    const patterns = headingPatterns[position];
    let insertAfterLine = -1;
    for(let i = 0; i < lines.length; i++){
        if (patterns.some((p)=>p.test(lines[i]))) {
            // Find end of that section (next heading or EOF)
            let j = i + 1;
            while(j < lines.length && !/^##?\s/.test(lines[j]))j++;
            insertAfterLine = j - 1;
            break;
        }
    }
    if (insertAfterLine === -1) {
        // Pattern not found — fall back to end
        return readme.trimEnd() + '\n\n' + newSection + '\n';
    }
    const before = lines.slice(0, insertAfterLine + 1).join('\n');
    const after = lines.slice(insertAfterLine + 1).join('\n');
    return before + '\n\n' + newSection + '\n\n' + after.trimStart();
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/client/lib/readme-github.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "fetchProfileReadme",
    ()=>fetchProfileReadme,
    "publishProfileReadme",
    ()=>publishProfileReadme
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$github$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/client/lib/github.ts [app-client] (ecmascript)");
;
async function fetchProfileReadme(token, login) {
    const octokit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$github$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createOctokit"])(token);
    try {
        const { data } = await octokit.rest.repos.getContent({
            owner: login,
            repo: login,
            path: 'README.md'
        });
        // getContent can return array for dirs — narrow to file
        if (Array.isArray(data) || data.type !== 'file') return null;
        const content = typeof data.content === 'string' ? atob(data.content.replace(/\n/g, '')) : '';
        return {
            content,
            sha: data.sha,
            html_url: data.html_url ?? ''
        };
    } catch  {
        return null;
    }
}
async function publishProfileReadme(token, login, newContent, sha, commitMessage = 'chore: update projects section via Git-Folio') {
    const octokit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$client$2f$lib$2f$github$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createOctokit"])(token);
    const encoded = btoa(unescape(encodeURIComponent(newContent)));
    const { data } = await octokit.rest.repos.createOrUpdateFileContents({
        owner: login,
        repo: login,
        path: 'README.md',
        message: commitMessage,
        content: encoded,
        sha
    });
    return data.content?.html_url ?? `https://github.com/${login}/${login}`;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/client/store/use-github-store.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useGitHubStore",
    ()=>useGitHubStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/react.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/middleware.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/nanoid/index.browser.js [app-client] (ecmascript) <locals>");
'use client';
;
;
;
const useGitHubStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["create"])()((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["persist"])((set)=>({
        // ── Auth ────────────────────────────────────────────
        token: null,
        user: null,
        dbUser: null,
        repos: [],
        hasHydrated: false,
        setToken: (token)=>set({
                token
            }),
        setUser: (user)=>set({
                user
            }),
        setDbUser: (dbUser)=>set({
                dbUser
            }),
        setRepos: (repos)=>set({
                repos
            }),
        updateRepo: (repoId, patch)=>set((s)=>({
                    repos: s.repos.map((r)=>r.id === repoId ? {
                            ...r,
                            ...patch
                        } : r)
                })),
        logout: ()=>set({
                token: null,
                user: null,
                dbUser: null,
                repos: [],
                folders: [],
                ossRepoIds: []
            }),
        // ── Folders ─────────────────────────────────────────
        folders: [],
        createFolder: (name)=>{
            const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])();
            set((s)=>({
                    folders: [
                        ...s.folders,
                        {
                            id,
                            name: name.trim(),
                            repoIds: []
                        }
                    ]
                }));
            return id;
        },
        deleteFolder: (id)=>set((s)=>({
                    folders: s.folders.filter((f)=>f.id !== id)
                })),
        renameFolder: (id, newName)=>set((s)=>({
                    folders: s.folders.map((f)=>f.id === id ? {
                            ...f,
                            name: newName.trim()
                        } : f)
                })),
        addReposToFolder: (folderId, repoIds)=>set((s)=>({
                    folders: s.folders.map((f)=>{
                        if (f.id !== folderId) return f;
                        return {
                            ...f,
                            repoIds: Array.from(new Set([
                                ...f.repoIds,
                                ...repoIds
                            ]))
                        };
                    })
                })),
        removeRepoFromFolder: (folderId, repoId)=>set((s)=>({
                    folders: s.folders.map((f)=>f.id === folderId ? {
                            ...f,
                            repoIds: f.repoIds.filter((rid)=>rid !== repoId)
                        } : f)
                })),
        // ── OSS ─────────────────────────────────────────────
        ossRepoIds: [],
        toggleOSS: (repoId)=>set((s)=>({
                    ossRepoIds: s.ossRepoIds.includes(repoId) ? s.ossRepoIds.filter((id)=>id !== repoId) : [
                        ...s.ossRepoIds,
                        repoId
                    ]
                }))
    }), {
    name: 'git-folio-storage',
    partialize: (state)=>({
            token: state.token,
            folders: state.folders,
            ossRepoIds: state.ossRepoIds
        }),
    onRehydrateStorage: ()=>(state)=>{
            if (state) state.hasHydrated = true;
        }
}));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_0e4ru056qyc27._.js.map
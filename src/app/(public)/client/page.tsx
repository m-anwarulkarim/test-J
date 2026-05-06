"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  BadgeCheck,
  BriefcaseBusiness,
  Clock3,
  FolderKanban,
  Loader2,
  Menu,
  MessageSquareText,
  SendHorizontal,
  ShieldCheck,
  Wifi,
  WifiOff,
  X,
  MessageCircle,
  Paperclip,
} from "lucide-react";

import { useProjects } from "@/hooks/useProjects";
import { useAuth } from "@/hooks/useAuth";
import { useMessages } from "@/hooks/useMessages";
import { useAttachments } from "@/hooks/useAttachments";
import { AttachmentAction } from "@/actions/attachment.action";
import type { TProjectStatus } from "@/types/project.types";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ChatModeToggle } from "@/components/client/chat-mode-toggle";
import { ProjectList } from "@/components/client/project-list";
import { MessageBubble } from "@/components/client/message-bubble";
import { PendingFilePreview } from "@/components/client/pending-file-preview";
import { AttachmentCard } from "@/components/client/attachment-card";

type TChatMode = "project" | "direct";

const RUNNING_STATUSES: TProjectStatus[] = [
  "NEW",
  "UNDER_REVIEW",
  "ASSIGNED",
  "IN_PROGRESS",
  "WAITING_FOR_CLIENT",
  "REVIEW",
  "ON_HOLD",
];

export default function ClientDashboardOverview() {
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMode, setChatMode] = useState<TChatMode>("project");
  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [mobileProjectSheetOpen, setMobileProjectSheetOpen] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [directUploading, setDirectUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const { user, loading: userLoading } = useAuth();
  const {
    projects,
    loading: projectsLoading,
    error: projectsError,
  } = useProjects();

  const activeConversationType =
    chatMode === "direct" ? "DIRECT" : "ADMIN_CLIENT";
  const activeProjectId =
    chatMode === "direct" ? undefined : selectedProjectId || undefined;

  const {
    messages,
    loading: messagesLoading,
    sending,
    error: messagesError,
    connected,
    messageText,
    setMessageText,
    sendMessage,
  } = useMessages(activeProjectId, activeConversationType);

  const attachmentRelation = useMemo(
    () => ({ projectId: selectedProjectId || undefined }),
    [selectedProjectId],
  );

  const {
    attachments,
    loading: attachmentsLoading,
    uploading,
    deleting,
    error: attachmentsError,
    uploadAttachment,
    deleteAttachment,
  } = useAttachments(attachmentRelation);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const initials =
    user?.name
      ?.split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part: string) => part[0]?.toUpperCase())
      .join("") || "U";

  const stats = useMemo(() => {
    const total = projects.length;
    const running = projects.filter((p) =>
      RUNNING_STATUSES.includes(p.status),
    ).length;
    const completed = projects.filter((p) => p.status === "COMPLETED").length;

    return [
      {
        title: "Total Projects",
        value: String(total).padStart(2, "0"),
        icon: FolderKanban,
        href: "/client/projects",
      },
      {
        title: "Running Projects",
        value: String(running).padStart(2, "0"),
        icon: Clock3,
        href: "/client/projects?status=running",
      },
      {
        title: "Completed Projects",
        value: String(completed).padStart(2, "0"),
        icon: BadgeCheck,
        href: "/client/projects?status=completed",
      },
    ];
  }, [projects]);

  const selectedProject = useMemo(
    () => projects.find((p) => p.id === selectedProjectId),
    [projects, selectedProjectId],
  );

  /* ---- handlers ---- */

  const openChat = (projectId?: string, mode: TChatMode = "project") => {
    setChatMode(mode);
    setSelectedProjectId(
      mode === "direct" ? "" : projectId || projects[0]?.id || "",
    );
    setMessageText("");
    setUploadError("");
    setPendingFile(null);
    setChatOpen(true);
  };

  const closeChat = () => {
    setChatOpen(false);
    setMessageText("");
    setUploadError("");
    setPendingFile(null);
  };

  const handleSend = async () => {
    if (chatMode === "project" && !selectedProjectId) return;
    if (!messageText.trim()) return;

    const result = await sendMessage();

    if (result.success && pendingFile && result.data) {
      if (chatMode === "direct") {
        setDirectUploading(true);
        setUploadError("");
        try {
          const uploadResult = await AttachmentAction.uploadAttachmentAction({
            messageId: result.data.id,
            file: pendingFile,
          });
          if (!uploadResult.success) setUploadError(uploadResult.message);
        } catch {
          setUploadError("Failed to upload file");
        } finally {
          setDirectUploading(false);
          setPendingFile(null);
        }
      } else if (selectedProjectId) {
        const uploadResult = await uploadAttachment(pendingFile);
        if (!uploadResult.success) setUploadError(uploadResult.message);
        setPendingFile(null);
      }
    }
  };

  const handleChatModeChange = (mode: TChatMode) => {
    setChatMode(mode);
    setMessageText("");
    setUploadError("");
    setPendingFile(null);
    setSelectedProjectId(mode === "direct" ? "" : projects[0]?.id || "");
  };

  const handleProjectSelect = (projectId: string) => {
    setSelectedProjectId(projectId);
    setMessageText("");
    setUploadError("");
    setPendingFile(null);
    setMobileProjectSheetOpen(false);
  };

  const handlePickFile = () => {
    if (chatMode === "project" && !selectedProjectId) return;
    if (uploading || directUploading) return;
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      e.target.value = "";
      return;
    }
    setUploadError("");
    setPendingFile(file);
    e.target.value = "";
  };

  const handleDeleteAttachment = async (attachmentId: string) => {
    const result = await deleteAttachment(attachmentId);
    if (!result.success) setUploadError(result.message);
  };

  useEffect(() => {
    if (!chatOpen) return;
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, chatOpen]);

  const canSend =
    chatMode === "direct"
      ? !!messageText.trim() && !sending && !directUploading
      : !!selectedProjectId && !!messageText.trim() && !sending;

  /* ========== RENDER ========== */

  return (
    <section className="relative overflow-hidden border-b bg-background">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.10),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.08),transparent_30%)]" />

      <div className="container relative z-10 mx-auto px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          {/* ---- LEFT ---- */}
          <div>
            <Badge
              variant="outline"
              className="gap-2 rounded-full border-blue-100 bg-background/80 px-4 py-1.5 text-sm text-muted-foreground shadow-sm backdrop-blur"
            >
              <ShieldCheck className="h-4 w-4 text-blue-600" />
              Client Dashboard
            </Badge>

            <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Welcome,
              <span className="text-blue-600"> view all projects </span>
              here
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              From here you can easily manage all your running and completed
              projects, get latest updates, check message history, and provide
              feedback.
            </p>

            {projectsError && (
              <Card className="mt-6 rounded-2xl border-rose-200 bg-rose-50 shadow-none">
                <CardContent className="p-4 text-sm text-rose-600">
                  {projectsError}
                </CardContent>
              </Card>
            )}

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {projectsLoading
                ? Array.from({ length: 3 }).map((_, i) => (
                    <Card
                      key={i}
                      className="rounded-[26px] border-blue-100 shadow-sm"
                    >
                      <CardContent className="p-5">
                        <div className="flex items-center justify-between">
                          <div className="rounded-2xl bg-blue-50 p-3 text-blue-600">
                            <Loader2 className="h-5 w-5 animate-spin" />
                          </div>
                          <p className="text-2xl font-bold">--</p>
                        </div>
                        <p className="mt-4 text-sm font-medium text-muted-foreground">
                          Loading...
                        </p>
                      </CardContent>
                    </Card>
                  ))
                : stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                      <Link
                        key={stat.title}
                        href={stat.href}
                        className="group block"
                      >
                        <Card className="rounded-[26px] border-blue-100 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl">
                          <CardContent className="p-5">
                            <div className="flex items-center justify-between">
                              <div className="rounded-2xl bg-blue-50 p-3 text-blue-600 transition duration-300 group-hover:bg-blue-600 group-hover:text-white">
                                <Icon className="h-5 w-5" />
                              </div>
                              <p className="text-2xl font-bold">{stat.value}</p>
                            </div>
                            <p className="mt-4 text-sm font-medium text-muted-foreground transition group-hover:text-foreground">
                              {stat.title}
                            </p>
                          </CardContent>
                        </Card>
                      </Link>
                    );
                  })}
            </div>
          </div>

          {/* ---- RIGHT ---- */}
          <div className="space-y-6">
            <Card className="rounded-[32px] border-blue-100 shadow-sm">
              <CardContent className="flex items-center justify-between p-5">
                <div className="flex min-w-0 items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-sky-500 text-sm font-semibold text-white shadow-sm">
                    {userLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      initials
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">
                      {userLoading
                        ? "Loading..."
                        : user?.name || "Unknown User"}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {userLoading
                        ? "Please wait..."
                        : user?.email || user?.phone || "No contact info"}
                    </p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  className="rounded-2xl border-blue-200 text-blue-600 hover:bg-blue-600 hover:text-white"
                  asChild
                >
                  <Link href="/client/profile">Profile</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="rounded-[32px] border-blue-100 shadow-sm">
              <CardContent className="p-6 sm:p-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="rounded-2xl bg-blue-50 p-3 text-blue-600">
                      <BriefcaseBusiness className="h-6 w-6" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold">Your Projects</h2>
                      <p className="mt-2 text-sm leading-7 text-muted-foreground">
                        You can open chat directly from your projects to send
                        messages.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      onClick={() => openChat(undefined, "direct")}
                      className="rounded-2xl bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-sm hover:from-blue-700 hover:to-sky-600"
                    >
                      <MessageCircle className="mr-2 h-4 w-4" />
                      Do you have any questions?
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => openChat()}
                      disabled={projects.length === 0}
                      className="rounded-2xl border-blue-200 text-blue-600 hover:bg-blue-600 hover:text-white"
                    >
                      <MessageSquareText className="mr-2 h-4 w-4" />
                      Project Chat
                    </Button>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {projectsLoading ? (
                    Array.from({ length: 3 }).map((_, i) => (
                      <div
                        key={i}
                        className="rounded-2xl border border-blue-100 bg-background px-4 py-4"
                      >
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Loading projects...
                        </div>
                      </div>
                    ))
                  ) : projects.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-blue-100 bg-background px-4 py-8 text-center text-sm text-muted-foreground">
                      No projects found yet.
                    </div>
                  ) : (
                    projects.slice(0, 5).map((project) => (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => openChat(project.id)}
                        className="flex w-full items-center justify-between rounded-2xl border border-blue-100 bg-background px-4 py-4 text-left transition hover:bg-blue-50"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-foreground">
                            {project.title}
                          </p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {project.projectId} • {project.status}
                          </p>
                        </div>
                        <Badge
                          variant="outline"
                          className="rounded-full border-blue-100 text-blue-600"
                        >
                          Chat
                        </Badge>
                      </button>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* ==================== CHAT MODAL ==================== */}
      {chatOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/30 p-0 backdrop-blur-sm sm:p-4">
          <Card className="flex h-full w-full flex-col overflow-hidden border-blue-100 shadow-[0_24px_80px_rgba(15,23,42,0.20)] sm:h-[88vh] sm:max-w-6xl sm:rounded-[32px]">
            {/* header */}
            <div className="flex items-center justify-between border-b border-blue-100 px-4 py-4 sm:px-6">
              <div className="min-w-0">
                <h3 className="text-lg font-semibold">
                  {chatMode === "direct" ? "Direct Message" : "Project Chat"}
                </h3>
                <p className="mt-1 truncate text-sm text-muted-foreground">
                  {chatMode === "direct"
                    ? "Send a message directly to admin"
                    : selectedProject
                      ? `${selectedProject.title} (${selectedProject.projectId})`
                      : "Please select a project"}
                </p>
              </div>

              <div className="flex items-center gap-2 sm:gap-3">
                <Badge
                  variant="outline"
                  className="hidden gap-1.5 rounded-full border-blue-100 sm:flex"
                >
                  {connected ? (
                    <Wifi className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <WifiOff className="h-3.5 w-3.5 text-amber-500" />
                  )}
                  <span className="text-xs">
                    {connected ? "Live" : "Connecting..."}
                  </span>
                </Badge>

                {chatMode === "project" && (
                  <Button
                    variant="outline"
                    onClick={() => setMobileProjectSheetOpen(true)}
                    className="h-10 rounded-2xl border-blue-100 text-blue-600 hover:bg-blue-50 lg:hidden"
                  >
                    <Menu className="mr-2 h-4 w-4" />
                    Projects
                  </Button>
                )}

                <Button
                  variant="outline"
                  size="icon"
                  onClick={closeChat}
                  className="h-10 w-10 rounded-full border-blue-100 text-blue-600 hover:bg-blue-50"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* mode toggle */}
            <div className="border-b border-blue-100 px-4 py-3 sm:px-6">
              <ChatModeToggle mode={chatMode} onChange={handleChatModeChange} />
            </div>

            {/* main grid */}
            <div
              className={[
                "grid min-h-0 flex-1",
                chatMode === "project"
                  ? "lg:grid-cols-[300px_1fr_320px]"
                  : "lg:grid-cols-1",
              ].join(" ")}
            >
              {/* project sidebar */}
              {chatMode === "project" && (
                <div className="hidden border-r border-blue-100 bg-card/50 p-4 lg:block">
                  <p className="mb-3 text-sm font-semibold">Projects</p>
                  <div className="max-h-[calc(88vh-260px)] space-y-2 overflow-y-auto pr-1">
                    <ProjectList
                      projects={projects}
                      selectedProjectId={selectedProjectId}
                      onSelect={handleProjectSelect}
                    />
                  </div>
                </div>
              )}

              {/* messages */}
              <div className="flex min-h-0 flex-col">
                <div className="flex-1 overflow-y-auto bg-slate-50/70 p-4 sm:p-5">
                  {chatMode === "project" && !selectedProjectId ? (
                    <div className="flex h-full items-center justify-center text-center text-sm text-muted-foreground">
                      Please select a project first.
                    </div>
                  ) : messagesLoading ? (
                    <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Loading messages...
                    </div>
                  ) : messages.length === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center gap-2 text-center text-sm text-muted-foreground">
                      <MessageCircle className="h-10 w-10 text-blue-200" />
                      <p>No messages yet.</p>
                      <p className="text-xs">
                        {chatMode === "direct"
                          ? "Send a message to start a conversation with admin."
                          : "Start by typing below."}
                      </p>
                    </div>
                  ) : (
                    <div className="mx-auto max-w-3xl space-y-3">
                      {messages.map((item) => (
                        <MessageBubble
                          key={item.id}
                          item={item}
                          currentUserId={user?.id}
                        />
                      ))}
                      <div ref={messagesEndRef} />
                    </div>
                  )}
                </div>

                {messagesError && (
                  <div className="border-t border-red-100 bg-red-50 px-4 py-2 text-xs text-red-600">
                    {messagesError}
                  </div>
                )}

                {/* input */}
                <div className="border-t border-blue-100 bg-background p-4">
                  <div className="mx-auto max-w-3xl space-y-3">
                    {chatMode === "project" && (
                      <div className="flex items-center justify-between lg:hidden">
                        <p className="truncate text-sm font-medium text-muted-foreground">
                          {selectedProject
                            ? selectedProject.title
                            : "No project selected"}
                        </p>
                        <Badge
                          variant="outline"
                          className="gap-1 rounded-full border-blue-100"
                        >
                          {connected ? (
                            <Wifi className="h-3 w-3 text-emerald-600" />
                          ) : (
                            <WifiOff className="h-3 w-3 text-amber-500" />
                          )}
                          <span className="text-[11px]">
                            {connected ? "Live" : "..."}
                          </span>
                        </Badge>
                      </div>
                    )}

                    {pendingFile && (
                      <PendingFilePreview
                        file={pendingFile}
                        onRemove={() => setPendingFile(null)}
                      />
                    )}

                    <Textarea
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      placeholder={
                        chatMode === "direct"
                          ? "Type your message to admin..."
                          : "Type your message..."
                      }
                      disabled={chatMode === "project" && !selectedProjectId}
                      className="min-h-[120px] resize-none rounded-2xl border-blue-100 bg-card p-4 text-sm focus-visible:ring-1 focus-visible:ring-blue-500"
                    />

                    <input
                      ref={fileInputRef}
                      type="file"
                      className="hidden"
                      onChange={handleFileChange}
                      accept=".jpg,.jpeg,.png,.webp,.gif,.pdf,.zip,.doc,.docx,.txt"
                    />

                    <div className="flex flex-col gap-3 sm:flex-row">
                      <Button
                        variant="outline"
                        onClick={handlePickFile}
                        disabled={
                          (chatMode === "project" && !selectedProjectId) ||
                          uploading ||
                          directUploading
                        }
                        className="h-11 rounded-2xl border-blue-200 text-blue-600 hover:bg-blue-50"
                      >
                        {uploading || directUploading ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Uploading...
                          </>
                        ) : (
                          <>
                            <Paperclip className="mr-2 h-4 w-4" />
                            Attach File
                          </>
                        )}
                      </Button>

                      <Button
                        onClick={handleSend}
                        disabled={!canSend}
                        className="h-11 flex-1 rounded-2xl bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-[0_12px_30px_rgba(37,99,235,0.28)] hover:from-blue-700 hover:to-sky-600"
                      >
                        {sending || directUploading ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            {directUploading ? "Uploading..." : "Sending..."}
                          </>
                        ) : (
                          <>
                            Send
                            <SendHorizontal className="ml-2 h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </div>

                    {(uploadError || attachmentsError) && (
                      <Card className="rounded-2xl border-red-100 bg-red-50 shadow-none">
                        <CardContent className="px-4 py-2 text-xs text-red-600">
                          {uploadError || attachmentsError}
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </div>
              </div>

              {/* files sidebar */}
              {chatMode === "project" && (
                <div className="hidden border-l border-blue-100 bg-card/50 p-4 lg:flex lg:flex-col">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm font-semibold">Files</p>
                    <Badge
                      variant="secondary"
                      className="rounded-full bg-blue-50 text-blue-600"
                    >
                      {attachments.length}
                    </Badge>
                  </div>

                  <div className="min-h-0 flex-1 space-y-3 overflow-y-auto pr-1">
                    {!selectedProjectId ? (
                      <div className="rounded-2xl border border-dashed border-blue-100 bg-background px-4 py-8 text-center text-sm text-muted-foreground">
                        Select a project first.
                      </div>
                    ) : attachmentsLoading ? (
                      <div className="rounded-2xl border border-blue-100 bg-background px-4 py-8 text-center text-sm text-muted-foreground">
                        <Loader2 className="mx-auto mb-2 h-4 w-4 animate-spin" />
                        Loading files...
                      </div>
                    ) : attachments.length === 0 ? (
                      <div className="rounded-2xl border border-dashed border-blue-100 bg-background px-4 py-8 text-center text-sm text-muted-foreground">
                        No files uploaded yet.
                      </div>
                    ) : (
                      attachments.map((att) => (
                        <AttachmentCard
                          key={att.id}
                          attachment={att}
                          deleting={deleting}
                          onDelete={handleDeleteAttachment}
                        />
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </Card>

          {chatMode === "project" && (
            <Sheet
              open={mobileProjectSheetOpen}
              onOpenChange={setMobileProjectSheetOpen}
            >
              <SheetContent side="left" className="w-[88%] max-w-[340px] p-0">
                <div className="flex h-full flex-col">
                  <SheetHeader className="border-b px-4 py-4 text-left">
                    <SheetTitle>Projects</SheetTitle>
                  </SheetHeader>
                  <div className="flex-1 overflow-y-auto p-4">
                    <ProjectList
                      projects={projects}
                      selectedProjectId={selectedProjectId}
                      onSelect={handleProjectSelect}
                    />
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          )}
        </div>
      )}
    </section>
  );
}

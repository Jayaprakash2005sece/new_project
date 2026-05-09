import { ArrowUpRight, Blocks, Sparkles } from "lucide-react"
import { SiOpenai } from "react-icons/si"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"

const stackItems = [
  "Project identity and collaborator access",
  "Live architecture canvas room",
  "AI graph generation task",
  "Starter template import pipeline",
  "Markdown spec generation",
  "Filesystem-backed artifacts",
]

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-6 px-5 py-6 sm:px-8 lg:px-10">
        <header className="flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <SiOpenai className="size-4 text-foreground" />
              Ghost AI
            </div>
            <h1 className="max-w-2xl text-3xl font-semibold tracking-normal text-foreground sm:text-4xl">
              Collaborative system design workspace
            </h1>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" aria-label="Open canvas">
              <Blocks />
            </Button>
            <Dialog>
              <DialogTrigger render={<Button />}>
                <Sparkles />
                Generate
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Generate architecture</DialogTitle>
                  <DialogDescription>
                    Start from a plain-English system description and map it
                    into the shared canvas.
                  </DialogDescription>
                </DialogHeader>
                <Textarea
                  aria-label="Architecture prompt"
                  defaultValue="Design a collaborative whiteboard for backend architecture planning with realtime edits and AI-assisted spec generation."
                  className="min-h-28"
                />
                <DialogFooter>
                  <Button variant="outline">Save draft</Button>
                  <Button>
                    <ArrowUpRight />
                    Run
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </header>

        <section className="grid flex-1 gap-6 lg:grid-cols-[1fr_360px]">
          <Card className="min-h-[520px]">
            <CardHeader>
              <CardTitle>Design system primitives</CardTitle>
              <CardDescription>
                shadcn/ui controls running on the dashboard dark theme tokens.
              </CardDescription>
              <CardAction>
                <Button variant="secondary" size="sm">
                  Ready
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="canvas" className="w-full">
                <TabsList>
                  <TabsTrigger value="canvas">Canvas</TabsTrigger>
                  <TabsTrigger value="ai">AI</TabsTrigger>
                  <TabsTrigger value="spec">Spec</TabsTrigger>
                </TabsList>
                <TabsContent value="canvas" className="pt-5">
                  <div className="grid gap-3 sm:grid-cols-3">
                    {["Projects", "Rooms", "Presence"].map((label, index) => (
                      <Card key={label} size="sm" className="bg-muted/35">
                        <CardHeader>
                          <CardTitle>{label}</CardTitle>
                          <CardDescription>
                            {index === 0
                              ? "Ownership and access"
                              : index === 1
                                ? "Live graph editing"
                                : "Cursors and status"}
                          </CardDescription>
                        </CardHeader>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="ai" className="pt-5">
                  <Textarea
                    aria-label="AI generation prompt"
                    defaultValue="Generate a scalable event-driven commerce platform with order processing, inventory sync, and observability."
                    className="min-h-36"
                  />
                </TabsContent>
                <TabsContent value="spec" className="pt-5">
                  <ScrollArea className="h-48 rounded-lg border border-border bg-muted/25 p-4">
                    <div className="space-y-3 pr-4 text-sm text-muted-foreground">
                      {stackItems.map((item) => (
                        <p key={item}>{item}</p>
                      ))}
                    </div>
                  </ScrollArea>
                </TabsContent>
              </Tabs>
            </CardContent>
            <CardFooter className="justify-between gap-3">
              <span className="text-sm text-muted-foreground">
                Dark tokens are active by default.
              </span>
              <Button variant="outline">Review canvas</Button>
            </CardFooter>
          </Card>

          <aside className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Primitive coverage</CardTitle>
                <CardDescription>
                  Button, Card, Dialog, Tabs, Textarea, and ScrollArea.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                <Button size="sm">Primary</Button>
                <Button variant="secondary" size="sm">
                  Secondary
                </Button>
                <Button variant="outline" size="sm">
                  Outline
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Theme check</CardTitle>
                <CardDescription>
                  No default light surface is visible in the app shell.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-lg border border-border bg-card p-3 text-sm">
                  <p className="text-foreground">Background</p>
                  <p className="text-muted-foreground">
                    Uses shadcn color variables from globals.css.
                  </p>
                </div>
              </CardContent>
            </Card>
          </aside>
        </section>
      </div>
    </main>
  )
}

"use client"

import React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import {
  Table as ShadcnTable,
  TableBody as ShadcnTableBody,
  TableCell as ShadcnTableCell,
  TableHead as ShadcnTableHead,
  TableHeader as ShadcnTableHeader,
  TableRow as ShadcnTableRow,
} from "@/components/ui/table"
import { Toaster } from "@/components/ui/toaster"
import { useToast } from "@/components/ui/use-toast"

type FormValues = {
  date: string
  name: string
  resumeUnderstanding: number
  technicalAssignment: number
  jobDescriptionSession: number
  mockInterviewSession: number
  interviewSupport: number
  trainingBatches: number
  otherTaskCount: number
}

function formatPrevDayYYYYMMDD() {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  d.setDate(d.getDate() - 1)
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, "0")
  const dd = String(d.getDate()).padStart(2, "0")
  return `${yyyy}-${mm}-${dd}`
}

export default function HomePage() {
  const { toast } = useToast()
  const prevDay = React.useMemo(formatPrevDayYYYYMMDD, [])
  const [values, setValues] = React.useState<FormValues>({
    date: prevDay,
    name: "",
    resumeUnderstanding: 0,
    technicalAssignment: 0,
    jobDescriptionSession: 0,
    mockInterviewSession: 0,
    interviewSupport: 0,
    trainingBatches: 0,
    otherTaskCount: 0,
  })
  const [submitted, setSubmitted] = React.useState<FormValues | null>(null)

  const tableWrapRef = React.useRef<HTMLDivElement | null>(null)

  function onChange<K extends keyof FormValues>(key: K, val: FormValues[K]) {
    setValues((v) => ({ ...v, [key]: val }))
  }
  function inc(field: keyof FormValues) {
    setValues((v) => ({ ...v, [field]: Number(v[field] ?? 0) + 1 }))
  }
  function dec(field: keyof FormValues) {
    setValues((v) => ({ ...v, [field]: Math.max(0, Number(v[field] ?? 0) - 1) }))
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(values)
  }

  function tableToPlainText(tableEl: HTMLTableElement): string {
    const rows = Array.from(tableEl.querySelectorAll("tr"))
    return rows
      .map((row) => {
        const cells = Array.from(row.querySelectorAll("th,td")).map((c) => c.textContent?.trim() ?? "")
        return cells.join("  :  ")
      })
      .join("\n")
  }

  async function copyTable() {
    const el = tableWrapRef.current?.querySelector("table") as HTMLTableElement | null
    if (!el) return
    const html = el.outerHTML

    try {
      if ("clipboard" in navigator && "write" in navigator.clipboard && typeof ClipboardItem !== "undefined") {
        const data = new ClipboardItem({
          "text/html": new Blob([html], { type: "text/html" }),
          "text/plain": new Blob([tableToPlainText(el)], { type: "text/plain" }),
        })
        await navigator.clipboard.write([data])
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(tableToPlainText(el))
      } else {
        const ta = document.createElement("textarea")
        ta.value = tableToPlainText(el)
        document.body.appendChild(ta)
        ta.select()
        document.execCommand("copy")
        document.body.removeChild(ta)
      }
      toast({ description: "Data copied in tabular format." })
    } catch (err) {
      console.error("[v0] Copy failed:", err)
      toast({ description: "Copy failed. Please try again." })
    }
  }

  return (
    <main className="max-w-3xl mx-auto px-4 py-6">
      <header className="mb-6">
    <h1 className="text-3xl font-bold text-accent">
  Daily Activity Entry
</h1>
      </header>

      <Card className="bg-card">
        <CardHeader>
          <CardTitle className="text-lg">Activity Form</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-6">
            {/* Date + Name on same row */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={values.date}
                  onChange={(e) => onChange("date", e.target.value)}
                  required
                />
                <p className="text-xs text-muted-foreground">Defaults to previous day</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="name">Expert Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter name"
                  value={values.name}
                  onChange={(e) => onChange("name", e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Vertical stack of increment/decrement counters */}
            <div className="flex flex-col gap-4">
              <Counter
                label="Resume Understanding"
                value={values.resumeUnderstanding}
                onDec={() => dec("resumeUnderstanding")}
                onInc={() => inc("resumeUnderstanding")}
              />
              <Counter
                label="Technical Assignment"
                value={values.technicalAssignment}
                onDec={() => dec("technicalAssignment")}
                onInc={() => inc("technicalAssignment")}
              />
              <Counter
                label="Job Description Session"
                value={values.jobDescriptionSession}
                onDec={() => dec("jobDescriptionSession")}
                onInc={() => inc("jobDescriptionSession")}
              />
              <Counter
                label="Mock Interview Session"
                value={values.mockInterviewSession}
                onDec={() => dec("mockInterviewSession")}
                onInc={() => inc("mockInterviewSession")}
              />
              <Counter
                label="Interview Support"
                value={values.interviewSupport}
                onDec={() => dec("interviewSupport")}
                onInc={() => inc("interviewSupport")}
              />
              <Counter
                label="Training (Batch's)"
                value={values.trainingBatches}
                onDec={() => dec("trainingBatches")}
                onInc={() => inc("trainingBatches")}
              />
              <Counter
                label="Other Task"
                value={values.otherTaskCount}
                onDec={() => dec("otherTaskCount")}
                onInc={() => inc("otherTaskCount")}
              />
            </div>

            <CardFooter className="px-0">
              <Button type="submit"  className="bg-green-500 text-white hover:bg-green-600 transition-colors duration-200">
                Submit
              </Button>
            </CardFooter>
          </form>
        </CardContent>
      </Card>

      {submitted && (
        <section aria-live="polite" className="mt-6">
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle className="text-lg">Submitted Data</CardTitle>
              <div className="flex items-center gap-2">
               <Button
                size="sm"
                onClick={copyTable}
                 className="bg-emerald-600 text-white hover:bg-emerald-700 transition-colors duration-200"
              >
                Copy
              </Button>

              </div>
            </CardHeader>
            <CardContent ref={tableWrapRef}>
              {/* Using shadcn Table for modern styling while still producing semantic <table> for copy */}
              <ShadcnTable>
                <ShadcnTableHeader>
                  
                </ShadcnTableHeader>
               <ShadcnTableBody>
  <TableRow label={<strong>Date</strong>} value={<strong>{submitted.date}</strong>} />
  <TableRow label={<strong>Expert Name</strong>} value={submitted.name} />
  <TableRow label={<strong>Resume Understanding</strong>} value={String(submitted.resumeUnderstanding)} />
  <TableRow label={<strong>Technical Assignment</strong>} value={String(submitted.technicalAssignment)} />
  <TableRow label={<strong>Job Description Session</strong>} value={String(submitted.jobDescriptionSession)} />
  <TableRow label={<strong>Mock Interview Session</strong>} value={String(submitted.mockInterviewSession)} />
  <TableRow label={<strong>Interview Support</strong>} value={String(submitted.interviewSupport)} />
  <TableRow label={<strong>Training (Batch's)</strong>} value={String(submitted.trainingBatches)} />
  <TableRow label={<strong>Other Task</strong>} value={String(submitted.otherTaskCount)} />
</ShadcnTableBody>

              </ShadcnTable>
            </CardContent>
          </Card>
        </section>
      )}

      <Toaster />
    </main>
  )
}

function Counter({
  label,
  value,
  onDec,
  onInc,
}: {
  label: string
  value: number
  onDec: () => void
  onInc: () => void
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <Label className="text-sm">{label}</Label>
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          aria-label={`Decrease ${label}`}
          onClick={onDec}
          className="w-10 bg-transparent"
        >
          {"-"}
        </Button>
        <Input
          type="number"
          readOnly
          min={0}
          value={value}
          onChange={() => {}}
          aria-label={`${label} value`}
          className={cn("w-20 text-center")}
        />
        <Button
          type="button"
          variant="outline"
          aria-label={`Increase ${label}`}
          onClick={onInc}
          className="w-10 bg-transparent"
        >
          {"+"}
        </Button>
      </div>
    </div>
  )
}

function TableRow({ label, value }: { label: string; value: string }) {
  return (
    <ShadcnTableRow>
      <ShadcnTableCell className="font-semibold">{label}</ShadcnTableCell>
      <ShadcnTableCell className="font-normal">{value}</ShadcnTableCell>
    </ShadcnTableRow>
  )
}

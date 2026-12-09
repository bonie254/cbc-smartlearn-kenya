'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { BookOpen, Search, X } from 'lucide-react'
import { GRADES, SUBJECTS } from '@/lib/assignment-templates'
import { formatDate, getGradeLabel } from '@/lib/utils'

interface AssignmentTemplate {
  id: string
  title: string
  subject: string
  grade: string
  strand: string | null
  description: string
  instructions: string | null
  questions: string[]
  totalMarks: number
}

interface Assignment {
  id: string
  title: string
  subject: string | null
  grade: string
  deadline: string
  status: string
  totalMarks: number
  template: { id: string; title: string } | null
}

interface AssignmentForm {
  title: string
  subject: string
  grade: string
  description: string
  instructions: string
  questions: string
  totalMarks: number
  deadline: string
  status: 'DRAFT' | 'ACTIVE'
}

const inputClass =
  'w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'

const statusStyles: Record<string, string> = {
  ACTIVE: 'bg-green-100 text-green-700',
  DRAFT: 'bg-yellow-100 text-yellow-700',
}

function defaultDeadline() {
  const date = new Date()
  date.setDate(date.getDate() + 7)
  return date.toISOString().slice(0, 10)
}

function formFromTemplate(template: AssignmentTemplate): AssignmentForm {
  return {
    title: template.title,
    subject: template.subject,
    grade: template.grade,
    description: template.description,
    instructions: template.instructions ?? '',
    questions: template.questions.join('\n'),
    totalMarks: template.totalMarks,
    deadline: defaultDeadline(),
    status: 'DRAFT',
  }
}

export default function AssignmentsPage() {
  const [assignments, setAssignments] = useState<Assignment[]>([])
  const [templates, setTemplates] = useState<AssignmentTemplate[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [modalOpen, setModalOpen] = useState(false)
  const [subjectFilter, setSubjectFilter] = useState('')
  const [gradeFilter, setGradeFilter] = useState('')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<AssignmentTemplate | null>(null)
  const [form, setForm] = useState<AssignmentForm | null>(null)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')

  const loadAssignments = useCallback(async () => {
    const response = await fetch('/api/assignments')
    if (!response.ok) throw new Error('Could not load assignments')
    setAssignments(await response.json())
  }, [])

  useEffect(() => {
    Promise.all([
      loadAssignments(),
      fetch('/api/assignment-templates').then(async (response) => {
        if (!response.ok) throw new Error('Could not load assignment topics')
        setTemplates(await response.json())
      }),
    ])
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [loadAssignments])

  const filteredTemplates = useMemo(() => {
    const term = search.trim().toLowerCase()
    return templates.filter(
      (t) =>
        (!subjectFilter || t.subject === subjectFilter) &&
        (!gradeFilter || t.grade === gradeFilter) &&
        (!term || `${t.title} ${t.strand ?? ''} ${t.description}`.toLowerCase().includes(term))
    )
  }, [templates, subjectFilter, gradeFilter, search])

  const openModal = () => {
    setSelected(null)
    setForm(null)
    setFormError('')
    setModalOpen(true)
  }

  const closeModal = () => setModalOpen(false)

  const selectTemplate = (template: AssignmentTemplate) => {
    setSelected(template)
    setForm(formFromTemplate(template))
    setFormError('')
  }

  const updateForm = (changes: Partial<AssignmentForm>) => setForm((current) => (current ? { ...current, ...changes } : current))

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form || !selected) return
    setSaving(true)
    setFormError('')
    try {
      const response = await fetch('/api/assignments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          templateId: selected.id,
          questions: form.questions.split('\n').map((q) => q.trim()).filter(Boolean),
        }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Could not create assignment')
      await loadAssignments()
      setModalOpen(false)
    } catch (err) {
      setFormError((err as Error).message)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (assignment: Assignment) => {
    if (!confirm(`Delete "${assignment.title}"?`)) return
    const response = await fetch(`/api/assignments/${assignment.id}`, { method: 'DELETE' })
    if (!response.ok) {
      setError('Could not delete assignment')
      return
    }
    setAssignments((current) => current.filter((a) => a.id !== assignment.id))
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Assignments</h1>
        <button
          onClick={openModal}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          + Create Assignment
        </button>
      </div>

      {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">{error}</div>}

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {['Title', 'Grade', 'Subject', 'Deadline', 'Marks', 'Status', 'Actions'].map((heading) => (
                <th key={heading} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {loading ? (
              <tr>
                <td colSpan={7} className="px-6 py-8 text-center text-gray-500">Loading…</td>
              </tr>
            ) : assignments.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                  No assignments yet. Click &quot;Create Assignment&quot; and pick a topic.
                </td>
              </tr>
            ) : (
              assignments.map((assignment) => (
                <tr key={assignment.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{assignment.title}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{getGradeLabel(assignment.grade)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{assignment.subject ?? '—'}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{formatDate(assignment.deadline)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{assignment.totalMarks}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded ${statusStyles[assignment.status] ?? 'bg-gray-100 text-gray-700'}`}>
                      {assignment.status.charAt(0) + assignment.status.slice(1).toLowerCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button onClick={() => handleDelete(assignment)} className="text-red-600 hover:text-red-700">
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">
                {form ? 'Assignment details' : 'Choose an assignment topic'}
              </h2>
              <button onClick={closeModal} aria-label="Close" className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            {!form ? (
              <div className="flex flex-col min-h-0">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 px-6 py-4 border-b border-gray-100">
                  <div className="relative">
                    <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search topics"
                      className={`${inputClass} pl-9`}
                    />
                  </div>
                  <select value={subjectFilter} onChange={(e) => setSubjectFilter(e.target.value)} className={inputClass}>
                    <option value="">All subjects</option>
                    {SUBJECTS.map((subject) => (
                      <option key={subject} value={subject}>{subject}</option>
                    ))}
                  </select>
                  <select value={gradeFilter} onChange={(e) => setGradeFilter(e.target.value)} className={inputClass}>
                    <option value="">All grades</option>
                    {GRADES.map((grade) => (
                      <option key={grade} value={grade}>{getGradeLabel(grade)}</option>
                    ))}
                  </select>
                </div>
                <div className="overflow-y-auto px-6 py-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                  {filteredTemplates.length === 0 ? (
                    <p className="text-gray-500 col-span-full text-center py-8">No topics match your filters.</p>
                  ) : (
                    filteredTemplates.map((template) => (
                      <button
                        key={template.id}
                        onClick={() => selectTemplate(template)}
                        className="text-left border border-gray-200 rounded-lg p-4 hover:border-blue-500 hover:bg-blue-50 transition-colors"
                      >
                        <div className="flex items-start gap-3">
                          <BookOpen className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
                          <div>
                            <div className="font-medium text-gray-900">{template.title}</div>
                            <div className="text-xs text-gray-500 mt-1">
                              {template.subject} · {getGradeLabel(template.grade)}
                              {template.strand ? ` · ${template.strand}` : ''}
                            </div>
                            <p className="text-sm text-gray-600 mt-2">{template.description}</p>
                          </div>
                        </div>
                      </button>
                    ))
                  )}
                </div>
              </div>
            ) : (
              <form onSubmit={handleCreate} className="flex flex-col min-h-0">
                <div className="overflow-y-auto px-6 py-4 space-y-4">
                  {formError && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">{formError}</div>
                  )}
                  <p className="text-sm text-gray-500">
                    Topic: <span className="font-medium text-gray-700">{selected?.title}</span>. Change anything you need, then save.
                  </p>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                    <input required value={form.title} onChange={(e) => updateForm({ title: e.target.value })} className={inputClass} />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                      <select value={form.subject} onChange={(e) => updateForm({ subject: e.target.value })} className={inputClass}>
                        {SUBJECTS.map((subject) => (
                          <option key={subject} value={subject}>{subject}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Grade</label>
                      <select value={form.grade} onChange={(e) => updateForm({ grade: e.target.value })} className={inputClass}>
                        {GRADES.map((grade) => (
                          <option key={grade} value={grade}>{getGradeLabel(grade)}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea required rows={2} value={form.description} onChange={(e) => updateForm({ description: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Instructions</label>
                    <textarea rows={2} value={form.instructions} onChange={(e) => updateForm({ instructions: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Questions (one per line)</label>
                    <textarea rows={5} value={form.questions} onChange={(e) => updateForm({ questions: e.target.value })} className={inputClass} />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Total marks</label>
                      <input
                        type="number"
                        min={1}
                        required
                        value={form.totalMarks}
                        onChange={(e) => updateForm({ totalMarks: Number(e.target.value) })}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Deadline</label>
                      <input type="date" required value={form.deadline} onChange={(e) => updateForm({ deadline: e.target.value })} className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                      <select
                        value={form.status}
                        onChange={(e) => updateForm({ status: e.target.value as AssignmentForm['status'] })}
                        className={inputClass}
                      >
                        <option value="DRAFT">Draft</option>
                        <option value="ACTIVE">Active</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between gap-3 px-6 py-4 border-t border-gray-200">
                  <button type="button" onClick={() => setForm(null)} className="px-4 py-2 text-gray-700 hover:text-gray-900">
                    ← Choose another topic
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                  >
                    {saving ? 'Saving…' : 'Create Assignment'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

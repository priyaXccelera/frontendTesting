import { useState } from 'react'
import Card from '../components/Card'
import Button from '../components/Button'
import Pagination from '../components/Pagination'
import { currentRole } from '../auth/auth'
import { createCategory, deleteCategory, getCategories, updateCategory } from '../data/store'
import { paginate } from '../utils/pagination'

const Categories = () => {
  const role = currentRole()
  const [categories, setCategories] = useState(getCategories())
  const [name, setName] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [editId, setEditId] = useState<string | null>(null)
  const [editName, setEditName] = useState('')
  const [page, setPage] = useState(1)

  if (role !== 'admin') {
    return (
      <div className="p-6">
        <Card>Access denied.</Card>
      </div>
    )
  }

  const isValid = name.trim().length > 0

  const handleCreate = (event: React.FormEvent) => {
    event.preventDefault()
    setSubmitted(true)
    if (!isValid) return
    createCategory(name.trim())
    setCategories(getCategories())
    setName('')
    setSubmitted(false)
  }

  const handleRename = (id: string) => {
    if (!editName.trim()) return
    updateCategory(id, editName.trim())
    setCategories(getCategories())
    setEditId(null)
    setEditName('')
  }

  const handleDelete = (id: string) => {
    deleteCategory(id)
    setCategories(getCategories())
  }

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">Categories</h1>
        <p className="text-sm text-muted">Manage ticket classification buckets.</p>
      </div>
      <Card>
        <form className="flex flex-wrap items-end gap-3 border-b border-border pb-4" onSubmit={handleCreate}>
          <div className="flex-1">
            <label className="text-sm font-semibold text-slate-700">New category</label>
            <input
              className="mt-2 w-full rounded-lg border border-border px-3 py-2 text-sm"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Category name"
            />
            {submitted && !name.trim() && <span className="text-xs text-danger">Name is required</span>}
          </div>
          <Button type="submit" disabled={!isValid} className="bg-primary text-white hover:bg-blue-700">
            Create
          </Button>
        </form>
        <div className="mt-6 space-y-3">
          {categories.length === 0 ? (
            <div className="text-sm text-muted">No categories yet.</div>
          ) : (
            paginate(categories, page, 6).map((category) => (
              <div key={category.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border px-4 py-3">
                {editId === category.id ? (
                  <input
                    className="w-64 rounded-lg border border-border px-3 py-2 text-sm"
                    value={editName}
                    onChange={(event) => setEditName(event.target.value)}
                  />
                ) : (
                  <div>
                    <div className="font-semibold text-slate-700">{category.name}</div>
                    <div className="text-xs text-muted">Created {new Date(category.createdAt).toLocaleDateString()}</div>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  {editId === category.id ? (
                    <>
                      <Button
                        type="button"
                        className="bg-primary text-white"
                        onClick={() => handleRename(category.id)}
                      >
                        Save
                      </Button>
                      <Button
                        type="button"
                        className="border border-border bg-white text-slate-600"
                        onClick={() => {
                          setEditId(null)
                          setEditName('')
                        }}
                      >
                        Cancel
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button
                        type="button"
                        className="border border-border bg-white text-slate-600"
                        onClick={() => {
                          setEditId(category.id)
                          setEditName(category.name)
                        }}
                      >
                        Rename
                      </Button>
                      <Button
                        type="button"
                        className="bg-danger text-white"
                        onClick={() => handleDelete(category.id)}
                      >
                        Delete
                      </Button>
                    </>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
        <div className="mt-6">
          <Pagination page={page} totalPages={Math.max(1, Math.ceil(categories.length / 6))} onPageChange={setPage} />
        </div>
      </Card>
    </div>
  )
}

export default Categories

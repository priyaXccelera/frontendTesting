import Button from './Button'

const Pagination = ({
  page,
  totalPages,
  onPageChange,
}: {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}) => (
  <div className="flex items-center justify-between gap-4">
    <Button
      type="button"
      onClick={() => onPageChange(Math.max(1, page - 1))}
      disabled={page === 1}
      className="border border-border bg-white text-slate-600 hover:bg-slate-50"
    >
      Previous
    </Button>
    <div className="text-sm text-muted">
      Page <span className="font-semibold text-slate-700">{page}</span> of{' '}
      <span className="font-semibold text-slate-700">{totalPages}</span>
    </div>
    <Button
      type="button"
      onClick={() => onPageChange(Math.min(totalPages, page + 1))}
      disabled={page === totalPages}
      className="border border-border bg-white text-slate-600 hover:bg-slate-50"
    >
      Next
    </Button>
  </div>
)

export default Pagination

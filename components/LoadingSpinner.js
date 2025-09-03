export default function LoadingSpinner() {
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-12 text-center">
          <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
            <span className="visually-hidden">Ачааллаж байна...</span>
          </div>
          <p className="mt-3 text-muted">Нийтлэлүүд ачааллаж байна...</p>
        </div>
      </div>
    </div>
  )
}

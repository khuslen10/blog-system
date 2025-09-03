import Navigation from '@/components/Navigation'

export const metadata = {
  title: 'Бидний тухай - Блог Систем',
  description: 'Next.js ашиглан бүтээсэн блог системийн тухай мэдээлэл',
}

export default function AboutPage() {
  return (
    <div>
      <Navigation />
      
      <div className="container my-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow">
              <div className="card-body p-5">
                <h1 className="display-4 text-center mb-5">Бидний тухай</h1>
                
                <div className="row">
                  <div className="col-md-6 mb-4">
                    <div className="text-center">
                      <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                           style={{ width: '80px', height: '80px' }}>
                        <i className="fs-1">🚀</i>
                      </div>
                      <h3>Орчин үеийн технологи</h3>
                      <p className="text-muted">
                        Next.js, React, Bootstrap зэрэг орчин үеийн технологи ашиглан 
                        хурдан, найдвартай блог систем бүтээсэн.
                      </p>
                    </div>
                  </div>
                  
                  <div className="col-md-6 mb-4">
                    <div className="text-center">
                      <div className="bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                           style={{ width: '80px', height: '80px' }}>
                        <i className="fs-1">📝</i>
                      </div>
                      <h3>Rich Text Editor</h3>
                      <p className="text-muted">
                        React-Quill ашиглан хүчирхэг rich text editor-тэй. 
                        Зураг, холбоос, жагсаалт зэрэг олон элемент нэмэх боломжтой.
                      </p>
                    </div>
                  </div>
                  
                  <div className="col-md-6 mb-4">
                    <div className="text-center">
                      <div className="bg-warning text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                           style={{ width: '80px', height: '80px' }}>
                        <i className="fs-1">🔍</i>
                      </div>
                      <h3>Хайлт болон хуудаслал</h3>
                      <p className="text-muted">
                        Нийтлэлүүдээс хурдан хайх, хуудаслал ашиглан 
                        олон нийтлэлийг тохиромжтойгоор харуулах.
                      </p>
                    </div>
                  </div>
                  
                  <div className="col-md-6 mb-4">
                    <div className="text-center">
                      <div className="bg-info text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                           style={{ width: '80px', height: '80px' }}>
                        <i className="fs-1">📱</i>
                      </div>
                      <h3>Responsive Design</h3>
                      <p className="text-muted">
                        Bootstrap ашиглан бүх төхөөрөмж дээр 
                        тохиромжтой харагдах responsive дизайн.
                      </p>
                    </div>
                  </div>
                </div>
                
                <hr className="my-5" />
                
                <div className="row">
                  <div className="col-12">
                    <h2 className="text-center mb-4">Ашигласан технологи</h2>
                    <div className="row text-center">
                      <div className="col-md-3 col-6 mb-3">
                        <div className="p-3 border rounded">
                          <h5>Next.js</h5>
                          <small className="text-muted">React Framework</small>
                        </div>
                      </div>
                      <div className="col-md-3 col-6 mb-3">
                        <div className="p-3 border rounded">
                          <h5>React</h5>
                          <small className="text-muted">UI Library</small>
                        </div>
                      </div>
                      <div className="col-md-3 col-6 mb-3">
                        <div className="p-3 border rounded">
                          <h5>Bootstrap</h5>
                          <small className="text-muted">CSS Framework</small>
                        </div>
                      </div>
                      <div className="col-md-3 col-6 mb-3">
                        <div className="p-3 border rounded">
                          <h5>Zustand</h5>
                          <small className="text-muted">State Management</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="text-center mt-5">
                  <h3>Хөгжүүлэгч</h3>
                  <p className="lead">
                    Энэхүү блог системийг шинэ ажилтны сонгон шалгаруулалтын 
                    даалгавар болгон Next.js ашиглан бүтээсэн.
                  </p>
                  <p className="text-muted">
                    <strong>Онцлог:</strong> CRUD үйлдэл, Rich Text Editor, 
                    Хайлт, Хуудаслал, SEO, Responsive Design
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <h5>Блог Систем</h5>
              <p>Next.js ашиглан бүтээсэн орчин үеийн блог систем.</p>
            </div>
            <div className="col-md-6 text-md-end">
              <p>&copy; 2024 Блог Систем. Бүх эрх хуулиар хамгаалагдсан.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

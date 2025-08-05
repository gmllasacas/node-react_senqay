import Link from "next/link";
export default function Section1() {
    return (
        <>
          <section className="section background-half-bottom-right opt120" style={{ backgroundImage: 'url(/assets/images/hep-03.png)' }}>
            <div className="container">
              <div className="row">
                <div className="col-lg-6">
                  <div className="heading mb32">
                    <h2 className="heading-title size-xl">Facturación e Inventario</h2>
                    <div className="heading-desc">Gestiona tus productos. Accesible desde cualquier dispositivo.</div>
                  </div>
                  <div className="button-wrap mt32">
                    <a href="#contacto" className="button fullfield xs-mb10">
                      <span>Contáctece para una cotización</span>
                    </a>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="images lg-mt32 layout-03">
                    <div className="inner">
                      <img className="img01 wow animate__animated animate__fadeInDown" src="/assets/images/frontend/section_1.png" alt="Image" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
    )
}
import Project_Right from "@/components/sections/Project_Right";

export default function Section4() {
    return (
      <>
        <section className="section spdt spdtb">
          <div className="container">
            <Project_Right
              subTitle = {'Aplicación web'}
              title = {'Facturación e Inventario'}
              description = {'Administra tu inventario, incrementa la visibilidad de tus productos.'}
              features = {
                { 
                  feature1: 'Gestión de ingresos y ventas, integrado con la SUNAT', 
                  feature2: 'Kardex y Pagos a proveedores ', 
                  feature3: 'Consulta, visualiza y exporta reportes según filtros, accesible desde cualquier dispositivo', 
                  url: '', 
                }
              }
              images = {
                { 
                  image1: '/assets/images/projects/inven_1.png', 
                  image2: '/assets/images/projects/inven_2.png',
                  image3: '/assets/images/projects/inven_3.png', 
                }
              }
            />
          </div>
        </section>
      </>
    )
}
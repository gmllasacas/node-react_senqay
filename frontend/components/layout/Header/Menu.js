import Link from "next/link";

export default function Menu() {
    return (
      <>
        <div className="main-menu">
          <div className="menu-action">
            <span className="item menu-back">
              <i className="las la-arrow-left" />
            </span>
            <span className="item menu-close">
              <i className="las la-times" />
            </span>
          </div>

          <ul>
            <li>
              <Link href="/#">Inicio</Link>
            </li>
            <li>
              <Link href="/#servicios">Servicios</Link>
            </li>
            <li>
              <Link href="/#trabajo">Trabajo</Link>
            </li>
            <li className="is-normal-menu">
              <Link href="/#proyectos">Proyectos <span className="toggle-sub-menu"></span></Link>
              <ul className="sub-menu">
                <li>
                  <Link href="/facturacion">Software de Inventario</Link>
                </li>
                <li>
                  <Link href="/#">Gestión de Gimnasio</Link>
                </li>
                <li>
                  <Link href="/#">Almacén de minerales</Link>
                </li>
                <li>
                  <Link href="/#">Gestión de leads inmobiliarios</Link>
                </li>
                <li>
                  <Link href="/#">Administrador de una OSE</Link>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </>
    )
}
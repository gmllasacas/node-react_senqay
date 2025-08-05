import Link from "next/link";
import { Toaster } from "react-hot-toast";
import { useContactForm } from "@/hooks/useContactForm";
import { CONTACT_VALIDATION_RULES } from "@/utils/validation";

export default function Section5({backend_host}) {
    const {
        register,
        handleSubmit,
        formState: { errors },
        onSubmit
    } = useContactForm(backend_host);
    return (
        <> 
            <Toaster />
            <section className="section background-grey spdt spdtb" id="contacto">
                <div className="container">
                    <div className="heading align-center">
                        <div className="heading-sub color-navy">CONTACTO</div>
                        <h2 className="heading-title size-l">Envíenos un mensaje</h2>
                    </div>
                    <div className="row">
                        <div className="col-md-8">
                            <div className="contact-form layout-01">
                                <div className="heading">
                                    <h2 className="heading-title">Formulario de contacto</h2>
                                </div>
                                <form onSubmit={handleSubmit(onSubmit)}>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <div className="field-input">
                                                <label htmlFor="first_name">Nombres*</label>
                                                <input type="text" name="first_name" id="first_name" placeholder="Ingrese sus nombres" {...register("first_name", CONTACT_VALIDATION_RULES.first_name)} />
                                                {errors.first_name?.type === 'required' && <p role="alert">Nombres es requerido</p>}
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="field-input">
                                                <label htmlFor="last_name">Apellidos*</label>
                                                <input type="text" name="last_name" id="last_name" placeholder="Ingrese sus apellidos" {...register("last_name", CONTACT_VALIDATION_RULES.last_name)} />
                                                {errors.last_name?.type === 'required' && <p role="alert">Apellidos es requerido</p>}
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="field-input">
                                                <label htmlFor="work_email">Correo*</label>
                                                <input type="text" name="email" id="email" placeholder="Ingrese su correo electrónico" {...register("email", CONTACT_VALIDATION_RULES.email)} />
                                                {errors.email?.type === 'required' && <p role="alert">Correo es requerido</p>}
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="field-input">
                                                <label htmlFor="phone_number">Teléfono</label>
                                                <input type="text" name="phone" id="phone" placeholder="Ingrese su número telefónico" {...register("phone", CONTACT_VALIDATION_RULES.phone)} />
                                                {errors.phone?.type === 'maxLength' && <p role="alert">Número telefónico inválido</p>}
                                              </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="field-input field-textarea">
                                                <label htmlFor="message">Mensaje*</label>
                                                <textarea name="message" id="message" cols={30} rows={5} placeholder="Escriba su mensaje" defaultValue={""} {...register("message", CONTACT_VALIDATION_RULES.message)} />
                                                {errors.message?.type === 'required' && <p role="alert">Mensaje es requerido</p>}
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <p className="mb8">Al enviar el mensaje, confirma que está conforme con nuestra <Link href="/politica-privacidad" title="Política de Privacidad" rel="noopener noreferrer" target="_blank">Política de Privacidad</Link></p>
                                            <div className="field-submit">
                                                <input type="submit" name="submit" value={'Enviar Mensaje'} />
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="contact-content">
                                <div className="heading">
                                    <h2 className="heading-title">Datos de contacto</h2>
                                    <div className="heading-desc">Puede comunicarse directamente al correo</div>
                                </div>
                                <div className="contact-boxs">
                                    <div className="row">
                                        <div className="col-md-12">
                                            <div className="contact-box">
                                                <a href="mailto:contacto@senqay.com" title="Correo" className="background-navy">Correo<span>contacto@senqay.com</span></a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
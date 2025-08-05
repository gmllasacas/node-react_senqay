import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { submitContact } from "@/services/contact.service";

/**
 * Manage contact form state and submission to the backend.
 * @param {string} backendHost
 */
export function useContactForm(backendHost) {
  const form = useForm();

  const onSubmit = async (data, e) => {
    try {
      await submitContact(backendHost, data);
      e?.target?.reset();
      toast.success("Datos enviados correctamente!", { duration: 4000 });
    } catch (error) {
      toast.error("Error al enviar los datos, inténtelo nuevamente", { duration: 4000 });
    }
  };

  return {
    ...form,
    onSubmit
  };
}

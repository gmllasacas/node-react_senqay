import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import toast from "react-hot-toast";
import Section5 from "@/components/sections/Section5";
import { submitContact } from "@/services/contact.service";

jest.mock("@/services/contact.service", () => ({
  submitContact: jest.fn()
}));

jest.mock("react-hot-toast", () => {
  const mockToast = {
    success: jest.fn(),
    error: jest.fn()
  };
  return {
    __esModule: true,
    default: mockToast,
    Toaster: () => null
  };
});

describe("Section5 contact form", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders required form inputs and submit button", () => {
    render(<Section5 backend_host="http://localhost:4000" />);

    expect(screen.getByPlaceholderText("Ingrese sus nombres")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Ingrese sus apellidos")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Ingrese su correo electrónico")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Ingrese su número telefónico")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Escriba su mensaje")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Enviar Mensaje" })).toBeInTheDocument();
  });

  test("shows required validation alerts when submitted empty", async () => {
    render(<Section5 backend_host="http://localhost:4000" />);

    fireEvent.click(screen.getByRole("button", { name: "Enviar Mensaje" }));

    expect(await screen.findByText("Nombres es requerido")).toBeInTheDocument();
    expect(screen.getByText("Apellidos es requerido")).toBeInTheDocument();
    expect(screen.getByText("Correo es requerido")).toBeInTheDocument();
    expect(screen.getByText("Mensaje es requerido")).toBeInTheDocument();
    expect(submitContact).not.toHaveBeenCalled();
  });

  test("submits valid form data and shows success toast", async () => {
    submitContact.mockResolvedValue({ id: 1 });

    render(<Section5 backend_host="http://localhost:4000" />);

    fireEvent.change(screen.getByPlaceholderText("Ingrese sus nombres"), { target: { value: "Ana" } });
    fireEvent.change(screen.getByPlaceholderText("Ingrese sus apellidos"), { target: { value: "Perez" } });
    fireEvent.change(screen.getByPlaceholderText("Ingrese su correo electrónico"), { target: { value: "ana@example.com" } });
    fireEvent.change(screen.getByPlaceholderText("Ingrese su número telefónico"), { target: { value: "999888777" } });
    fireEvent.change(screen.getByPlaceholderText("Escriba su mensaje"), { target: { value: "Hola" } });

    fireEvent.click(screen.getByRole("button", { name: "Enviar Mensaje" }));

    await waitFor(() => {
      expect(submitContact).toHaveBeenCalledWith("http://localhost:4000", {
        first_name: "Ana",
        last_name: "Perez",
        email: "ana@example.com",
        phone: "999888777",
        message: "Hola"
      });
    });

    expect(toast.success).toHaveBeenCalledWith("Datos enviados correctamente!", { duration: 4000 });
  });

  test("shows error toast when submitContact rejects", async () => {
    submitContact.mockRejectedValue(new Error("Network error"));

    render(<Section5 backend_host="http://localhost:4000" />);

    fireEvent.change(screen.getByPlaceholderText("Ingrese sus nombres"), { target: { value: "Ana" } });
    fireEvent.change(screen.getByPlaceholderText("Ingrese sus apellidos"), { target: { value: "Perez" } });
    fireEvent.change(screen.getByPlaceholderText("Ingrese su correo electrónico"), { target: { value: "ana@example.com" } });
    fireEvent.change(screen.getByPlaceholderText("Escriba su mensaje"), { target: { value: "Hola" } });

    fireEvent.click(screen.getByRole("button", { name: "Enviar Mensaje" }));

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith("Error al enviar los datos, inténtelo nuevamente", { duration: 4000 });
    });
  });
});

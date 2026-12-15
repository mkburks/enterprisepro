import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";

const rpc = vi.fn();

vi.mock("@/integrations/supabase/client", () => ({
  isSupabaseConfigured: true,
  supabase: { rpc: (...args: unknown[]) => rpc(...args) },
}));

import ClientSetupFlow from "@/components/client/ClientSetupFlow";

const renderSetup = () =>
  render(
    <MemoryRouter initialEntries={["/client-setup/tok-123"]}>
      <Routes>
        <Route path="/client-setup/:token" element={<ClientSetupFlow />} />
      </Routes>
    </MemoryRouter>,
  );

const future = new Date(Date.now() + 86_400_000).toISOString();

describe("client setup flow", () => {
  it("validates the link, then saves company details with the token", async () => {
    rpc.mockImplementation(async (fn: string) => {
      if (fn === "start_client_setup") {
        return {
          data: [{ client_email: "pat@example.com", client_company_name: "Client Co", expires_at: future, status: "in_progress" }],
          error: null,
        };
      }
      return { data: null, error: null };
    });

    renderSetup();
    expect(await screen.findByText("Email: pat@example.com")).toBeInTheDocument();
    expect(rpc).toHaveBeenCalledWith("start_client_setup", { p_token: "tok-123" });

    fireEvent.click(screen.getByRole("button", { name: "Start Setup Process" }));
    fireEvent.change(screen.getByLabelText("Company Name *"), { target: { value: "Client Co" } });
    fireEvent.change(screen.getByLabelText("Primary Contact Name *"), { target: { value: "Pat Lee" } });
    fireEvent.change(screen.getByLabelText("Contact Email *"), { target: { value: "pat@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));

    await waitFor(() =>
      expect(rpc).toHaveBeenCalledWith(
        "save_company_details",
        expect.objectContaining({
          p_token: "tok-123",
          p_company_name: "Client Co",
          p_contact_name: "Pat Lee",
          p_contact_email: "pat@example.com",
        }),
      ),
    );
    expect(await screen.findByText("Company Logo")).toBeInTheDocument();
  });

  it("shows a clear message for an expired link", async () => {
    rpc.mockResolvedValue({
      data: [{ client_email: "pat@example.com", client_company_name: null, expires_at: "2020-01-01T00:00:00Z", status: "pending" }],
      error: null,
    });
    renderSetup();
    expect(await screen.findByText(/This invitation has expired/)).toBeInTheDocument();
  });

  it("shows a clear message for an unknown link", async () => {
    rpc.mockResolvedValue({ data: [], error: null });
    renderSetup();
    expect(await screen.findByText(/Invalid or expired invitation link/)).toBeInTheDocument();
  });
});

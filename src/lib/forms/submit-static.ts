export type FormState = {
  ok: boolean;
  message?: string;
  errors?: {
    services?: string;
    name?: string;
    email?: string;
    phone?: string;
  };
};

/** Stand-in used only while the GitHub Pages build replaces the server action. */
export async function submitPublicForm(
  prev: FormState | null,
  formData: FormData,
): Promise<FormState> {
  void prev;
  void formData;
  return { ok: false };
}

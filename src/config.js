const defaultGoogleSheetsEndpoint = 'https://script.google.com/macros/s/AKfycbyaN1pbGTZgSxR-gKp7nEoVMnQ9j8BoApjQ3LsIQUi9BAfpXVQ46R_qkGV6USf9fgw/exec';

export const googleSheetsEndpoint =
  import.meta.env.VITE_GOOGLE_SHEETS_ENDPOINT?.trim() || defaultGoogleSheetsEndpoint;
